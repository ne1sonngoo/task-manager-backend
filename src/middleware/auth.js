function auth(req, res, next) {
    const apiKey = req.headers['x-api-key'];
    if (!apiKey || apiKey !== 'secret123') {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    next(); 
}

module.exports = auth;
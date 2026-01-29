const express = require('express');
const validateTask = require('../middleware/vadliateTask');
const router = express.Router();
const pool = require('../db');

// Create task
router.post('/', validateTask, async (req, res) => {
    const { user_id, title } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO tasks (user_id, title) VALUES ($1, $2) RETURNING *',
            [user_id, title]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// Get tasks for a user
router.get('/', async (req, res) => {
    const { user_id } = req.query;
    try {
        const result = await pool.query('SELECT * FROM tasks WHERE user_id=$1', [user_id]);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// Update task status
router.patch('/:id', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
        const result = await pool.query(
            'UPDATE tasks SET status=$1 WHERE id=$2 RETURNING *',
            [status, id]
        );
        if (result.rows.length === 0) return res.status(404).json({ error: 'Task not found' });
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// Delete task
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query('DELETE FROM tasks WHERE id=$1 RETURNING *', [id]);
        if (result.rows.length === 0) return res.status(404).json({ error: 'Task not found' });
        res.json({ message: 'Task deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

module.exports = router;

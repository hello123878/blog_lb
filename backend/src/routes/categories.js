const express = require('express');
const { db } = require('../config/database');

const router = express.Router();

// 获取所有分类
router.get('/', (req, res) => {
    const query = 'SELECT * FROM categories ORDER BY name';

    db.all(query, (err, rows) => {
        if (err) {
            console.error('获取分类错误:', err);
            return res.status(500).json({
                success: false,
                message: '服务器内部错误'
            });
        }

        res.json({
            success: true,
            data: rows
        });
    });
});

// 获取分类下的文章数量
router.get('/with-count', (req, res) => {
    const query = `
        SELECT c.*, COUNT(a.id) as article_count
        FROM categories c
        LEFT JOIN articles a ON c.id = a.category_id AND a.status = 'published'
        GROUP BY c.id
        ORDER BY c.name
    `;

    db.all(query, (err, rows) => {
        if (err) {
            console.error('获取分类统计错误:', err);
            return res.status(500).json({
                success: false,
                message: '服务器内部错误'
            });
        }

        res.json({
            success: true,
            data: rows
        });
    });
});

module.exports = router;
const express = require('express');
const Joi = require('joi');
const Article = require('../models/Article');
const { authenticateToken, requireAuthorOrAdmin } = require('../middleware/auth');

const router = express.Router();

// 文章验证规则
const articleSchema = Joi.object({
    title: Joi.string().min(5).max(255).required(),
    content: Joi.string().min(10).required(),
    summary: Joi.string().max(500).optional(),
    cover_image: Joi.string().uri().optional(),
    category_id: Joi.number().integer().positive().optional(),
    status: Joi.string().valid('draft', 'published', 'archived').default('draft'),
    is_featured: Joi.boolean().default(false)
});

// 获取文章列表（公开）
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;
        const category = req.query.category;
        const search = req.query.search;

        let articles;

        if (search) {
            articles = await Article.search(search, limit, offset);
        } else if (category) {
            articles = await Article.getByCategory(parseInt(category), limit, offset);
        } else {
            articles = await Article.findAll(limit, offset);
        }

        res.json({
            success: true,
            data: articles,
            pagination: {
                page,
                limit,
                total: articles.length
            }
        });
    } catch (error) {
        console.error('获取文章列表错误:', error);
        res.status(500).json({
            success: false,
            message: '服务器内部错误'
        });
    }
});

// 获取文章详情（公开）
router.get('/:id', async (req, res) => {
    try {
        const articleId = parseInt(req.params.id);

        const article = await Article.findById(articleId);
        if (!article) {
            return res.status(404).json({
                success: false,
                message: '文章不存在'
            });
        }

        // 增加阅读量
        await Article.updateViews(articleId);

        res.json({
            success: true,
            data: article
        });
    } catch (error) {
        console.error('获取文章详情错误:', error);
        res.status(500).json({
            success: false,
            message: '服务器内部错误'
        });
    }
});

// 创建文章（需要认证）
router.post('/', authenticateToken, requireAuthorOrAdmin, async (req, res) => {
    try {
        const { error, value } = articleSchema.validate(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message
            });
        }

        const articleId = await Article.create({
            ...value,
            author_id: req.user.id
        });

        res.status(201).json({
            success: true,
            message: '文章创建成功',
            data: { id: articleId }
        });
    } catch (error) {
        console.error('创建文章错误:', error);
        res.status(500).json({
            success: false,
            message: '服务器内部错误'
        });
    }
});

// 更新文章（需要认证）
router.put('/:id', authenticateToken, requireAuthorOrAdmin, async (req, res) => {
    try {
        const articleId = parseInt(req.params.id);
        const { error, value } = articleSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message
            });
        }

        const updated = await Article.update(articleId, value);
        if (updated === 0) {
            return res.status(404).json({
                success: false,
                message: '文章不存在'
            });
        }

        res.json({
            success: true,
            message: '文章更新成功'
        });
    } catch (error) {
        console.error('更新文章错误:', error);
        res.status(500).json({
            success: false,
            message: '服务器内部错误'
        });
    }
});

// 删除文章（需要认证）
router.delete('/:id', authenticateToken, requireAuthorOrAdmin, async (req, res) => {
    try {
        const articleId = parseInt(req.params.id);

        const deleted = await Article.delete(articleId);
        if (deleted === 0) {
            return res.status(404).json({
                success: false,
                message: '文章不存在'
            });
        }

        res.json({
            success: true,
            message: '文章删除成功'
        });
    } catch (error) {
        console.error('删除文章错误:', error);
        res.status(500).json({
            success: false,
            message: '服务器内部错误'
        });
    }
});

module.exports = router;
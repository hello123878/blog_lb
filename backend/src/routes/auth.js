const express = require('express');
const bcrypt = require('bcryptjs');
const Joi = require('joi');
const User = require('../models/User');
const { authenticateToken, generateToken } = require('../middleware/auth');

const router = express.Router();

// 注册验证规则
const registerSchema = Joi.object({
    username: Joi.string().alphanum().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    nickname: Joi.string().min(2).max(50).optional()
});

// 登录验证规则
const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
});

// 用户注册
router.post('/register', async (req, res) => {
    try {
        // 验证输入数据
        const { error, value } = registerSchema.validate(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message
            });
        }

        const { username, email, password, nickname } = value;

        // 检查用户是否已存在
        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: '邮箱已被注册'
            });
        }

        const existingUsername = await User.findByUsername(username);
        if (existingUsername) {
            return res.status(400).json({
                success: false,
                message: '用户名已被使用'
            });
        }

        // 加密密码
        const hashedPassword = await bcrypt.hash(password, 10);

        // 创建用户
        const userId = await User.create({
            username,
            email,
            password: hashedPassword,
            nickname: nickname || username,
            role: 'author'
        });

        // 生成token
        const token = generateToken(userId);

        res.status(201).json({
            success: true,
            message: '注册成功',
            data: {
                userId,
                username,
                email,
                nickname: nickname || username,
                role: 'author',
                token
            }
        });

    } catch (error) {
        console.error('注册错误:', error);
        res.status(500).json({
            success: false,
            message: '服务器内部错误'
        });
    }
});

router.get('/me', authenticateToken, async (req, res) => {
    res.json({
        success: true,
        data: req.user
    });
});

// 用户登录
router.post('/login', async (req, res) => {
    try {
        // 验证输入数据
        const { error, value } = loginSchema.validate(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message
            });
        }

        const { email, password } = value;

        // 查找用户
        const user = await User.findByEmail(email);
        if (!user) {
            return res.status(401).json({
                success: false,
                message: '用户不存在'
            });
        }

        // 验证密码
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: '密码错误'
            });
        }

        // 生成token
        const token = generateToken(user.id);

        res.json({
            success: true,
            message: '登录成功',
            data: {
                userId: user.id,
                username: user.username,
                email: user.email,
                nickname: user.nickname,
                role: user.role,
                token
            }
        });

    } catch (error) {
        console.error('登录错误:', error);
        res.status(500).json({
            success: false,
            message: '服务器内部错误'
        });
    }
});

module.exports = router;

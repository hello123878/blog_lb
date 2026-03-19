const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

const { initDatabase } = require('./config/database');
const authRoutes = require('./routes/auth');
const articleRoutes = require('./routes/articles');

const app = express();
const PORT = process.env.PORT || 3000;
const frontendPath = path.join(__dirname, '../../frontend');

// 初始化数据库
initDatabase();

// 中间件
app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false
})); // 安全头
app.use(cors()); // 跨域
app.use(morgan('combined')); // 日志
app.use(express.json({ limit: '10mb' })); // JSON解析
app.use(express.urlencoded({ extended: true, limit: '10mb' })); // URL编码

// 静态文件服务
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use(express.static(frontendPath));

// API路由
app.use('/api/auth', authRoutes);
app.use('/api/articles', articleRoutes);
const categoryRoutes = require('./routes/categories');
app.use('/api/categories', categoryRoutes);

// 健康检查
app.get('/health', (req, res) => {
    res.json({
        success: true,
        message: '服务器运行正常',
        timestamp: new Date().toISOString()
    });
});

// API 404处理
app.use('/api', (req, res) => {
    res.status(404).json({
        success: false,
        message: '接口不存在'
    });
});

// 前端路由回退
app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
        return next();
    }

    res.sendFile(path.join(frontendPath, 'index.html'));
});

// 错误处理中间件
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: '服务器内部错误'
    });
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`服务器运行在端口 ${PORT}`);
    console.log(`访问 http://localhost:${PORT}/health 检查服务状态`);
});

module.exports = app;

-- 科技博客数据库初始化脚本
-- 创建数据库
CREATE DATABASE IF NOT EXISTS tech_blog CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE tech_blog;

-- 用户表
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    nickname VARCHAR(50),
    avatar VARCHAR(255),
    role ENUM('admin', 'author', 'reader') DEFAULT 'reader',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 分类表
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    slug VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 标签表
CREATE TABLE IF NOT EXISTS tags (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(30) UNIQUE NOT NULL,
    slug VARCHAR(30) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 文章表
CREATE TABLE IF NOT EXISTS articles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content LONGTEXT NOT NULL,
    summary TEXT,
    cover_image VARCHAR(255),
    author_id INT NOT NULL,
    category_id INT,
    status ENUM('draft', 'published', 'archived') DEFAULT 'draft',
    view_count INT DEFAULT 0,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- 文章标签关联表
CREATE TABLE IF NOT EXISTS article_tags (
    article_id INT NOT NULL,
    tag_id INT NOT NULL,
    PRIMARY KEY (article_id, tag_id),
    FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE,
    FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
);

-- 评论表
CREATE TABLE IF NOT EXISTS comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    content TEXT NOT NULL,
    article_id INT NOT NULL,
    user_id INT NOT NULL,
    parent_id INT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (parent_id) REFERENCES comments(id) ON DELETE CASCADE
);

-- 插入初始数据
INSERT INTO categories (name, slug, description) VALUES
('人工智能', 'ai', '人工智能、机器学习、深度学习相关技术'),
('前端开发', 'frontend', 'JavaScript、Vue、React等前端技术'),
('后端开发', 'backend', 'Node.js、数据库、服务器等技术'),
('移动开发', 'mobile', 'iOS、Android、Flutter等移动开发'),
('云计算', 'cloud', 'AWS、Azure、阿里云等云服务平台');

INSERT INTO tags (name, slug) VALUES
('JavaScript', 'javascript'),
('Vue.js', 'vue-js'),
('Node.js', 'nodejs'),
('MySQL', 'mysql'),
('Docker', 'docker'),
('React', 'react'),
('Python', 'python'),
('机器学习', 'machine-learning');

-- 创建管理员用户（默认密码：password）
INSERT INTO users (username, email, password, nickname, role) VALUES
('admin', 'admin@techblog.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '管理员', 'admin');

-- 创建示例文章
INSERT INTO articles (title, content, summary, author_id, category_id, status, is_featured)
SELECT '欢迎来到科技博客', '这是您的第一篇科技博客文章！您可以在这里分享最新的科技见解和技术心得。', '博客系统搭建完成，开始您的科技写作之旅吧！', 1, 2, 'published', TRUE
FROM DUAL
WHERE NOT EXISTS (
    SELECT 1 FROM articles WHERE title = '欢迎来到科技博客' AND author_id = 1
);

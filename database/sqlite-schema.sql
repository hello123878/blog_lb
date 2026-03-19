-- SQLite 数据库初始化脚本（开发环境使用）
-- 适用于没有MySQL的环境

-- 用户表
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    nickname VARCHAR(50),
    avatar VARCHAR(255),
    role TEXT CHECK(role IN ('admin', 'author', 'reader')) DEFAULT 'reader',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 分类表
CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(50) UNIQUE NOT NULL,
    slug VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 标签表
CREATE TABLE IF NOT EXISTS tags (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(30) UNIQUE NOT NULL,
    slug VARCHAR(30) UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 文章表
CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    summary TEXT,
    cover_image VARCHAR(255),
    author_id INTEGER NOT NULL,
    category_id INTEGER,
    status TEXT CHECK(status IN ('draft', 'published', 'archived')) DEFAULT 'draft',
    view_count INTEGER DEFAULT 0,
    is_featured BOOLEAN DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- 文章标签关联表
CREATE TABLE IF NOT EXISTS article_tags (
    article_id INTEGER NOT NULL,
    tag_id INTEGER NOT NULL,
    PRIMARY KEY (article_id, tag_id),
    FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE,
    FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
);

-- 评论表
CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content TEXT NOT NULL,
    article_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    parent_id INTEGER DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (parent_id) REFERENCES comments(id) ON DELETE CASCADE
);

-- 插入初始数据
INSERT OR IGNORE INTO categories (name, slug, description) VALUES
('人工智能', 'ai', '人工智能、机器学习、深度学习相关技术'),
('前端开发', 'frontend', 'JavaScript、Vue、React等前端技术'),
('后端开发', 'backend', 'Node.js、数据库、服务器等技术'),
('移动开发', 'mobile', 'iOS、Android、Flutter等移动开发'),
('云计算', 'cloud', 'AWS、Azure、阿里云等云服务平台');

INSERT OR IGNORE INTO tags (name, slug) VALUES
('JavaScript', 'javascript'),
('Vue.js', 'vue-js'),
('Node.js', 'nodejs'),
('MySQL', 'mysql'),
('Docker', 'docker'),
('React', 'react'),
('Python', 'python'),
('机器学习', 'machine-learning');

-- 创建管理员用户（密码：password）
INSERT OR IGNORE INTO users (username, email, password, nickname, role) VALUES
('admin', 'admin@techblog.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '管理员', 'admin');

-- 创建示例文章
INSERT INTO articles (title, content, summary, author_id, category_id, status, is_featured)
SELECT '欢迎来到科技博客', '这是您的第一篇科技博客文章！您可以在这里分享最新的科技见解和技术心得。', '博客系统搭建完成，开始您的科技写作之旅吧！', 1, 2, 'published', 1
WHERE NOT EXISTS (
    SELECT 1 FROM articles WHERE title = '欢迎来到科技博客' AND author_id = 1
);

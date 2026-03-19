# 🚀 科技博客系统

这是一个基于Node.js + Vue.js + SQLite的全栈科技博客系统，专为分享技术见解和学习心得而设计。

## 📋 项目特点

- ✅ **全栈开发**: Node.js后端 + Vue.js前端
- ✅ **响应式设计**: 移动端友好的Bootstrap界面
- ✅ **用户认证**: JWT认证的注册/登录系统
- ✅ **文章管理**: 完整的CRUD操作
- ✅ **分类系统**: 按技术领域分类文章
- ✅ **富文本支持**: 支持图文混排的内容编辑
- ✅ **搜索功能**: 按关键词搜索文章
- ✅ **访问量统计**: 实时文章阅读量统计

## 🏗️ 技术栈

### 后端
- **Node.js**: 服务器运行环境
- **Express.js**: Web框架
- **SQLite**: 轻量级数据库
- **JWT**: 用户认证
- **bcryptjs**: 密码加密
- **multer**: 文件上传处理

### 前端
- **Vue.js 3**: 前端框架
- **Bootstrap 5**: 响应式UI框架
- **Axios**: HTTP客户端
- **Font Awesome**: 图标库

### 数据库
- **SQLite**: 开发环境使用，生产环境可切换MySQL

## 📁 项目结构

```
tech-blog/
├── backend/               # Node.js后端
│   ├── src/
│   │   ├── config/        # 数据库配置
│   │   ├── models/        # 数据模型
│   │   ├── routes/        # API路由
│   │   └── middleware/    # 中间件
│   ├── uploads/           # 文件上传目录
│   └── package.json
├── frontend/              # Vue.js前端
│   ├── index.html         # 主页面
│   ├── css/               # 样式文件
│   ├── js/                # JavaScript
│   └── package.json
├── database/              # 数据库文件
│   ├── sqlite-schema.sql  # 数据库结构
│   └── database.sqlite    # SQLite数据库
├── start.sh               # 启动脚本
└── README.md
```

## 🚀 快速开始

### 1. 克隆项目
```bash
git clone [your-repo-url]
cd tech-blog
```

### 2. 安装依赖
```bash
# 安装后端依赖
cd backend
npm install

# 安装前端依赖（可选）
cd ../frontend
npm install
```

### 3. 启动服务
```bash
# 一键启动所有服务
./start.sh

# 或分别启动
# 后端
cd backend
npm run dev

# 前端
cd frontend
python3 -m http.server 8080
```

### 4. 访问应用
- **前端地址**: http://localhost:8080
- **后端API**: http://localhost:3000
- **健康检查**: http://localhost:3000/health
- **线上部署**: 参考 [DEPLOYMENT.md](/Users/lb/tech-blog/DEPLOYMENT.md) 使用 Render 单服务部署

## 🔧 API接口文档

### 认证接口
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `GET /api/auth/me` - 获取当前用户信息

### 文章接口
- `GET /api/articles` - 获取文章列表
- `GET /api/articles/:id` - 获取文章详情
- `GET /api/articles/my` - 获取当前用户的文章（需要认证）
- `POST /api/articles` - 创建文章（需要认证）
- `PUT /api/articles/:id` - 更新文章（需要认证）
- `DELETE /api/articles/:id` - 删除文章（需要认证）

### 分类接口
- `GET /api/categories` - 获取分类列表

## 📱 功能演示

### 用户功能
1. **注册登录**: 新用户注册，已有用户登录
2. **浏览文章**: 查看所有已发布的文章
3. **分类筛选**: 按技术领域筛选文章
4. **搜索文章**: 通过关键词查找相关内容

### 作者功能
1. **发布文章**: 创建新的技术文章
2. **编辑文章**: 修改已发布的文章内容
3. **删除文章**: 移除不需要的文章
4. **管理分类**: 为文章选择合适分类

### 管理功能
1. **用户管理**: 管理员可以管理用户权限
2. **内容审核**: 管理所有发布的文章

## 🎯 下一步开发计划

### 高级功能
- [ ] 富文本编辑器集成（Quill.js或TinyMCE）
- [ ] 图片上传和CDN集成
- [ ] 评论系统
- [ ] 文章点赞和收藏
- [ ] RSS订阅
- [ ] SEO优化
- [ ] 网站地图
- [ ] 社交分享

### 性能优化
- [ ] 分页加载
- [ ] 缓存机制
- [ ] CDN部署
- [ ] 图片压缩

### 部署方案
- [ ] Docker容器化
- [ ] Nginx反向代理
- [ ] HTTPS证书配置
- [ ] 生产环境MySQL

## 📝 开发笔记

### 学习要点
1. **RESTful API设计**: 学习如何设计符合REST规范的API
2. **数据库设计**: 理解关系型数据库的设计原则
3. **前端组件化**: 掌握Vue.js的组件化开发思想
4. **用户认证**: 了解JWT认证的实现原理
5. **安全防护**: 学习常见的Web安全防护措施

### 常见问题解决
- **CORS问题**: 使用cors中间件解决跨域
- **文件上传**: 使用multer处理文件上传
- **字符编码**: 确保UTF-8编码支持中文
- **错误处理**: 统一的错误处理机制

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙋‍♂️ 联系方式

- 项目作者: [Your Name]
- 邮箱: [your.email@example.com]
- 项目链接: [https://github.com/yourusername/tech-blog](https://github.com/yourusername/tech-blog)

---

**🎉 恭喜你完成了科技博客的搭建！**

现在你拥有了一个功能完整的科技博客系统，可以开始分享你的技术见解和学习心得了。

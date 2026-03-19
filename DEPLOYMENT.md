# 🚀 部署到GitHub指南

## 📦 快速部署步骤

### 1. 本地准备
项目已完成，包含：
- ✅ 完整的Node.js后端
- ✅ 响应式前端页面
- ✅ SQLite数据库
- ✅ 部署脚本

### 2. 部署命令
```bash
# 添加所有文件
git add .

# 提交更改
git commit -m "🚀 科技博客系统 v1.0 - 完整版"

# 推送到GitHub
git push origin main
```

### 3. 项目结构
```
hello123878/blog_lb/
├── backend/          # Node.js后端
├── frontend/         # 前端页面
├── database/         # 数据库
├── .gitignore        # Git忽略文件
├── README.md         # 项目说明
├── DEPLOYMENT.md     # 部署指南
└── start.sh          # 启动脚本
```

### 4. 访问方式
- **GitHub Pages**: 使用前端页面
- **本地运行**: 使用Node.js后端
- **静态部署**: 直接使用HTML页面

### 5. 使用说明
1. **克隆项目**:
   ```bash
   git clone https://github.com/hello123878/blog_lb.git
   cd blog_lb
   ```

2. **启动服务**:
   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. **访问应用**:
   - 打开 `simple-blog.html` 即可使用
   - 或访问 `http://localhost:3000/simple-blog.html`
# 🚀 部署到 Render 指南

## 📦 推荐方案

本项目推荐使用 Render 的单个 Node Web Service 部署：
- 后端 API 和前端页面由同一个 Express 服务提供
- SQLite 数据库存放在 Render Persistent Disk 上
- 部署完成后可直接通过公网域名访问完整博客

## 1. Render 部署准备

仓库中已经包含：
- `render.yaml`：Render Blueprint 配置
- 同源 API 请求配置
- Express 静态托管前端配置
- 可配置的 SQLite 数据库路径

## 2. 在 Render 上部署

1. 登录 Render
2. 选择 `New +` -> `Blueprint`
3. 连接 GitHub 仓库：`hello123878/blog_lb`
4. Render 会读取仓库根目录的 `render.yaml`
5. 确认创建 Web Service 和 Persistent Disk
6. 点击部署

## 3. 部署完成后

- Render 会分配一个公网地址，类似：
  `https://blog-lb.onrender.com`
- 直接访问这个地址即可打开博客首页
- 登录默认管理员：
  `admin@techblog.com / password`

## 4. 说明

- `DB_PATH` 已配置为挂载磁盘内的 SQLite 文件
- 如果你删除 Render 服务但保留磁盘，数据库数据仍可保留
- 首次冷启动可能会稍慢，这是 Render 免费/低配实例的常见现象

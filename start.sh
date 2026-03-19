#!/bin/bash

# 科技博客启动脚本
echo "🚀 启动科技博客系统..."

# 启动后端服务器
echo "📡 启动Node.js后端..."
cd backend
npm run dev &
BACKEND_PID=$!

# 等待后端启动
sleep 3

# 检查后端是否启动成功
if curl -s http://localhost:3000/health > /dev/null; then
    echo "✅ 后端启动成功！"
    echo "🌐 后端API地址: http://localhost:3000"
else
    echo "❌ 后端启动失败，请检查错误"
    exit 1
fi

# 启动前端开发服务器
echo "🎨 启动前端服务..."
cd ../frontend
echo "📱 前端地址: http://localhost:8080"
echo "   或者直接打开 frontend/index.html"

echo ""
echo "🎉 科技博客系统启动完成！"
echo ""
echo "📖 使用说明："
echo "1. 打开浏览器访问: http://localhost:8080 或 frontend/index.html"
echo "2. 注册新用户或使用默认管理员: admin@techblog.com / password"
echo "3. 开始发布你的科技文章！"
echo ""
echo "🔧 开发提示："
echo "- 后端代码在 backend/ 目录"
echo "- 前端代码在 frontend/ 目录"
echo "- 数据库文件在 database/database.sqlite"
echo ""
echo "按 Ctrl+C 停止服务"

# 等待用户输入
wait $BACKEND_PID

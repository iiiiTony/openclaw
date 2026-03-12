#!/bin/bash

# 部署到Vercel的简单脚本
# 需要先设置 VERCEL_TOKEN 环境变量

echo "打包项目文件..."
tar -czf deploy.tar.gz index.html style.css script.js vercel.json

echo "正在部署到Vercel..."
# 这里应该使用Vercel API，但需要token
echo "请通过以下方式部署："
echo ""
echo "1. 访问 https://vercel.com/new"
echo "2. 导入GitHub仓库: iiiiTony/openclaw"
echo "3. 点击Deploy"
echo ""
echo "或者使用Vercel CLI:"
echo "npx vercel --prod"
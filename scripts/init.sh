#!/bin/bash

# 项目初始化脚本

echo ""
echo "╔════════════════════════════════════════╗"
echo "║  🎬 Remotion 视频生成项目              ║"
echo "║     完整项目初始化和启动               ║"
echo "╚════════════════════════════════════════╝"
echo ""

# 获取项目目录
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 打印带颜色的消息
print_step() {
    echo -e "${BLUE}→${NC} $1"
}

print_success() {
    echo -e "${GREEN}✓${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

# 检查 Node.js
print_step "检查环境..."
if ! command -v node &> /dev/null; then
    print_error "Node.js 未安装"
    echo "请访问 https://nodejs.org/ 安装 Node.js"
    exit 1
fi
print_success "Node.js 已安装 $(node --version)"

# 检查 npm
if ! command -v npm &> /dev/null; then
    print_error "npm 未安装"
    exit 1
fi
print_success "npm 已安装 $(npm --version)"

# 检查依赖
print_step "检查依赖..."
if [ ! -d "node_modules" ]; then
    print_warning "依赖未安装，正在安装..."
    npm install
    print_success "依赖安装完成"
else
    print_success "依赖已安装"
fi

# 显示可用命令
echo ""
echo "╔════════════════════════════════════════╗"
echo "║  📋 可用的命令                         ║"
echo "╚════════════════════════════════════════╝"
echo ""
echo -e "  ${BLUE}开发相关:${NC}"
echo "    npm start              启动开发服务器"
echo "    npm run render-s1      渲染 S1 视频"
echo "    npm run render-all     批量渲染所有视频"
echo ""
echo -e "  ${BLUE}脚本命令:${NC}"
echo "    ./start.sh             交互式启动菜单"
echo "    ./verify.sh            验证项目完整性"
echo ""
echo -e "  ${BLUE}Make 命令:${NC}"
echo "    make help              查看帮助"
echo "    make start             启动开发服务器"
echo "    make render-all        批量渲染"
echo "    make clean             清空输出目录"
echo ""

# 显示快速启动建议
echo "╔════════════════════════════════════════╗"
echo "║  🚀 快速启动                           ║"
echo "╚════════════════════════════════════════╝"
echo ""
print_step "建议的第一步:"
echo ""
echo "  要启动开发服务器，运行："
echo ""
echo -e "  ${GREEN}npm start${NC}"
echo ""
echo "  这将在 http://localhost:3000 打开浏览器"
echo "  你可以预览和编辑视频效果"
echo ""

# 显示资源信息
echo "╔════════════════════════════════════════╗"
echo "║  📊 资源信息                           ║"
echo "╚════════════════════════════════════════╝"
echo ""
json_count=$(ls -1 json/*.json 2>/dev/null | wc -l)
wav_count=$(ls -1 wav/*.wav 2>/dev/null | wc -l)
slide_count=$(ls -1 slide/*.webp 2>/dev/null | wc -l)

echo "  📝 字幕文件:  $json_count 个 (json 目录)"
echo "  🔊 音频文件:  $wav_count 个 (wav 目录)"
echo "  🖼️  幻灯片:   $slide_count 个 (slide 目录)"
echo ""

# 显示文档信息
echo "╔════════════════════════════════════════╗"
echo "║  📚 文档资源                           ║"
echo "╚════════════════════════════════════════╝"
echo ""
echo "  README.md        - 完整项目说明"
echo "  QUICKSTART.md    - 5分钟快速开始指南"
echo "  GUIDE.md         - 详细使用指南"
echo "  CONFIG.md        - 配置选项详解"
echo "  SUMMARY.md       - 项目完成总结"
echo ""

echo -e "${GREEN}项目已准备就绪！${NC}"
echo ""
echo "查询更多信息: 查看 README.md 或 QUICKSTART.md"
echo ""

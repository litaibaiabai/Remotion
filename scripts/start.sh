#!/bin/bash

# Remotion 视频生成器 - 快速启动脚本

echo "================================"
echo "  Remotion 视频生成器 🎬"
echo "================================"
echo ""

# 检查是否安装了依赖
if [ ! -d "node_modules" ]; then
    echo "📦 正在安装依赖..."
    npm install
    echo ""
fi

# 显示菜单
echo "请选择操作："
echo ""
echo "1) 启动开发服务器 (npm start)"
echo "2) 渲染单个视频"
echo "3) 批量渲染所有视频"
echo "4) 查看帮助信息"
echo ""

read -p "请输入选项 (1-4): " choice

case $choice in
    1)
        echo ""
        echo "🚀 启动开发服务器..."
        echo "开发服务器将在 http://localhost:3000 启动"
        echo "按 Ctrl+C 停止服务器"
        echo ""
        npm start
        ;;
    2)
        echo ""
        read -p "请输入视频 ID (S1-S15): " videoId
        if [[ $videoId =~ ^S([0-9]|1[0-5])$ ]]; then
            echo ""
            echo "🎬 正在渲染 $videoId..."
            npm run render-s1
            echo ""
            echo "✓ 渲染完成！输出文件在 output/ 目录"
        else
            echo "❌ 无效的视频 ID。请输入 S1-S15 之间的值"
        fi
        ;;
    3)
        echo ""
        echo "🎬 开始批量渲染所有视频..."
        echo "这可能需要较长时间，请耐心等待..."
        echo ""
        npm run render-all
        echo ""
        echo "✓ 所有视频渲染完成！"
        ;;
    4)
        echo ""
        echo "📖 帮助信息："
        echo ""
        echo "项目结构："
        echo "  json/     - 字幕文件 (S1.json, S2.json, ...)"
        echo "  wav/      - 音频文件 (S1.wav, S2.wav, ...)"
        echo "  slide/    - 幻灯片图片 (p01.webp, p02.webp, ...)"
        echo "  src/      - 源代码"
        echo "  output/   - 输出视频"
        echo ""
        echo "命令："
        echo "  npm start       - 启动开发服务器"
        echo "  npm run render-s1   - 渲染 S1 视频"
        echo "  npm run render-all  - 批量渲染所有视频"
        echo ""
        echo "更多信息请查看 README.md 文件"
        echo ""
        ;;
    *)
        echo "❌ 无效的选项"
        exit 1
        ;;
esac

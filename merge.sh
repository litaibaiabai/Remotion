# #!/bin/bash

# # ===================== 配置项 =====================
# # 源文件夹（存放待合并MP4的文件夹）
# SOURCE_DIR="./output"
# # 输出文件名
# OUTPUT_FILE="merged_output.mp4"
# # 临时列表文件（存放MP4文件路径，合并完成后自动删除）
# TEMP_LIST="mp4_list.txt"
# # ==================================================

# # 检查ffmpeg是否已安装
# if ! command -v ffmpeg &> /dev/null; then
#     echo "错误：未检测到ffmpeg，请先安装！"
#     echo "macOS安装方式：brew install ffmpeg"
#     exit 1
# fi

# # 检查源文件夹是否存在
# if [ ! -d "$SOURCE_DIR" ]; then
#     echo "错误：文件夹 $SOURCE_DIR 不存在！"
#     exit 1
# fi

# # 检查源文件夹下是否有MP4文件
# MP4_COUNT=$(find "$SOURCE_DIR" -maxdepth 1 -type f -name "*.mp4" | wc -l)
# if [ $MP4_COUNT -eq 0 ]; then
#     echo "错误：文件夹 $SOURCE_DIR 中未找到任何MP4文件！"
#     exit 1
# fi

# echo "检测到 $MP4_COUNT 个MP4文件，开始生成合并列表..."

# # 生成ffmpeg需要的文件列表（按文件名排序，确保合并顺序）
# # 使用绝对路径避免路径问题，macOS下用greadlink如果有问题，这里用realpath
# find "$SOURCE_DIR" -maxdepth 1 -type f -name "*.mp4" | sort | while read -r file; do
#     # 转换为绝对路径（兼容macOS）
#     ABS_PATH=$(realpath "$file")
#     # 写入列表文件（ffmpeg的concat格式要求）
#     echo "file '$ABS_PATH'" >> "$TEMP_LIST"
# done

# echo "开始合并MP4文件，请耐心等待（耗时取决于文件大小）..."

# # 执行ffmpeg合并命令
# # -safe 0 允许使用绝对路径
# # -c copy 直接复制音视频流，不重新编码（速度快，无质量损失）
# ffmpeg -f concat -safe 0 -i "$TEMP_LIST" -c copy "$OUTPUT_FILE"

# # 检查合并是否成功
# if [ $? -eq 0 ]; then
#     echo "✅ 合并成功！输出文件：$OUTPUT_FILE"
# else
#     echo "❌ 合并失败！请检查ffmpeg命令是否报错。"
# fi

# # 清理临时文件
# rm -f "$TEMP_LIST"
# echo "临时文件已清理完成。"


#!/bin/bash

# ===================== 配置项 =====================
SOURCE_DIR="./output"
OUTPUT_FILE="merged_output.mp4"
TEMP_LIST="mp4_list.txt"
# ==================================================

# 检查ffmpeg
if ! command -v ffmpeg &> /dev/null; then
    echo "错误：未安装ffmpeg！"
    exit 1
fi

# 检查文件夹
if [ ! -d "$SOURCE_DIR" ]; then
    echo "错误：文件夹 $SOURCE_DIR 不存在！"
    exit 1
fi

# 统计P开头的MP4文件
MP4_COUNT=$(find "$SOURCE_DIR" -maxdepth 1 -type f -name "P*.mp4" | wc -l)
if [ $MP4_COUNT -eq 0 ]; then
    echo "错误：未找到 P 开头的 MP4 文件！"
    exit 1
fi

echo "检测到 $MP4_COUNT 个文件，生成合并列表..."
> "$TEMP_LIST" # 清空临时文件

# ✅ 核心：sort -V 自动兼容 无补零 / 带前导零 两种格式
find "$SOURCE_DIR" -maxdepth 1 -type f -name "P*.mp4" | sort -V | while read -r file; do
    ABS_PATH=$(realpath "$file")
    echo "file '$ABS_PATH'" >> "$TEMP_LIST"
done

echo "开始合并..."
ffmpeg -f concat -safe 0 -i "$TEMP_LIST" -c copy "$OUTPUT_FILE" -y

# 结果判断
if [ $? -eq 0 ]; then
    echo "✅ 合并成功！文件：$OUTPUT_FILE"
else
    echo "❌ 合并失败！"
fi

# 清理
rm -f "$TEMP_LIST"
echo "清理完成！"
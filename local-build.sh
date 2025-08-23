#!/bin/bash
set -e

# 本地构建脚本
DIST_DIR="src/.vuepress/dist"

echo "🧹 清理旧的构建目录..."
rm -rf "$DIST_DIR"
mkdir -p "$DIST_DIR"

# 遍历 src/posts 下的子目录
for dir in src/posts/*; do
  if [ -d "$dir" ]; then
    name=$(basename "$dir")
    echo "🚀 正在构建模块: $name"

    OUT_DIR="src/.vuepress/.temp-dist/$name"
    NODE_OPTIONS=--max-old-space-size=4096 npx vuepress build "$dir" --dest "$OUT_DIR"

    echo "📦 合并 $name 到 dist/$name"
    mkdir -p "$DIST_DIR/$name"
    cp -r "$OUT_DIR/"* "$DIST_DIR/$name/"
  fi
done

# VuePress 部署需要这个文件
touch "$DIST_DIR/.nojekyll"

echo "✅ 本地构建完成！最终输出目录：$DIST_DIR"

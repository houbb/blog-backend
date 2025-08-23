#!/bin/bash
set -e

# 最终输出目录
DIST_DIR="src/.vuepress/dist"
rm -rf $DIST_DIR
mkdir -p $DIST_DIR

# 遍历 src/posts 下的子目录
for dir in src/posts/*; do
  if [ -d "$dir" ]; then
    name=$(basename "$dir")
    echo "🚀 Building $name"

    # 指定输出目录到临时文件夹
    OUT_DIR="src/.vuepress/.temp-dist/$name"
    NODE_OPTIONS=--max-old-space-size=4096 npx vuepress build "$dir" --dest "$OUT_DIR"

    # 合并到最终 dist
    mkdir -p "$DIST_DIR/$name"
    cp -r "$OUT_DIR/"* "$DIST_DIR/$name/"
  fi
done

# VuePress 部署需要这个文件
touch $DIST_DIR/.nojekyll
echo "✅ All docs built successfully!"

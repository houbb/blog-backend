// count-md-files-by-category.js
// 统计 src/posts 下每个文件夹的 md 文件数量，倒排输出到 category-count.txt

const fs = require('fs');
const path = require('path');

const postsDir = path.join(__dirname, 'src', 'posts');
const outputFile = path.join(__dirname, 'category-count.txt');

function countMdFilesInDir(dir) {
  return fs.readdirSync(dir).filter(f => f.endsWith('.md') && fs.statSync(path.join(dir, f)).isFile()).length;
}

function main() {
  const result = [];
  fs.readdirSync(postsDir, { withFileTypes: true }).forEach(entry => {
    if (entry.isDirectory()) {
      const categoryDir = path.join(postsDir, entry.name);
      const count = countMdFilesInDir(categoryDir);
      result.push({ name: entry.name, count });
    }
  });
  // 按数量倒排
  result.sort((a, b) => b.count - a.count);
  // 输出到文件
  const lines = result.map(r => `${r.name}: ${r.count}`);
  fs.writeFileSync(outputFile, lines.join('\n'), 'utf8');
  console.log('统计结果已输出到 category-count.txt');
}

main();

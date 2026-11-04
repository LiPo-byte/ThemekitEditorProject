/**
 * 从 public/fonts 下的字体文件生成 font-line-height.json（postscriptName → 行高 / 字号）
 * 新增或替换字体后手动执行：node scripts/gen-font-line-height.js
 *
 * 系数取 (hhea.ascender - hhea.descender + hhea.lineGap) / unitsPerEm，
 * 与 iOS UIFont.lineHeight 的算法一致，textHeight = round(textSize * 系数)。
 */

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const FONT_DIR = path.join(ROOT, 'public', 'fonts');
const MANIFEST = path.join(ROOT, 'src', 'pages', 'editor-xyflow', 'components', 'font-manifest.json');
const TARGET = path.join(ROOT, 'src', 'pages', 'editor-xyflow', 'components', 'font-line-height.json');

function readLineHeightRatio(buf) {
  // .ttc 取第一个字体
  const offset = buf.toString('ascii', 0, 4) === 'ttcf' ? buf.readUInt32BE(12) : 0;
  const numTables = buf.readUInt16BE(offset + 4);
  const tables = {};
  for (let i = 0; i < numTables; i++) {
    const record = offset + 12 + i * 16;
    tables[buf.toString('ascii', record, record + 4)] = buf.readUInt32BE(record + 8);
  }
  if (tables.head === undefined || tables.hhea === undefined) {
    throw new Error('缺少 head / hhea 表');
  }
  const unitsPerEm = buf.readUInt16BE(tables.head + 18);
  const ascender = buf.readInt16BE(tables.hhea + 4);
  const descender = buf.readInt16BE(tables.hhea + 6);
  const lineGap = buf.readInt16BE(tables.hhea + 8);
  return (ascender - descender + lineGap) / unitsPerEm;
}

function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
  const result = {};
  for (const item of manifest) {
    const name = item.postscriptName?.trim();
    if (!name || !item.file || result[name] !== undefined) continue;
    try {
      const ratio = readLineHeightRatio(fs.readFileSync(path.join(FONT_DIR, item.file)));
      result[name] = Number(ratio.toFixed(4));
    } catch (e) {
      console.warn(`⚠ ${item.file} 解析失败，跳过：${e.message}`);
    }
  }
  fs.writeFileSync(TARGET, `${JSON.stringify(result, null, 2)}\n`);
  console.log(`✓ 已生成 ${Object.keys(result).length} 个字体的行高系数到 ${path.relative(ROOT, TARGET)}`);
}

main();

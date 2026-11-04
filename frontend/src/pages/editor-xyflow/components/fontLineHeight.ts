import fontLineHeight from './font-line-height.json';

const FONT_LINE_HEIGHT_RATIO = fontLineHeight as Record<string, number>;

// public/fonts 里没有的系统字体，取其 hhea 标准值
const SYSTEM_FONT_LINE_HEIGHT_RATIO: Record<string, number> = {
  PingFangSC: 1.4,
};

const FALLBACK_LINE_HEIGHT_RATIO = 1.2;

const getLineHeightRatio = (font?: unknown): number => {
  if (typeof font !== 'string' || !font) return FALLBACK_LINE_HEIGHT_RATIO;
  // 兼容配置里 "Helvetica Neue-Bold" 这类带空格的写法
  const name = font.replace(/\s+/g, '');
  const ratio = FONT_LINE_HEIGHT_RATIO[font] ?? FONT_LINE_HEIGHT_RATIO[name];
  if (ratio !== undefined) return ratio;
  const family = name.split('-')[0];
  return SYSTEM_FONT_LINE_HEIGHT_RATIO[family] ?? FALLBACK_LINE_HEIGHT_RATIO;
};

/** 按字体行高系数算 textHeight，textSize 无效时返回 undefined */
export const calcTextHeight = (font: unknown, textSize: unknown): number | undefined => {
  const size = Number(textSize);
  if (!Number.isFinite(size) || size <= 0) return undefined;
  return Math.round(size * getLineHeightRatio(font));
};

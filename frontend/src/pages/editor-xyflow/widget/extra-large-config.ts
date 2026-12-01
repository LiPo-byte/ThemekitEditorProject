/**
 * Extra Large Widget（XL）配置。
 * XL 挂在平台配置（common / ios / android）的 extraLargeWidget 字段下，与 sizes 平级；
 * 打包时对应组件包里的 extra_large_widget/ 子目录。
 */

/** 画布尺寸：素材是 652×1050，与其它尺寸一样按 1/2 显示 */
export const EXTRA_LARGE_WIDGET_SIZE = {
  width: 326,
  height: 525,
};

/**
 * 导出尺寸（对照标准包 extra_large_widget/）：
 * 静态包 elw_extra_bg_icon.jpg / preview.jpg 为 652×1050，gif 包两者都是 326×525；
 * exl_linklarge_{i}.png 不分静态/gif，按 frame 百分比 × static 尺寸。
 */
export const EXTRA_LARGE_WIDGET_EXPORT_SIZE = {
  static: { width: 652, height: 1050 },
  dynamic: { width: 326, height: 525 },
};

/**
 * 固定模板，key 是外层组件 type（不是 extra_large_widget_spec.json 里的 type）→ layoutType。
 * 格式：w{中心x%},h{中心y%},w{宽%},h{高%}，百分比相对整个 XL 画面。
 */
export const EXTRA_LARGE_WIDGET_FRAMES: Record<
  number,
  Record<number, string[]>
> = {
  14: {
    0: [
      'w50,h82.86,w92.02,h16.76',
      'w50,h16.76,w21.47,h13.33',
      'w25.77,h22.86,w21.47,h13.33',
      'w74.23,h22.86,w21.47,h13.33',
      'w14.72,h37.52,w21.47,h13.33',
      'w50,h37.71,w32.52,h20.19',
      'w85.28,h37.52,w21.47,h13.33',
      'w25.77,h52.57,w21.47,h13.33',
      'w74.23,h52.57,w21.47,h13.33',
      'w50,h58.67,w21.47,h13.33',
      'w25.46,h82.86,w18.4,h11.43',
      'w50,h82.86,w18.4,h11.43',
      'w74.54,h82.86,w18.4,h11.43',
    ],
    1: [
      'w50,h15.62,w90.8,h26.28',
      'w25.77,h43.43,w42.33,h26.28',
      'w74.23,h43.43,w42.33,h26.28',
      'w14.11,h64,w19.02,h11.81',
      'w37.42,h64,w19.02,h11.81',
      'w25.77,h78.48,w42.33,h11.81',
      'w62.58,h71.24,w19.02,h26.28',
      'w85.89,h71.24,w19.02,h26.28',
      'w14.11,h91.81,w19.01,h11.81',
      'w37.42,h91.81,w19.02,h11.81',
      'w62.58,h91.81,w19.02,h11.81',
      'w85.89,h91.81,w19.02,h11.81',
    ],
    5: [
      'w35.28,h16.76,w53.99,h15.24',
      'w79.45,h16.76,w24.54,h15.24',
      'w20.55,h35.05,w24.54,h15.24',
      'w64.72,h44.19,w53.99,h33.52',
      'w20.55,h53.33,w24.54,h15.24',
      'w20.55,h71.62,w24.54,h15.24',
      'w50,h71.62,w24.54,h15.24',
      'w79.45,h71.62,w24.54,h15.24',
    ],
    6: [
      'w50,h50,w100,h100',
      'w50,h12.57,w30.67,h19.05',
      'w50,h27.62,w53.37,h7.62',
      'w50,h46.76,w89.88,h12',
      'w50,h60.28,w89.88,h12',
      'w50,h73.81,w89.88,h12',
      'w50,h87.33,w89.88,h12',
    ],
    7: [
      'w50,h50,w100,h100',
      'w18.1,h12.1,w23.93,h17.33',
      'w18.1,h49.9,w23.93,h51.43',
      'w18.1,h87.71,w23.93,h17.33',
      'w66.41,h32.86,w55.52,h58.86',
      'w66.41,h70.67,w55.52,h9.9',
      'w66.41,h87.71,w55.52,h17.33',
    ],
    8: [
      'w20.24,h8.19,w23.93,h9.9',
      'w64.88,h8.19,w53.68,h9.9',
      'w50,h44.09,w83.43,h57.71',
      'w35.12,h80,w53.68,h9.9',
      'w79.75,h80,w23.93,h9.9',
      'w20.24,h92,w23.93,h9.9',
      'w50,h92,w23.93,h9.9',
      'w79.75,h92,w23.93,h9.9',
    ],
    9: [
      'w50,h29.33,w85.28,h45.33',
      'w21.62,h15.9,w23.62,h7.43',
      'w21.62,h24.86,w23.62,h7.43',
      'w21.62,h33.81,w23.62,h7.43',
      'w21.62,h42.76,w23.62,h7.43',
      'w64.26,h29.33,w56.75,h45.33',
      'w25.77,h66.1,w36.81,h22.86',
      'w59.2,h66.1,w18.4,h22.86',
      'w83.44,h66.1,w18.4,h22.86',
      'w50,h86.76,w85.28,h13.14',
    ],
  },
};

export const getExtraLargeWidgetFrames = (
  type: number,
  layoutType?: number,
): string[] => EXTRA_LARGE_WIDGET_FRAMES[type]?.[layoutType || 0] ?? [];

/** frame 字符串 → 相对 XL 画面的 left/top/width/height（%） */
export const parseExtraLargeWidgetFrame = (frame: string) => {
  const [cx, cy, width, height] = frame
    .split(',')
    .map((part) => Number(part.replace(/[wh]/g, '')));
  return {
    left: cx - width / 2,
    top: cy - height / 2,
    width,
    height,
  };
};

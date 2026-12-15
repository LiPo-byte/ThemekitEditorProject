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
 * 与 EXTRA_LARGE_WIDGET_SIZE 不同的画布尺寸，key 是 `${XL 自身 type}_${layoutType}`（type 同 TYPE_EXTRA_LARGE_WIDGET_TYPE_MAP）。
 * figure_shelf 按素材原尺寸显示，不像其它 XL 那样按 1/2 显示。
 */
export const EXTRA_LARGE_WIDGET_SIZE_MAP: Record<string, { width: number; height: number }> = {
  // figure_shelf：layout 1 素材 500×805，其余 516×831
  "0_0": { width: 516, height: 831 },
  "0_1": { width: 516, height: 831 },
  "0_2": { width: 516, height: 831 },
  "0_3": { width: 516, height: 831 },
  "0_4": { width: 516, height: 831 },
  "0_5": { width: 516, height: 831 },
  "0_6": { width: 516, height: 831 },
};

export const getExtraLargeWidgetSize = (xlType: number, layoutType?: number) =>
  EXTRA_LARGE_WIDGET_SIZE_MAP[`${xlType}_${layoutType ?? 0}`] ?? EXTRA_LARGE_WIDGET_SIZE;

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
      'w35.28,h16.76,w53.99,h15.24',
      'w79.45,h16.76,w24.54,h15.24',
      'w20.55,h35.05,w24.54,h15.24',
      'w64.72,h44.19,w53.99,h33.52',
      'w20.55,h53.33,w24.54,h15.24',
      'w20.55,h71.62,w24.54,h15.24',
      'w50,h71.62,w24.54,h15.24',
      'w79.45,h71.62,w24.54,h15.24',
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
      'w50,h50,w100,h100',
      'w18.1,h12.1,w23.93,h17.33',
      'w18.1,h49.9,w23.93,h51.43',
      'w18.1,h87.71,w23.93,h17.33',
      'w66.41,h32.86,w55.52,h58.86',
      'w66.41,h70.67,w55.52,h9.9',
      'w66.41,h87.71,w55.52,h17.33',
    ],
  },
  19: {
    0: [
      "w23.36,h16.28,w31.59,h31.59",
      "w50.05,h16.28,w31.59,h31.59",
      "w77.66,h16.28,w31.59,h31.59",
      "w23.36,h39.33,w31.59,h31.59",
      "w50.05,h39.33,w31.59,h31.59",
      "w77.66,h39.33,w31.59,h31.59",
      "w23.36,h62.82,w31.59,h31.59",
      "w50.05,h62.82,w31.59,h31.59",
      "w77.66,h62.82,w31.59,h31.59",
      "w23.36,h86.44,w31.59,h31.59",
      "w50.05,h86.44,w31.59,h31.59",
      "w77.66,h86.44,w31.59,h31.59"
    ],
    1: [
      "w20.55,h35.81,w26.38,h16.23",
      "w50.20,h35.81,w26.38,h16.23",
      "w79.65,h35.81,w26.38,h16.23",
      "w20.55,h54.41,w26.38,h16.23",
      "w20.55,h73.08,w26.38,h16.23",
      "w64.93,h63.74,w55.83,h34.87"
    ],
    2: [
      "w49.13,h22.32,w23,h31.59",
      "w69.73,h24.54,w18.2,h24.64",
      "w76.89,h43.3,w21.67,h29.65",
      "w24.54,h64.19,w24.33,h30.67",
      "w48.87,h64.19,w24.33,h30.67",
      "w37.83,h85.65,w30.67,h30.67"
    ],
    3: [
      "w50,h40.47,w17.58,h17.58",
      "w36.19,h54,w17.38,h17.38",
      "w63.7,h54,w17.38,h17.38",
      "w27.2,h68.47,w16.15,h16.15",
      "w50,h68.47,w16.15,h16.15",
      "w73,h68.47,w16.15,h16.15"
    ],
    4: [
      "w24.95,h20.8,w23.52,h23.52",
      "w49.28,h20.8,w23.52,h23.52",
      "w73.62,h20.8,w23.52,h23.52",
      "w24.95,h39.3,w23.52,h23.52",
      "w49.28,h39.3,w23.52,h23.52",
      "w73.62,h39.3,w23.52,h23.52",
      "w24.95,h58.28,w23.52,h23.52",
      "w49.28,h58.28,w23.52,h23.52",
      "w73.62,h58.28,w23.52,h23.52"
    ],
    5: [
      "w38.34,h34.76,w21.47,h31.8",
      "w59.71,h34.76,w21.47,h31.8",
      "w28.12,h64.38,w16.15,h16.15",
      "w48.92,h70.19,w25.25,h38.96",
      "w69.63,h68.35,w16.15,h17.69"
    ],
    6: [
      "w50,h15.4,w10.33,h7.81",
      "w15.49,h25.84,w9.3,h7.1",
      "w29.19,h25.84,w9.3,h7.1",
      "w43,h25.84,w9.3,h7.1",
      "w56.9,h25.84,w9.3,h7.1",
      "w70.71,h25.84,w9.3,h7.1",
      "w84.51,h25.84,w9.3,h7.1",
      "w15.49,h35.17,w9.3,h7.1",
      "w84.51,h35.17,w9.3,h7.1",
      "w15.49,h44.51,w9.3,h7.1",
      "w84.51,h44.51,w9.3,h7.1",
      "w15.49,h54.1,w9.3,h7.1",
      "w84.51,h54.1,w9.3,h7.1",
      "w15.49,h63.37,w9.3,h7.1",
      "w29.19,h63.37,w9.3,h7.1",
      "w43,h63.37,w9.3,h7.1",
      "w56.9,h63.37,w9.3,h7.1",
      "w70.71,h63.37,w9.3,h7.1",
      "w84.51,h63.37,w9.3,h7.1",
      "w15.49,h72.57,w9.3,h7.1",
      "w29.19,h72.57,w9.3,h7.1",
      "w43,h72.57,w9.3,h7.1",
      "w56.9,h72.57,w9.3,h7.1",
      "w70.71,h72.57,w9.3,h7.1",
      "w84.51,h72.57,w9.3,h7.1",
      "w33.9,h83.43,w9.3,h7.1",
      "w66.31,h83.43,w9.3,h7.1",
      "w15.49,h92.57,w9.3,h7.1",
      "w29.19,h92.57,w9.3,h7.1",
      "w70.71,h92.57,w9.3,h7.1",
      "w84.51,h92.57,w9.3,h7.1",
      "w50,h45.14,w37.12,h22.1"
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

/** XL 目录下按固定文件名查找的单张图，节点里存成 { source } */
export type ExtraLargeWidgetImageRule = {
  field: string;
  /** 不含扩展名，相对 XL 目录 */
  filename: string;
  /** 按顺序尝试；isGif 为 true 时优先用 gifExts */
  exts: string[];
  gifExts?: string[];
  /** 画布底图：按图片实际尺寸算 XL 根上 crop_props 的缩放 */
  isBackground?: boolean;
  /** 缺图时提示 */
  required?: boolean;
  /** 导出时拉伸到 EXTRA_LARGE_WIDGET_EXPORT_SIZE.static；不配则保持原图像素。背景图不看这个字段 */
  exportStretch?: boolean;
};

/** spec 里的槽位数组 + 每个槽位一张图，节点里图片数组与槽位一一对应 */
export type ExtraLargeWidgetSlotRule = {
  /** spec / 节点里的槽位字段 */
  linksField: string;
  /** 节点里与槽位对应的图片数组字段，每项 { source, crop_props } */
  sourceField: string;
  /** index 从 0 开始，返回不含扩展名的文件名 */
  filename: (index: number) => string;
  exts: string[];
};

export type ExtraLargeWidgetRule = {
  /** 包里的 XL 子目录 */
  dir: string;
  specFile: string;
  canvasSize: { width: number; height: number };
  images: ExtraLargeWidgetImageRule[];
  slots: ExtraLargeWidgetSlotRule[];
  /** spec 缺字段时的兜底，spec 里有值时以 spec 为准 */
  defaults: Record<string, any>;
  /** 只在导出时现算、不存进节点数据的 spec 字段 */
  omitFields?: string[];
  /** 按 layoutType 追加的单张图，与 images 合并 */
  layoutImages?: Record<number, ExtraLargeWidgetImageRule[]>;
  /** 按 layoutType 追加的兜底，覆盖 defaults，spec 里有值时仍以 spec 为准 */
  layoutDefaults?: Record<number, Record<string, any>>;
  /** 导出时从节点原样写进 spec 的字段，节点上没有则取 defaults / layoutDefaults */
  specFields?: string[];
  /** 按 layoutType 追加的 spec 字段，与 specFields 合并 */
  layoutSpecFields?: Record<number, string[]>;
  /**
   * 按 layoutType 配置轮播 preview：列出参与轮播的图片字段，有图的每张截一帧导出 preview.gif；
   * 帧序由组件按 useWidgetCaptureFrameIndex 决定。不配则按背景图导出 preview。
   */
  layoutPreviewFrameFields?: Record<number, string[]>;
};

const BATTERY_XL_BG_FIELDS = [20, 40, 60, 80, 100].map(
  (percent) => `elw_extra_bg_battery_${percent}`,
);

/** key 是外层组件 type；没有规则的 type 导入时不解析 XL，也不导出 XL */
export const EXTRA_LARGE_WIDGET_RULES: Record<number, ExtraLargeWidgetRule> = {
  14: {
    dir: 'extra_large_widget',
    specFile: 'extra_large_widget_spec.json',
    canvasSize: EXTRA_LARGE_WIDGET_SIZE,
    images: [
      {
        // 静态包是 jpg（652×1050），gif 包是 gif（326×525）
        field: 'elwExtraBgIcon',
        filename: 'elw_extra_bg_icon',
        exts: ['jpg', 'png', 'gif'],
        gifExts: ['gif', 'jpg', 'png'],
        isBackground: true,
        required: true,
      },
    ],
    slots: [
      {
        linksField: 'appLinks',
        sourceField: 'appLinksSource',
        filename: (index) => `exl_linklarge_${index + 1}`,
        exts: ['png', 'jpg', 'jpeg'],
      },
    ],
    defaults: {
      version: 0,
      type: 1,
      supportsTransparency: true,
    },
    omitFields: ['frames'],
    specFields: ['supportsTransparency'],
  },
  5: {
    dir: 'extra_large_widget',
    specFile: 'extra_large_widget_spec.json',
    canvasSize: EXTRA_LARGE_WIDGET_SIZE,
    images: [],
    layoutImages: {
      0: [
        ...BATTERY_XL_BG_FIELDS.map((field) => ({
          field,
          filename: field,
          exts: ['jpg', 'png'],
          required: true,
          exportStretch: true,
        })),
        ...['bg', 'hour_clock', 'minute_clock', 'dot_clock'].map((name) => ({
          field: `elw_battery_clock_${name}`,
          filename: `elw_battery_clock_${name}`,
          exts: ['png', 'jpg'],
          required: true,
        })),
      ],
      1: [
        {
          field: 'elwExtraBgIcon',
          filename: 'elw_extra_bg_icon',
          exts: ['jpg', 'png', 'gif'],
          gifExts: ['gif', 'jpg', 'png'],
          isBackground: true,
          required: true,
        },
      ],
    },
    slots: [],
    defaults: {
      version: 0,
      type: 2,
    },
    layoutDefaults: {
      0: { batteryPlayOrder: 'asc' },
    },
    layoutSpecFields: {
      0: ['batteryPlayOrder', 'battery'],
      1: ['date', 'time', 'battery'],
    },
    layoutPreviewFrameFields: {
      0: BATTERY_XL_BG_FIELDS,
    },
  },
};

export const getExtraLargeWidgetRule = (type: number): ExtraLargeWidgetRule | undefined =>
  EXTRA_LARGE_WIDGET_RULES[type];



export const FIGURE_SHELF_XL_RULES: Record<string, any> = {
    specFile: 'extra_large_widget_spec.json',
    images: [{
      field: 'elw_extra_bg_icon',
      filename: 'elw_extra_bg_icon',
      ext: 'png',
      isBackground: true,
      required: true,
      size: {
        0: {width: 978, height: 1575},
        1: {width: 978, height: 1575},
        2: {width: 978, height: 1575},
        3: {width: 978, height: 1575},
        4: {width: 978, height: 1575},
        5: {width: 978, height: 1575},
        6: {width: 978, height: 1575},
      }
    }, {
      field: 'elw_figure_shelf_icon',
      filename: 'elw_figure_shelf_icon',
      ext: 'png',
      required: true,
      size: {
        0: {width: 978, height: 1575},
        1: {width: 978, height: 1577},
        2: {width: 978, height: 1575},
        3: {width: 978, height: 1575},
        4: {width: 978, height: 1575},
        5: {width: 978, height: 1575},
        6: {width: 978, height: 1575},
      }
    }, {
      field: 'elw_figure_shelf_mask',
      filename: 'elw_figure_shelf_mask',
      ext: 'png',
      required: true,
      size: {
        0: {width: 978, height: 1575},
        1: {width: 978, height: 1575},
        2: {width: 978, height: 1575},
        3: {width: 978, height: 1575},
        4: {width: 978, height: 1575},
        5: {width: 978, height: 1575},
        6: {width: 978, height: 1575},
      }
    }],
    slots: {
      0: Array.from({ length: 12 }, (_, index) => ({width: 309, height: 309})),
      1: [...Array.from({ length: 5 }, (_, index) => ({width: 258, height: 256})), {width: 546, height: 550}],
      2: [
        {width: 225, height: 309},
        {width: 178, height: 241},
        {width: 212, height: 290},
        {width: 238, height: 300},
        {width: 238, height: 300},
        {width: 300, height: 300},
      ],
      3: [
        {width: 172, height: 172},
        {width: 170, height: 170},
        {width: 170, height: 170},
        {width: 158, height: 158},
        {width: 158, height: 158},
        {width: 158, height: 158},
      ],
      4: Array.from({ length: 9 }, (_, index) => ({width: 230, height: 230})),
      5: [
        {width: 210, height: 311},
        {width: 210, height: 311},
        {width: 158, height: 158},
        {width: 247, height: 381},
        {width: 158, height: 173},
      ],
      6: [...Array.from({ length: 31 }, (_, index) => ({width: 91, height: 112})), { width: 363, height: 348 }],
    },
    preview: {
      0: { width: 516, height: 831 },
      1: { width: 516, height: 831 },
      2: { width: 516, height: 831 },
      3: { width: 516, height: 831 },
      4: { width: 516, height: 831 },
      5: { width: 516, height: 831 },
      6: { width: 516, height: 831 },
    },
    defaults: {
      version: 0,
      type: 0,
    },
};

import React from 'react';
import { InboxOutlined } from '@ant-design/icons';
import {
  useEditorAddIconPack,
  useEditorAddLockpack,
  useEditorAddLockWidget,
  useEditorAddChargingAnimation,
  useEditorAddControlCenter,
  useEditorAddStatusBar,
  useEditorAddSticker,
  useEditorAddTheme,
  useEditorAddWatchFace,
  useEditorAddWidget,
  useEditorAddWallpaper,
  useEditorGlobalLoadingSetter,
  useEditorProjectId,
} from '../context';
import { getLockDefaultSizeData, getLockWidgetType } from '../lockwidget/util';
import { getWidgetType } from '../widget/util';
import { FIGURE_SHELF_XL_RULES, getExtraLargeWidgetFrames, getExtraLargeWidgetRule } from '../widget/extra-large-config';
import { xyFlowTypeNodeType } from '../xyFlowTypeNodeType';
import {
  getLockExportRule,
  listLockImportSources,
} from '../lockwidget/export-rules';
import { Button, message, Segmented, Select, Upload, Typography } from 'antd';
import { createStyles } from 'antd-style';
import { CONFIG_SIZE_MAP, DEFAULT_CROP_PROPS, DEFAULT_RADIUS, SIZE_LABEL_MAP, SOURCENAME_TYPE_WIDGET_MAP, TYPE_WIDGET_MAP, getAppLinkImageExt } from '../widget/base-config';
import JSZip from 'jszip';
import { uploadProjectFile, uploadProjectImage, uploadProjectLottie } from '../service';
import { packDotLottie } from '../util/lottieBundle';
import {
  DEFAULT_LOCKPACK_CONFIG,
  DEFAULT_THEME_CONFIG,
  IconPackDefaultConfig,
  ChargingAnimationDefaultConfig,
  StatusBarDefaultConfig,
  StickerDefaultConfig,
  WallpaperDefaultConfig,
  WatchFaceDefaultConfig,
} from '@/editor-core/defaultConfig';
import {
  resolveWatchFaceExportVariant,
  type WatchFaceExportVariant,
} from '../watchface/export-rules';
import { LOCKPACK_SURFACE_KEYS } from '../lockpack/util';
import {
  CONTROL_CENTER_FILES,
  CONTROL_CENTER_SPEC_FILE,
} from '../control_center/asset-rules';
import { uploadControlCenterFiles } from './AddMoreElementmodal/AddControlCenterModal';
import { uploadStatusBarFiles } from './AddMoreElementmodal/AddStatusBarModal';
import { MIME_BY_EXT } from './AddMoreElementmodal/util';
import { STATUS_BAR_SPEC_FILE } from '../hooks/useStatusBarExportBundle';

const useStyles = createStyles(({ token, css }) => ({
  panel: css`
    position: absolute;
    // right: 18%;
    bottom: 52px;
    transform: translateX(50%);
    width: 100%;
    border-radius: 12px;
    border: 1px solid var(--editor-panel-border, transparent);
    box-shadow: ${token.boxShadowSecondary};
    background: ${token.colorBgElevated}f2;
    backdrop-filter: blur(14px);
    z-index: 31;
    transition: transform 260ms ease, opacity 220ms ease;
    padding: 8px;
    color: ${token.colorTextSecondary};
    display: flex;
    flex-direction: column;
    gap: 12px;
  `,
  title: css`
    margin: 0;
    color: ${token.colorText};
  `,
  panelClosed: css`
    transform: translateX(50%) translateY(30px);
    opacity: 0;
    pointer-events: none;
  `,
  themeMeta: css`
    font-size: 12px;
    line-height: 1.5;
    color: ${token.colorTextSecondary};
  `,
  widgetRow: css`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 8px;
    border-radius: 8px;
    background: ${token.colorFillQuaternary};
  `,
  widgetRowTitle: css`
    font-size: 12px;
    color: ${token.colorText};
  `,
}));

type Props = {
  open: boolean;
  onClose: () => void;
};
type ImportSystem = 'ios' | 'android' | 'common';
type ImportKind =
 | 'widget'
 | 'widget_figure_shelf'
 | 'iconPack'
 | 'wallpaper'
 | 'photo_shuffles'
 | 'theme'
 | 'wallpaper_depth'
 | 'contact_poster'
 | 'dynamicisland_wallpaper'
 | 'chat_wallpaper'
 | 'live_wallpaper'
 | 'diy_live_wallpaper'
 | 'lockWidget'
 | 'lockPack'
 | 'sticker'
 | 'charging_animation'
 | 'control_center'
 | 'watchface'
 | 'status_bar';
/** null = 无后缀（单套）；number = 导出时的 _1/_2 … */
type ExportIndex = number | null;

type ThemePendingImport = {
  zip: JSZip;
  fileName: string;
  hasIconPack: boolean;
  wallpaperIndices: ExportIndex[];
  widgetIndices: ExportIndex[];
  widgetSystems: ImportSystem[];
};

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** 与导出 withExportIndex 对齐：有 index 时在扩展名前加 _N */
const applyIndexSuffix = (filename: string, index: ExportIndex): string => {
  if (index == null) return filename;
  const dot = filename.lastIndexOf('.');
  if (dot <= 0) return `${filename}_${index}`;
  return `${filename.slice(0, dot)}_${index}${filename.slice(dot)}`;
};

/** 按文件名找 zip 条目，兼容外面套了一层文件夹的包 */
const findZipEntry = (zip: JSZip, filename: string) =>
  zip.file(filename) ??
  zip.file(new RegExp(`(^|\\/)${escapeRegExp(filename)}$`, 'i'))?.[0] ??
  null;

const listZipBasenames = (zip: JSZip): string[] =>
  Object.keys(zip.files)
    .filter((path) => !zip.files[path]?.dir)
    .map((path) => path.split('/').pop() || '')
    .filter(Boolean);

/** 发现 widgets_spec.json / widgets_spec_1.json … */
const discoverWidgetIndices = (zip: JSZip): ExportIndex[] => {
  const indices = new Set<number>();
  let hasPlain = false;
  for (const name of listZipBasenames(zip)) {
    const match = /^widgets_spec(?:_(\d+))?\.json$/i.exec(name);
    if (!match) continue;
    if (match[1]) indices.add(Number(match[1]));
    else hasPlain = true;
  }
  if (indices.size > 0) return [...indices].sort((a, b) => a - b);
  if (hasPlain) return [null];
  return [];
};

/** 发现 wallpaper / wallpaper_ipad 的 _N 分组 */
const discoverWallpaperIndices = (zip: JSZip): ExportIndex[] => {
  const indices = new Set<number>();
  let hasPlain = false;
  for (const name of listZipBasenames(zip)) {
    const match =
      /^(wallpaper(?:_ipad)?)(?:_(\d+))?\.(?:jpg|jpeg|png)$/i.exec(name);
    if (!match) continue;
    if (match[2]) indices.add(Number(match[2]));
    else hasPlain = true;
  }
  const sorted = [...indices].sort((a, b) => a - b);
  // 无后缀的自成一套：与 _N 同时存在时不能被顶掉，否则这套会被静默丢弃
  return hasPlain ? [null, ...sorted] : sorted;
};

/** Wallpaper Depth 压缩包必须包含的图片（不含扩展名） */
const WALLPAPER_DEPTH_REQUIRED = ['wallpaper', 'wallpaper_depth_preview'];

/** 与后端 upload-file 的 MIME 白名单对齐 */
const LIVE_WALLPAPER_MIME_MAP: Record<string, string> = {
  mov: 'video/quicktime',
  mp4: 'video/mp4',
};

/**
 * sticker 导出包内的固定文件名，与导出规则一致：
 * widget/rule_ymal/resource-validation/resource_sticker_gif_ios.yml
 * widget/rule_ymal/resource-validation/resource_sticker_static_ios.yml
 */
const STICKER_GIF_FILES = { listView: 'list_view.webp', sticker: 'sticker.mov' };
const STICKER_STATIC_FILE = 'sticker.png';

/**
 * charging animation 导出包内的固定文件名，与校验规则一致：
 * widget/rule_ymal/resource-validation/resource_charging_animation.yaml
 */
const CHARGING_ANIMATION_FILES = {
  preview: 'preview.pag',
  wallpaper: 'charging_wallpaper.mp4',
  spec: 'charging_animation_spec.json',
} as const;

/**
 * watch face 导出包内的固定文件名，与校验规则一致：
 * widget/rule_ymal/resource-validation/watch_face_photo_layout_1_static.yaml
 * widget/rule_ymal/resource-validation/watch_face_photo_layout_1_gif.yaml
 * widget/rule_ymal/resource-validation/watch_face_photo_layout_2.yaml
 * widget/rule_ymal/resource-validation/watch_face_Portraits.yaml
 *
 * preview.jpg / preview.png 是导出时的 DOM 截图，画布不用它，导入时跳过；
 * 只有动态包的 preview.pag 是真资源，要落到 pagsource 上。
 */
const WATCH_FACE_FILES = {
  config: 'config.json',
  watchImage: 'watch.jpg',
  watchMov: 'watch.mov',
  previewPag: 'preview.pag',
  background: 'background.png',
  content: 'content.png',
  mask: 'mask.png',
} as const;

const WATCH_FACE_TEMPLATE_BY_VARIANT: Record<
  WatchFaceExportVariant,
  keyof typeof WatchFaceDefaultConfig
> = {
  photo_layout_1_static: 'Static Watch Face',
  photo_layout_1_dynamic: 'Dynamic Watch Face',
  photo_layout_2: 'Photo LoayoutType 2',
  portraits: 'Portraits Watch Face',
};

/**
 * config.json 的 type 区分不出静态和动态：导出时 Photos17_dynamic 也写成 Photos17
 * （与 gif yaml 一致），只能靠包里有没有 watch.mov / preview.pag 反推。
 */
const resolveWatchFaceImportVariant = (
  zip: JSZip,
  type: string,
): WatchFaceExportVariant | null => {
  const variant = resolveWatchFaceExportVariant(type);
  if (variant !== 'photo_layout_1_static') return variant;
  const isDynamic = [
    WATCH_FACE_FILES.watchMov,
    WATCH_FACE_FILES.previewPag,
  ].some((filename) => findZipEntry(zip, filename));
  return isDynamic ? 'photo_layout_1_dynamic' : 'photo_layout_1_static';
};

const hasIconPackAssets = (zip: JSZip): boolean =>
  listZipBasenames(zip).some((name) => /^icon_.+\.(?:jpg|jpeg|png)$/i.test(name));

/** iconpack 预览面图：导出为 icons_{key}.{ext}，外部包扩展名不固定，按顺序试 */
const ICONPACK_SURFACE_IMAGES: Array<{ key: string; exts: string[] }> = [
  { key: 'list_view', exts: ['png', 'jpg', 'jpeg'] },
  { key: 'preview_long', exts: ['jpg', 'jpeg', 'png'] },
  { key: 'preview_short', exts: ['jpg', 'jpeg', 'png'] },
];

/** theme 预览面图：zip 内直接以 config key 命名，无 icons_ 前缀 */
const THEME_SURFACE_KEYS = [
  'preview_long',
  'preview_short',
  'list_view',
  'preview_long_ipad',
  'list_view_ipad',
];
// 导出按上传内容定扩展名，这里要覆盖同一组格式
const THEME_SURFACE_EXTS = ['jpg', 'jpeg', 'png', 'gif', 'webp'];

const resolveAmazonApp = (apps: any): Record<string, any> | null => {
  if (Array.isArray(apps)) {
    return (
      apps.find((app) => String(app?.name ?? app?.key ?? '').toLowerCase() === 'amazon') ?? null
    );
  }
  if (!apps || typeof apps !== 'object') return null;
  if (apps.amazon && typeof apps.amazon === 'object') {
    return { key: 'amazon', name: 'amazon', ...apps.amazon };
  }
  const entry = Object.entries(apps).find(
    ([key, value]) =>
      String(key).toLowerCase() === 'amazon' ||
      String((value as any)?.name ?? '').toLowerCase() === 'amazon',
  );
  if (!entry) return null;
  const [key, value] = entry;
  if (value && typeof value === 'object') {
    return { key, name: String((value as any).name ?? key), ...(value as any) };
  }
  return { key, name: key, source: String(value ?? '') };
};

/** 与 AddThemeModal 一致：用已导入节点 config 拼 showElements */
const buildThemeShowElements = (params: {
  iconPackId: string;
  iconPackConfig: Record<string, any>;
  wallpaperItems: Array<{ id: string; config: Record<string, any> }>;
  widgetItems: Array<{ id: string; system: ImportSystem; config: Record<string, any> }>;
}) => {
  const showElements: Array<Record<string, any>> = [];
  const firstWallpaper = params.wallpaperItems[0];
  const wallpaperData = firstWallpaper?.config?.wallpaper;
  if (firstWallpaper && wallpaperData) {
    showElements.push({
      key: `${firstWallpaper.id}_wallpaper`,
      category: 'wallpaper',
      data: { ...wallpaperData },
    });
  }

  params.widgetItems.forEach((item) => {
    const selectionKey = `${item.id},${item.system}`;
    const platformConfig = item.config?.[item.system];
    if (!platformConfig) return;
    const sizeItem = (platformConfig.sizes || []).find(
      (entry: any) => Number(entry?.size) === 1,
    );
    if (!sizeItem) return;
    showElements.push({
      key: `${selectionKey}_size_1`,
      category: 'widget',
      data: {
        ...platformConfig,
        sizes: [{ ...sizeItem }],
      },
    });
  });

  const amazon = resolveAmazonApp(params.iconPackConfig?.apps);
  if (amazon) {
    showElements.push({
      key: `${params.iconPackId}_Amazon`,
      category: 'iconpack',
      data: { ...amazon },
    });
  }
  return showElements;
};

/** 与 AddLockPackModal 一致：单张壁纸 + 每套锁屏组件存整套 config */
const buildLockpackShowElements = (params: {
  wallpaperItem: { id: string; config: Record<string, any> } | null;
  lockWidgetItems: Array<{ id: string; config: Record<string, any> }>;
}) => {
  const showElements: Array<Record<string, any>> = [];
  const wallpaperData = params.wallpaperItem?.config?.wallpaper;
  if (params.wallpaperItem && wallpaperData) {
    showElements.push({
      key: `${params.wallpaperItem.id}_wallpaper`,
      category: 'wallpaper',
      data: { ...wallpaperData },
    });
  }

  params.lockWidgetItems.forEach((item) => {
    const sizes = Array.isArray(item.config?.sizes) ? item.config.sizes : [];
    if (!sizes.length) return;
    showElements.push({
      key: `${item.id}_lockwidget`,
      category: 'lockwidget',
      data: {
        ...item.config,
        sizes: sizes.map((size: any) => ({ ...size })),
      },
    });
  });
  return showElements;
};

/**
 * 节点 type 必须在 xyFlowTypeNodeType 里注册过，否则 React Flow 找不到组件，
 * 画布上就是一个没有内容、没有样式的空白框 —— 表现为「导入成功但什么都没有」。
 *
 * 各品类的包都叫 widgets_spec.json，选错品类时 type 查不到对应的名字
 * （如把锁屏包按 widget 导入，TYPE_WIDGET_MAP[1005] 是 undefined，
 * 算出来的 type 是字符串 "undefined_0"），正好落在这个判断上。
 */
const isRenderableNodeType = (nodeType: string) =>
  Boolean(nodeType && xyFlowTypeNodeType[nodeType]);

const getBlobImageSize = (blob: Blob) =>
  new Promise<{ width: number; height: number }>((resolve, reject) => {
    const objectUrl = URL.createObjectURL(blob);
    const image = new Image();
    image.onload = () => {
      const width = image.naturalWidth || image.width;
      const height = image.naturalHeight || image.height;
      URL.revokeObjectURL(objectUrl);
      if (!width || !height) {
        reject(new Error('图片宽高无效'));
        return;
      }
      resolve({ width, height });
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('图片解析失败'));
    };
    image.src = objectUrl;
  });

const ImportModal: React.FC<Props> = ({ open, onClose }) => {
  const { styles } = useStyles();
  const addWidget = useEditorAddWidget();
  const addLockWidget = useEditorAddLockWidget();
  const addIconPack = useEditorAddIconPack();
  const addWallpaper = useEditorAddWallpaper();
  const addSticker = useEditorAddSticker();
  const addChargingAnimation = useEditorAddChargingAnimation();
  const addControlCenter = useEditorAddControlCenter();
  const addStatusBar = useEditorAddStatusBar();
  const addWatchFace = useEditorAddWatchFace();
  const addTheme = useEditorAddTheme();
  const addLockpack = useEditorAddLockpack();
  const setGlobalLoading = useEditorGlobalLoadingSetter();
  const projectId = useEditorProjectId();
  const [importKind, setImportKind] = React.useState<ImportKind>('widget');
  const [importSystem, setImportSystem] = React.useState<ImportSystem>('common');
  const [themePending, setThemePending] = React.useState<ThemePendingImport | null>(
    null,
  );
  const [themeImporting, setThemeImporting] = React.useState(false);

  const withImportLoading = async <T,>(task: () => Promise<T>): Promise<T> => {
    setGlobalLoading(true);
    try {
      return await task();
    } finally {
      setGlobalLoading(false);
    }
  };

  const clearThemePending = React.useCallback(() => {
    setThemePending(null);
    setThemeImporting(false);
  }, []);

  React.useEffect(() => {
    if (!open) clearThemePending();
  }, [open, clearThemePending]);

  const handleImportKindChange = (value: ImportKind) => {
    setImportKind(value);
    if (value === 'live_wallpaper') {
      setImportSystem('ios');
    }
    clearThemePending();
  };

  const uploadMediaFromZip = async (
    filename: string,
    zip: JSZip,
    exportIndex: ExportIndex = null,
  ) => {
    if (!projectId) {
      throw new Error('项目未初始化，无法上传资源');
    }
    const resolvedFilename = applyIndexSuffix(filename, exportIndex);
    const mediaFile =
      zip.file(resolvedFilename) ??
      zip.file(new RegExp(`(^|\\/)${escapeRegExp(resolvedFilename)}$`, 'i'))?.[0];
    if (!mediaFile) return null;
    const mediaBlob = await mediaFile.async('blob');
    const fileExt = resolvedFilename.split('.').pop()?.toLowerCase();
    const mimeType = fileExt ? `image/${fileExt}` : 'application/octet-stream';
    const uploadFile = new File([mediaBlob], resolvedFilename, { type: mimeType });
    const { url } = await uploadProjectImage(projectId, uploadFile);
    return { url, mediaBlob };
  };

  /** 视频单独走 upload-file，upload-image 的白名单不接受 mov/mp4 */
  const uploadVideoFromZip = async (filename: string, zip: JSZip) => {
    if (!projectId) {
      throw new Error('项目未初始化，无法上传资源');
    }
    const videoFile =
      zip.file(filename) ??
      zip.file(new RegExp(`(^|\\/)${escapeRegExp(filename)}$`, 'i'))?.[0];
    if (!videoFile) return null;
    const videoBlob = await videoFile.async('blob');
    const fileExt = filename.split('.').pop()?.toLowerCase() || '';
    const mimeType =
      LIVE_WALLPAPER_MIME_MAP[fileExt] || 'application/octet-stream';
    const uploadFile = new File([videoBlob], filename, { type: mimeType });
    const { url } = await uploadProjectFile(projectId, uploadFile);
    return { url };
  };

  /**
   * 按 EXTRA_LARGE_WIDGET_RULES 解析 zip 里的 XL 子目录，返回挂到平台配置 extraLargeWidget 上的数据；
   * 该 type 没有 XL 规则、包里没有 XL 或 spec 不合法时返回 null。
   * XL 不参与多组件的序号后缀；zip 外层多包一层文件夹时靠 uploadMediaFromZip 的正则兜底。
   */
  const importExtraLargeWidgetFromZip = async (
    zip: JSZip,
    options: {
      widgetType: number;
      fallbackLayoutType?: number;
      silent?: boolean;
    },
  ): Promise<Record<string, any> | null> => {
    const { widgetType, fallbackLayoutType = 0 } = options;
    const rule = getExtraLargeWidgetRule(widgetType);
    if (!rule) return null;
    const silent = Boolean(options.silent);

    const specPath = `${rule.dir}/${rule.specFile}`;
    const specFile =
      zip.file(specPath) ??
      zip.file(new RegExp(`(^|\\/)${escapeRegExp(specPath)}$`, 'i'))?.[0];
    if (!specFile) return null;

    let xlSpec: Record<string, any> | null = null;
    try {
      xlSpec = JSON.parse(await specFile.async('string'));
    } catch (error) {
      console.warn(`[ImportModal] ${rule.specFile} 解析失败:`, error);
      if (!silent) message.warning(`${rule.specFile} 不是合法的 JSON，已跳过 XL`);
      return null;
    }
    if (!xlSpec || typeof xlSpec !== 'object') return null;

    const omitFields = new Set(rule.omitFields ?? []);
    const xlData = Object.fromEntries(
      Object.entries(xlSpec).filter(([key]) => !omitFields.has(key)),
    );
    const layoutType = Number(xlData.layoutType ?? fallbackLayoutType);
    const isGif = Boolean(xlData.isGif);

    const uploadFirstFound = async (filename: string, exts: string[]) => {
      for (const ext of exts) {
        const upload = await uploadMediaFromZip(`${rule.dir}/${filename}.${ext}`, zip);
        if (upload) return upload;
      }
      return null;
    };

    const result: Record<string, any> = {
      ...rule.defaults,
      ...(rule.layoutDefaults?.[layoutType] ?? {}),
      ...xlData,
      layoutType,
      isGif,
      radius: typeof xlData.radius === 'number' ? xlData.radius : DEFAULT_RADIUS,
      crop_props: { ...DEFAULT_CROP_PROPS },
    };

    const images = [...rule.images, ...(rule.layoutImages?.[layoutType] ?? [])];
    for (const image of images) {
      const exts = isGif && image.gifExts ? image.gifExts : image.exts;
      const upload = await uploadFirstFound(image.filename, exts);
      result[image.field] = { source: upload ? upload.url : '' };
      if (!upload) {
        if (image.required && !silent) {
          message.warning(`压缩包缺少 ${rule.dir}/${image.filename}.${exts[0]}`);
        }
        continue;
      }
      if (image.isBackground) {
        const mediaSize = await getBlobImageSize(upload.mediaBlob);
        result.crop_props = {
          ...DEFAULT_CROP_PROPS,
          scaleX: mediaSize.width ? rule.canvasSize.width / mediaSize.width : 1,
          scaleY: mediaSize.height ? rule.canvasSize.height / mediaSize.height : 1,
        };
      }
    }

    for (const slot of rule.slots) {
      const links = Array.isArray(xlData[slot.linksField])
        ? xlData[slot.linksField]
        : Array.from(
            { length: getExtraLargeWidgetFrames(widgetType, layoutType).length },
            () => '',
          );
      result[slot.linksField] = links;
      result[slot.sourceField] = await Promise.all(
        links.map(async (_link: any, index: number) => {
          const filename = slot.filename(index);
          const upload = await uploadFirstFound(filename, slot.exts);
          if (!upload && !silent) {
            message.warning(`压缩包缺少 ${rule.dir}/${filename}.${slot.exts[0]}`);
          }
          return {
            source: upload ? upload.url : '',
            crop_props: { ...DEFAULT_CROP_PROPS },
          };
        }),
      );
    }

    return result;
  };

  const importWidgetFigureShelfFromZip = async (zip: JSZip): Promise<any | null> => {
    const specFilename = 'extra_large_widget_spec.json';
    const specFile =
      zip.file(specFilename) ??
      zip.file(new RegExp(`(^|\\/)${escapeRegExp(specFilename)}$`, 'i'))?.[0];
    if (!specFile) {
      message.error(`压缩包内未找到 ${specFilename}`);
      return null;
    }
    const specText = await specFile.async('string');
    const spec = JSON.parse(specText);
    if (!spec || typeof spec !== 'object') return null;
    const layoutType = Number(spec.layoutType ?? 0);
    const slots = FIGURE_SHELF_XL_RULES.slots?.[layoutType];
    if (!Number.isFinite(layoutType) || !Array.isArray(slots)) {
      message.error(`不支持的手办架 layoutType=${spec.layoutType}`);
      return null;
    }

    // 文件名从 1 开始，和槽位下标对齐；缺的槽留空，面板上仍能再传
    const elwFigureIconSource = await Promise.all(
      slots.map(async (_slot: { width: number; height: number }, index: number) => {
        const filename = `elw_figure_icon_${index + 1}.png`;
        const upload = await uploadMediaFromZip(filename, zip);
        if (!upload) message.warning(`压缩包缺少 ${filename}`);
        return { source: upload ? upload.url : '' };
      }),
    );
    const angles = Array.from({ length: slots.length }, (_, index) => {
      const value = Number(Array.isArray(spec.angles) ? spec.angles[index] : 0);
      return Number.isFinite(value) ? value : 0;
    });
    const extraLargeWidget: Record<string, any> = {
      version: spec.version ?? FIGURE_SHELF_XL_RULES.defaults?.version ?? 0,
      type: spec.type ?? FIGURE_SHELF_XL_RULES.defaults?.type ?? 0,
      layoutType,
      angles,
      elwFigureIconSource,
    };
    for (const image of FIGURE_SHELF_XL_RULES.images ?? []) {
      const filename = `${image.filename}.${image.ext || 'png'}`;
      const upload = await uploadMediaFromZip(filename, zip);
      extraLargeWidget[image.field] = { source: upload ? upload.url : '' };
      if (!upload && image.required) message.warning(`压缩包缺少 ${filename}`);
    }

    const importConfig: Record<string, any> = {};
    importConfig[importSystem] = { extraLargeWidget };
    const rootId = addWidget(importConfig);
    if (!rootId) return null;
    return { rootId, config: importConfig, system: importSystem };
  };

  /** 从已加载 zip 解析一套 widget；成功返回节点 id + config */
  const importWidgetFromZip = async (
    zip: JSZip,
    options?: {
      exportIndex?: ExportIndex;
      system?: ImportSystem;
      silent?: boolean;
    },
  ): Promise<{ rootId: string; config: Record<string, any>; system: ImportSystem } | null> => {
    const exportIndex = options?.exportIndex ?? null;
    const system = options?.system ?? importSystem;
    const silent = Boolean(options?.silent);

    const specFilename = applyIndexSuffix('widgets_spec.json', exportIndex);
    const specFile =
      zip.file(specFilename) ??
      zip.file(new RegExp(`(^|\\/)${escapeRegExp(specFilename)}$`, 'i'))?.[0];
    if (!specFile) {
      if (!silent) message.error(`压缩包内未找到 ${specFilename}`);
      return null;
    }

    const specText = await specFile.async('string');
    const spec = JSON.parse(specText);
    // type 12 + layoutType 2 的包里字段名是 isGIF，归一成编辑器内部使用的 isGif
    if (spec && typeof spec === 'object' && 'isGIF' in spec && !('isGif' in spec)) {
      spec.isGif = spec.isGIF;
      delete spec.isGIF;
    }
    const { sizes, isGif, type } = spec;
    if (!Array.isArray(sizes)) {
      if (!silent) message.error(`${specFilename} 缺少 sizes 数组`);
      return null;
    }
    if (spec.isLockScreen) {
      if (!silent) {
        message.error(`${specFilename} 是锁屏组件的包，请改用 LockWidget 导入`);
      }
      return null;
    }
    const unsupportedSize = sizes.find(
      (item: any) =>
        !isRenderableNodeType(
          getWidgetType(Number(type), Number(item?.layoutType) || 0),
        ),
    );
    if (unsupportedSize) {
      if (!silent) {
        message.error(
          `不支持的组件：type=${type}，layoutType=${unsupportedSize.layoutType ?? 0}`,
        );
      }
      return null;
    }

    if (type === 12) {
      const weatherImageEntries = [
        { key: 'cloud', field: 'imageCloud' },
        { key: 'rain', field: 'imageRain' },
        { key: 'snow', field: 'imageSnow' },
        { key: 'sun', field: 'imageSun' },
        { key: 'thunder', field: 'imageThunder' },
        { key: 'wind', field: 'imageWind' },
      ];
      for (let index = 0; index < weatherImageEntries.length; index += 1) {
        const { key, field } = weatherImageEntries[index];
        const filenameBase = `image_${key}`;
        const candidateFilenames = [
          `${filenameBase}.png`,
          `${filenameBase}.jpg`,
          `${filenameBase}.jpeg`,
        ];
        let uploadResult: Awaited<ReturnType<typeof uploadMediaFromZip>> = null;
        for (const filename of candidateFilenames) {
          uploadResult = await uploadMediaFromZip(filename, zip, exportIndex);
          if (uploadResult) break;
        }
        if (!uploadResult) {
          if (!silent) message.warning(`压缩包缺少 ${applyIndexSuffix(`${filenameBase}.png`, exportIndex)}`);
          spec[field] = {
            source: '',
            crop_props: {
              ...DEFAULT_CROP_PROPS,
            },
          };
          continue;
        }
        spec[field] = {
          source: uploadResult.url,
          crop_props: {
            ...DEFAULT_CROP_PROPS,
          },
        };
      }
    }
    // Clock layout 1 与 type 18 共用同一套指针字段，但没有大小刻度盘
    const isPointerClock = type === 3 && Number(sizes?.[0]?.layoutType) === 1;
    if (type === 18 || isPointerClock) {
      const clockImageEntries = [
        { key: 'minute_clock', field: 'minuteClock' },
        { key: 'hour_clock', field: 'hourClock' },
        { key: 'dot_clock', field: 'dotClock' },
        ...(isPointerClock
          ? []
          : [
              { key: 'dial_large_clock', field: 'dialLargeClock' },
              { key: 'dial_small_clock', field: 'dialSmallClock' },
            ]),
      ];
      for (let index = 0; index < clockImageEntries.length; index += 1) {
        const { key, field } = clockImageEntries[index];
        const filenameBase = `widgets_${key}`;
        const candidateFilenames = [
          `${filenameBase}.png`,
          `${filenameBase}.jpg`,
          `${filenameBase}.jpeg`,
        ];
        let uploadResult: Awaited<ReturnType<typeof uploadMediaFromZip>> = null;
        for (const filename of candidateFilenames) {
          uploadResult = await uploadMediaFromZip(filename, zip, exportIndex);
          if (uploadResult) break;
        }
        if (!uploadResult) {
          // 指针图缺失对 layout 1 是正常情况（组件会回退到内置素材），补空字段让右侧面板仍能上传
          if (isPointerClock) {
            spec[field] = {
              source: '',
              crop_props: {
                ...DEFAULT_CROP_PROPS,
              },
            };
            continue;
          }
          if (!silent) message.warning(`压缩包缺少 ${applyIndexSuffix(`${filenameBase}.png`, exportIndex)}`);
          continue;
        }
        spec[field] = {
          source: uploadResult.url,
          crop_props: {
            ...DEFAULT_CROP_PROPS,
          },
        };
      }
    }
    if (type === 17) {
      // music 挂在 platform 级，导出的 spec.json 里被整个剔除，且封面图不进包，
      // 这里补一份默认值：source 留空让组件回退到内置封面，右侧面板也能再上传
      spec.music = {
        source: '',
        singer: spec.music?.singer ?? 'Michael Jackson',
        songName: spec.music?.songName ?? 'Billie Jean',
        crop_props: {
          ...DEFAULT_CROP_PROPS,
          ...(spec.music?.crop_props ?? {}),
        },
      };

      // player 图挂在各尺寸配置下（只有 medium/large 有），现在导出统一是
      // widgets_{size}_music_player.png，旧包用的 widgets_{size}_player.png 继续兜底
      for (let index = 0; index < sizes.length; index += 1) {
        const item = sizes[index] as Record<string, any>;
        const sizeLabel = SIZE_LABEL_MAP[Number(item?.size)];
        if (!sizeLabel) continue;
        const hasPlayerSource = Object.hasOwn(item?.player ?? {}, 'source');
        const candidateFilenames = [
          `widgets_${sizeLabel}_music_player.png`,
          `widgets_${sizeLabel}_player.png`,
        ];
        let uploadResult: Awaited<ReturnType<typeof uploadMediaFromZip>> = null;
        for (const filename of candidateFilenames) {
          uploadResult = await uploadMediaFromZip(filename, zip, exportIndex);
          if (uploadResult) break;
        }
        if (!uploadResult) {
          // small 本来就没有 player 图，只有声明了 source 的尺寸缺图才值得提示
          if (hasPlayerSource && !silent) {
            message.warning(
              `压缩包缺少 ${applyIndexSuffix(`widgets_${sizeLabel}_music_player.png`, exportIndex)}`,
            );
          }
          continue;
        }
        item.player = {
          ...(item.player ?? {}),
          source: uploadResult.url,
          crop_props: {
            ...DEFAULT_CROP_PROPS,
            ...(item.player?.crop_props ?? {}),
          },
        };
      }
    }

    const extraLargeWidget = await importExtraLargeWidgetFromZip(zip, {
            widgetType: Number(type),
            fallbackLayoutType: Number(sizes?.[0]?.layoutType ?? 0),
            silent,
          })

    for (let i = 0; i < sizes.length; i += 1) {
      const item = sizes[i] as Record<string, any>;
      const sizeNumber = Number(item?.size);
      const sizeLabel = SIZE_LABEL_MAP[sizeNumber];
      if (!sizeLabel) continue;

      const filenameBase = `widgets_${sizeLabel}_${SOURCENAME_TYPE_WIDGET_MAP[type] || TYPE_WIDGET_MAP[type]}`;
      // 底图导出是 jpg，但外部给的包也可能是 png，按顺序试
      const candidateExts = isGif ? ['gif'] : ['jpg', 'png'];
      let uploadResult: Awaited<ReturnType<typeof uploadMediaFromZip>> = null;
      for (const candidateExt of candidateExts) {
        uploadResult = await uploadMediaFromZip(
          `${filenameBase}.${candidateExt}`,
          zip,
          exportIndex,
        );
        if (uploadResult) break;
      }
      if (uploadResult) {
        const mediaSize = await getBlobImageSize(uploadResult.mediaBlob);
        const targetSize =
          (CONFIG_SIZE_MAP as Record<number, { width?: number; height?: number }>)[
            sizeNumber
          ] ?? {};
        const targetWidth = Number(targetSize.width);
        const targetHeight = Number(targetSize.height);
        const scaleX =
          Number.isFinite(targetWidth) && targetWidth > 0
            ? targetWidth / mediaSize.width
            : 1;
        const scaleY =
          Number.isFinite(targetHeight) && targetHeight > 0
            ? targetHeight / mediaSize.height
            : 1;
        item.source = uploadResult.url;
        item.crop_props = {
          ...DEFAULT_CROP_PROPS,
          ...(item.crop_props ?? {}),
          scaleX,
          scaleY,
        };
      }
      if (typeof item.radius !== 'number') {
        item.radius = DEFAULT_RADIUS;
      }

      // 只有安卓 Battery Layout 2 支持充电图，其余组件不必查包也不必上传
      if (
        system === 'android' &&
        Number(type) === 5 &&
        Number(item.layoutType) === 2
      ) {
        // spec 里不含 charge_source，只能按文件名去 zip 里找；充电图与主图共用 crop_props
        let chargeUpload: Awaited<ReturnType<typeof uploadMediaFromZip>> = null;
        for (const candidateExt of ['jpg', 'png', 'gif']) {
          chargeUpload = await uploadMediaFromZip(
            `widgets_${sizeLabel}_charge.${candidateExt}`,
            zip,
            exportIndex,
          );
          if (chargeUpload) break;
        }
        // 缺图时补空字段，让右侧面板保留上传入口
        item.charge_source = chargeUpload ? chargeUpload.url : '';
      }

      if (item.firstImageAnimation) {
        const filename = `widgets_${sizeLabel}_animation_first.png`;
        const animUpload = await uploadMediaFromZip(filename, zip, exportIndex);
        if (!animUpload) {
          if (!silent) message.warning(`压缩包缺少 ${applyIndexSuffix(filename, exportIndex)}`);
          continue;
        }
        item.firstImageAnimation.source = animUpload.url;
        item.firstImageAnimation.crop_props = {
          ...DEFAULT_CROP_PROPS,
        };
      }
      if (item.secondImageAnimation) {
        const filename = `widgets_${sizeLabel}_animation_second.png`;
        const animUpload = await uploadMediaFromZip(filename, zip, exportIndex);
        if (!animUpload) {
          if (!silent) message.warning(`压缩包缺少 ${applyIndexSuffix(filename, exportIndex)}`);
          continue;
        }
        item.secondImageAnimation.source = animUpload.url;
        item.secondImageAnimation.crop_props = {
          ...DEFAULT_CROP_PROPS,
        };
      }
      if (item.thirdImageAnimation) {
        const filename = `widgets_${sizeLabel}_animation_third.png`;
        const animUpload = await uploadMediaFromZip(filename, zip, exportIndex);
        if (!animUpload) {
          if (!silent) message.warning(`压缩包缺少 ${applyIndexSuffix(filename, exportIndex)}`);
          continue;
        }
        item.thirdImageAnimation.source = animUpload.url;
        item.thirdImageAnimation.crop_props = {
          ...DEFAULT_CROP_PROPS,
        };
      }
      if (item.fourthImageAnimation) {
        const filename = `widgets_${sizeLabel}_animation_fourth.png`;
        const animUpload = await uploadMediaFromZip(filename, zip, exportIndex);
        if (!animUpload) {
          if (!silent) message.warning(`压缩包缺少 ${applyIndexSuffix(filename, exportIndex)}`);
          continue;
        }
        item.fourthImageAnimation.source = animUpload.url;
        item.fourthImageAnimation.crop_props = {
          ...DEFAULT_CROP_PROPS,
        };
      }
      if (item.appLinks && Array.isArray(item.appLinks) && item.layoutType < 5 && type === 14) {
        const existingAppLinksSource = Array.isArray(item.appLinksSource)
          ? item.appLinksSource
          : [];
        const appLinksSource = await Promise.all(
          item.appLinks.map(async (_links: any, index: number) => {
            const filenameBase = `link${sizeLabel}_${index + 1}`;
            const linkExt = getAppLinkImageExt(type, item.layoutType, sizeNumber);
            const candidateFilenames = [
              `${filenameBase}.${linkExt}`,
              `${filenameBase}.${linkExt === 'jpg' ? 'png' : 'jpg'}`,
              `${filenameBase}.jpeg`,
            ];
            let linkUpload: Awaited<ReturnType<typeof uploadMediaFromZip>> = null;
            for (const filename of candidateFilenames) {
              linkUpload = await uploadMediaFromZip(filename, zip, exportIndex);
              if (linkUpload) break;
            }
            if (!linkUpload) {
              if (!silent) {
                message.warning(
                  `压缩包缺少 ${applyIndexSuffix(`${filenameBase}.${linkExt}`, exportIndex)}`,
                );
              }
              return {
                ...(existingAppLinksSource[index] ?? {}),
                source: existingAppLinksSource[index]?.source ?? '',
              };
            }
            return {
              ...(existingAppLinksSource[index] ?? {}),
              source: linkUpload.url,
            };
          }),
        );
        item.appLinksSource = appLinksSource;
      }
      if (item.weekday) {
        item.weekday.show = true;
      }
      if (item.AmAndPm) {
        // Time 按包里的值走，缺 show 时视为开启；其余组件维持导入即开启
        if (type !== 1 || typeof item.AmAndPm.show !== 'boolean') {
          item.AmAndPm.show = true;
        }
      } else if (
        type === 1 &&
        Number(item.layoutType ?? 0) === 0 &&
        !item.day &&
        !item.date
      ) {
        // Time 的 Single Row 与 Double Row 同为 layoutType 0，只能靠有无 day/date 区分；
        // 只给 Single Row 补，保持导入前「显示 AM」的效果，并让右侧面板能开关
        item.AmAndPm = { show: true };
      } else if (type === 4) {
        // Digital 的老包/外部包可能整个缺 AmAndPm，补一份默认值（默认关闭），
        // 让右侧面板的 hasKey('AmAndPm') 能显示这块配置供手动开启
        item.AmAndPm = {
          show: false,
          font: 'AvenirNext-Medium',
          textSize: sizeNumber === 3 ? 14 : 10,
          textColor: '#000000',
        };
      }

      if (type === 5 && item.layoutType === 0) {
        item.batteryPlayOrder = item.batteryPlayOrder === 'desc' ? 'desc' : 'asc';
        const batterSource = [
          'battery_20',
          'battery_40',
          'battery_60',
          'battery_80',
          'battery_100',
        ];
        await Promise.all(
          batterSource.map(async (key: any) => {
            const filenameBase = `widgets_${sizeLabel}_${key}`;
            const candidateFilenames = [
              `${filenameBase}.png`,
              `${filenameBase}.jpg`,
              `${filenameBase}.jpeg`,
            ];
            let batteryUpload: Awaited<ReturnType<typeof uploadMediaFromZip>> = null;
            for (const filename of candidateFilenames) {
              batteryUpload = await uploadMediaFromZip(filename, zip, exportIndex);
              if (batteryUpload) break;
            }
            if (!batteryUpload && !silent) {
              message.warning(
                `压缩包缺少 ${applyIndexSuffix(`${filenameBase}.png`, exportIndex)}`,
              );
            }
            item[key] = {
              crop_props: {
                ...DEFAULT_CROP_PROPS,
              },
              source: batteryUpload ? batteryUpload.url : '',
            };
          }),
        );
      }
    }
    if (extraLargeWidget) {
      spec.extraLargeWidget = extraLargeWidget;
    }

    const importConfig: Record<string, any> = {};
    importConfig[system] = spec;
    const rootId = addWidget(importConfig);
    if (!rootId) return null;
    return { rootId, config: importConfig, system };
  };

  const readWidgetFigureShelfFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }

    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }
        const zip = await JSZip.loadAsync(file);
        const result = await importWidgetFigureShelfFromZip(zip);
        if (result) {
          onClose();
          message.success('导入成功');
        }
      } catch (error) {
        console.error('[ImportModal] 读取 extra_large_widget_spec.json 失败:', error);
        message.error('读取 extra_large_widget_spec.json 失败');
      }
      return false;
    });
  };
  const readWidgetsSpecFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }

    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }
        const zip = await JSZip.loadAsync(file);
        const result = await importWidgetFromZip(zip);
        if (result) {
          onClose();
          message.success('导入成功');
        }
      } catch (error) {
        console.error('[ImportModal] 读取 widgets_spec.json 失败:', error);
        message.error('读取 widgets_spec.json 失败');
      }
      return false;
    });
  };

  /**
   * 从已加载 zip 解析一套锁屏组件；成功返回节点 id + config。
   *
   * 与 widget 的两点不同：
   * - 锁屏只有 iOS 一个平台，spec 顶层就是 addLockWidget 要的 config，不用再按 ios / android 包一层；
   * - 素材的文件名不写死在这里。按 sizes[] 每一项算出节点 type，再从导出规则表反查
   *   该节点要哪些素材、对应包内哪个文件名，导入导出共用同一份契约（见 lockwidget/export-rules.ts）。
   */
  const importLockWidgetFromZip = async (
    zip: JSZip,
    options?: { exportIndex?: ExportIndex; silent?: boolean },
  ): Promise<{ rootId: string; config: Record<string, any> } | null> => {
    const exportIndex = options?.exportIndex ?? null;
    const silent = Boolean(options?.silent);

    const specFilename = applyIndexSuffix('widgets_spec.json', exportIndex);
    const specFile =
      zip.file(specFilename) ??
      zip.file(new RegExp(`(^|\\/)${escapeRegExp(specFilename)}$`, 'i'))?.[0];
    if (!specFile) {
      if (!silent) message.error(`压缩包内未找到 ${specFilename}`);
      return null;
    }

    const spec = JSON.parse(await specFile.async('string'));
    const { type, sizes } = spec ?? {};
    if (!Array.isArray(sizes) || !sizes.length) {
      if (!silent) message.error(`${specFilename} 缺少 sizes 数组`);
      return null;
    }
    // 普通 widget 的包也叫 widgets_spec.json，选错品类时给个明确提示而不是导入出一个空组件
    if (!spec.isLockScreen) {
      if (!silent) message.error(`${specFilename} 不是锁屏组件，请改用 Widget 导入`);
      return null;
    }
    const unsupportedSize = sizes.find(
      (item: any) => !isRenderableNodeType(getLockWidgetType(Number(type), item)),
    );
    if (unsupportedSize) {
      if (!silent) {
        message.error(
          `不支持的锁屏组件：type=${type}，size=${unsupportedSize.size}`,
        );
      }
      return null;
    }

    const nextSizes: Record<string, any>[] = [];
    for (const item of sizes) {
      const nodeType = getLockWidgetType(Number(type), item);
      /**
       * 默认配置为底、包里的 spec 覆盖在上面。
       *
       * 导出时 sanitizeLockSizeSpec 把 image_* 和 focusColor / backgroundColor 剔掉了
       * （客户端不读这些），只靠 spec 还原出来的组件在编辑器里既没有配色也没有上传入口，
       * 所以要拿默认配置把这些字段补回来，补出来的形状和左侧菜单新增的组件一致。
       *
       * 是浅合并：spec 里给了 title 就整个用 spec 的，不会去补 title.font 这种嵌套字段。
       * 我们自己导出的包里这些嵌套对象是完整的，够用。
       */
      const defaultSizeData = getLockDefaultSizeData(nodeType);
      if (!defaultSizeData && !silent) {
        message.warning(`${nodeType} 没有默认配置，配色与素材字段未补全`);
      }
      const nextItem: Record<string, any> = defaultSizeData
        ? { ...structuredClone(defaultSizeData), ...item }
        : { ...item };
      nextSizes.push(nextItem);

      if (!getLockExportRule(nodeType)) {
        if (!silent) message.warning(`${nodeType} 未登记导出规则，素材未还原`);
        continue;
      }
      // 没有 image_* 素材的类型（如 Quotation / Custom InLine）返回空数组，直接跳过
      for (const {
        sourceField,
        filenames,
        expectedWidth,
        expectedHeight,
      } of listLockImportSources(nodeType, nextItem)) {
        /**
         * 只还原默认配置里声明过的图片位。
         * 规则表里有些文件在编辑器里并没有对应的上传字段，比如 1009 Health 的
         * image_static_*：那是导出时从透明底预览复制出来的，还原回来也没人读。
         */
        if (!(sourceField in nextItem)) continue;
        let uploadResult: Awaited<ReturnType<typeof uploadMediaFromZip>> = null;
        for (const filename of filenames) {
          uploadResult = await uploadMediaFromZip(filename, zip, exportIndex);
          if (uploadResult) break;
        }
        if (!uploadResult) {
          if (!silent) {
            message.warning(
              `压缩包缺少 ${applyIndexSuffix(filenames[0], exportIndex)}`,
            );
          }
        } else if (!silent) {
          /**
           * 锁屏素材是原图透传、不裁剪不缩放（普通 widget 靠 crop_props 贴合，所以不校验），
           * 尺寸不对客户端会校验失败。只警告不拦：图还是能用，让用户进编辑器换掉比拒绝导入有用。
           */
          // 探测失败（文件损坏 / 根本不是图片）只跳过这条提示，不能中断整个导入
          const actual = await getBlobImageSize(uploadResult.mediaBlob).catch(
            () => null,
          );
          if (
            actual &&
            (actual.width !== expectedWidth || actual.height !== expectedHeight)
          ) {
            message.warning(
              `${filenames[0]} 尺寸应为 ${expectedWidth}×${expectedHeight}，实际 ${actual.width}×${actual.height}`,
            );
          }
        }
        // 缺图也要把字段占上：右侧属性面板按字段存在与否渲染上传入口
        nextItem[sourceField] = { source: uploadResult ? uploadResult.url : '' };
      }
    }
    spec.sizes = nextSizes;

    const rootId = addLockWidget(spec);
    if (!rootId) return null;
    return { rootId, config: spec };
  };

  const readLockWidgetFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }

    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }
        const zip = await JSZip.loadAsync(file);
        const result = await importLockWidgetFromZip(zip);
        if (result) {
          onClose();
          message.success('导入成功');
        }
      } catch (error) {
        console.error('[ImportModal] 读取锁屏 widgets_spec.json 失败:', error);
        message.error('读取 widgets_spec.json 失败');
      }
      return false;
    });
  };

  /**
   * 深拷贝 IconPackDefaultConfig，按 apps key 在 zip 里找 icon_{key}.jpg/png 上传填 url；
   * 找不到则 source 置空。预览面另取 icons_{key}.{ext} 填进对应 surface.source。
   */
  const importIconPackFromZip = async (
    zip: JSZip,
    options?: { silent?: boolean },
  ): Promise<{ rootId: string; config: Record<string, any>; uploadedCount: number } | null> => {
    const silent = Boolean(options?.silent);
    const config = structuredClone(IconPackDefaultConfig) as typeof IconPackDefaultConfig;
    const apps = config.apps as Record<string, { source?: string; [key: string]: any }>;
    let uploadedCount = 0;

    for (const key of Object.keys(apps)) {
      const app = apps[key];
      if (!app || typeof app !== 'object') continue;

      const candidates = [
        `icon_${key}.jpg`,
        `icon_${key}.jpeg`,
        `icon_${key}.png`,
      ];
      let uploadResult: Awaited<ReturnType<typeof uploadMediaFromZip>> = null;
      for (const filename of candidates) {
        uploadResult = await uploadMediaFromZip(filename, zip);
        if (uploadResult) break;
      }

      if (uploadResult) {
        app.source = uploadResult.url;
        uploadedCount += 1;
      } else {
        app.source = '';
      }
    }

    if (uploadedCount === 0) {
      if (!silent) message.error('压缩包内未找到 icon 资源');
      return null;
    }

    // 预览面不再按选中元素拼装，直接用包里的成品图
    const missingSurfaces: string[] = [];
    for (const { key, exts } of ICONPACK_SURFACE_IMAGES) {
      const surface = (config as Record<string, any>)[key];
      if (!surface || typeof surface !== 'object') continue;

      let surfaceUpload: Awaited<ReturnType<typeof uploadMediaFromZip>> = null;
      for (const ext of exts) {
        surfaceUpload = await uploadMediaFromZip(`icons_${key}.${ext}`, zip);
        if (surfaceUpload) break;
      }
      if (surfaceUpload) {
        surface.source = surfaceUpload.url;
      } else {
        missingSurfaces.push(`icons_${key}.${exts[0]}`);
      }
    }
    if (missingSurfaces.length && !silent) {
      message.warning(`压缩包缺少预览图：${missingSurfaces.join('、')}`);
    }

    const rootId = addIconPack(config);
    if (!rootId) return null;
    return { rootId, config, uploadedCount };
  };

  const readIconPackFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }

    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }

        const zip = await JSZip.loadAsync(file);
        const result = await importIconPackFromZip(zip);
        if (result) {
          onClose();
          message.success(`IconPack 导入成功（上传 ${result.uploadedCount} 个）`);
        }
      } catch (error) {
        console.error('[ImportModal] iconpack 导入失败:', error);
        message.error('iconpack 导入失败');
      }
      return false;
    });
  };

  /**
   * 优先读 wallpaper_spec.json；没有则用 defaultConfig。
   * 按各尺寸 name/key 在 zip 里找 {name}.{ext|jpg|png} 上传填 url。
   */
  const importWallpaperFromZip = async (
    zip: JSZip,
    options?: {
      exportIndex?: ExportIndex;
      silent?: boolean;
      defaultConfig?: Record<string, any>;
      emptyWarning?: string;
    },
  ): Promise<{ rootId: string; config: Record<string, any>; uploadedCount: number } | null> => {
    const exportIndex = options?.exportIndex ?? null;
    const silent = Boolean(options?.silent);
    const emptyWarning = options?.emptyWarning || '该套 wallpaper 未找到可用图片';

    const specFilename = applyIndexSuffix('wallpaper_spec.json', exportIndex);
    const specFile =
      zip.file(specFilename) ??
      zip.file(new RegExp(`(^|\\/)${escapeRegExp(specFilename)}$`, 'i'))?.[0] ??
      (exportIndex == null
        ? zip.file(/(^|\/)wallpaper_spec\.json$/i)?.[0]
        : undefined);

    let config: Record<string, any> = structuredClone(
      options?.defaultConfig ?? WallpaperDefaultConfig.Wallpaper,
    ) as Record<string, any>;

    if (specFile) {
      try {
        const specText = await specFile.async('string');
        const parsed = JSON.parse(specText);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          config = parsed;
        }
      } catch (error) {
        console.warn('[ImportModal] wallpaper_spec.json 解析失败，使用默认配置:', error);
      }
    }

    let uploadedCount = 0;
    for (const key of Object.keys(config)) {
      const item = config[key];
      if (!item || typeof item !== 'object' || Array.isArray(item)) continue;

      const nameToken = String(item.name || key || '')
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '_')
        .replace(/[^a-z0-9_\-]/g, '');
      const preferredExt = String(item.ext ?? '')
        .trim()
        .toLowerCase()
        .replace(/^\./, '');
      const candidates = [
        ...(preferredExt
          ? [`${nameToken}.${preferredExt}`, `${key}.${preferredExt}`]
          : []),
        `${nameToken}.jpg`,
        `${nameToken}.jpeg`,
        `${nameToken}.png`,
        `${key}.jpg`,
        `${key}.jpeg`,
        `${key}.png`,
      ].filter(Boolean);

      let uploadResult: Awaited<ReturnType<typeof uploadMediaFromZip>> = null;
      for (const filename of candidates) {
        uploadResult = await uploadMediaFromZip(filename, zip, exportIndex);
        if (uploadResult) break;
      }

      if (uploadResult) {
        item.source = uploadResult.url;
        item.crop_props = item.crop_props || DEFAULT_CROP_PROPS;
        uploadedCount += 1;
      } else {
        item.source = '';
      }

      item.name = item.name || key;
      item.width = Number(item.width) > 0 ? Number(item.width) : undefined;
      item.height = Number(item.height) > 0 ? Number(item.height) : undefined;
    }

    if (uploadedCount === 0) {
      if (!silent) message.warning(emptyWarning);
      return null;
    }

    const rootId = addWallpaper(config);
    if (!rootId) return null;
    return { rootId, config, uploadedCount };
  };

  /**
   * Photo Shuffles：默认用 WallpaperDefaultConfig['Photo Shuffles']
   * 期望 zip 内含 wallpaper_1~5 / wallpaper_ipad_1~5，以及可选 preview png。
   */
  const importPhotoShufflesFromZip = async (
    zip: JSZip,
    options?: { silent?: boolean },
  ): Promise<{ rootId: string; config: Record<string, any>; uploadedCount: number } | null> =>
    importWallpaperFromZip(zip, {
      silent: options?.silent,
      defaultConfig: WallpaperDefaultConfig['Photo Shuffles'] as Record<string, any>,
      emptyWarning:
        '该套 Photo Shuffles 未找到可用图片（需 wallpaper_1~5 / wallpaper_ipad_1~5 等）',
    });

  /**
   * Wallpaper Depth：默认用 WallpaperDefaultConfig['Wallpaper Depth']
   * 期望 zip 内含 wallpaper 与 wallpaper_depth_preview 两张图。
   */
  const importWallpaperDepthFromZip = async (
    zip: JSZip,
    options?: { silent?: boolean },
  ): Promise<{ rootId: string; config: Record<string, any>; uploadedCount: number } | null> =>
    importWallpaperFromZip(zip, {
      silent: options?.silent,
      defaultConfig: WallpaperDefaultConfig['Wallpaper Depth'] as Record<string, any>,
      emptyWarning:
        '该套 Wallpaper Depth 未找到可用图片（需 wallpaper / wallpaper_depth_preview）',
    });

  /**
   * Contact Poster：默认用 WallpaperDefaultConfig['Contact Poster']
   * 期望 zip 内含 wallpaper 与 wallpaper_depth_preview 两张图。
   */
  const importContactPosterFromZip = async (
    zip: JSZip,
    options?: { silent?: boolean },
  ): Promise<{ rootId: string; config: Record<string, any>; uploadedCount: number } | null> =>
    importWallpaperFromZip(zip, {
      silent: options?.silent,
      defaultConfig: WallpaperDefaultConfig['Contact Poster'] as Record<string, any>,
      emptyWarning:
        '该套 Contact Poster 未找到可用图片（需 wallpaper / wallpaper_depth_preview）',
    });

  /**
   * Dynamicisland Wallpaper：默认用 WallpaperDefaultConfig['Dynamicisland Wallpaper']
   * 期望 zip 内含 wallpaper。
   */
  const importDynamicislandWallpaperFromZip = async (
    zip: JSZip,
    options?: { silent?: boolean },
  ): Promise<{ rootId: string; config: Record<string, any>; uploadedCount: number } | null> =>
    importWallpaperFromZip(zip, {
      silent: options?.silent,
      defaultConfig: WallpaperDefaultConfig['Dynamicisland Wallpaper'] as Record<string, any>,
      emptyWarning: '该套 Dynamicisland Wallpaper 未找到可用图片（需 wallpaper）',
    });

  /**
   * Chat Wallpaper：默认用 WallpaperDefaultConfig['Chat Wallpaper']
   * 期望 zip 内含 wallpaper / wallpaper_ipad。
   */
  const importChatWallpaperFromZip = async (
    zip: JSZip,
    options?: { silent?: boolean },
  ): Promise<{ rootId: string; config: Record<string, any>; uploadedCount: number } | null> =>
    importWallpaperFromZip(zip, {
      silent: options?.silent,
      defaultConfig: WallpaperDefaultConfig['Chat Wallpaper'] as Record<string, any>,
      emptyWarning:
        '该套 Chat Wallpaper 未找到可用图片（需 wallpaper / wallpaper_ipad）',
    });

  /**
   * Live Wallpaper：按平台取 mov(iOS) / mp4(Android) 默认配置，
   * 在 zip 里找导出时写入的 live_wallpaper.{mov|mp4}，上传后填 movsource / mp4source。
   */
  const importLiveWallpaperFromZip = async (
    zip: JSZip,
    options?: { system?: ImportSystem; silent?: boolean },
  ): Promise<{ rootId: string; config: Record<string, any> } | null> => {
    const system = options?.system ?? importSystem;
    const silent = Boolean(options?.silent);
    const isAndroid = system === 'android';
    const ext = isAndroid ? 'mp4' : 'mov';
    const sourceField = isAndroid ? 'mp4source' : 'movsource';
    const config = structuredClone(
      isAndroid
        ? WallpaperDefaultConfig['Live Wallpaper Android']
        : WallpaperDefaultConfig['Live Wallpaper IOS'],
    ) as Record<string, any>;

    let uploaded = false;
    for (const key of Object.keys(config)) {
      const item = config[key];
      if (!item || typeof item !== 'object' || Array.isArray(item)) continue;

      // 导出固定写 live_wallpaper.{ext}，另外兼容按 config name / key 命名的包
      const candidates = [
        `live_wallpaper.${ext}`,
        ...(item.name ? [`${item.name}.${ext}`] : []),
        `${key}.${ext}`,
      ];
      let uploadResult: Awaited<ReturnType<typeof uploadVideoFromZip>> = null;
      for (const filename of candidates) {
        uploadResult = await uploadVideoFromZip(filename, zip);
        if (uploadResult) break;
      }

      if (uploadResult) {
        item[sourceField] = uploadResult.url;
        uploaded = true;
      } else {
        item[sourceField] = '';
      }
    }

    if (!uploaded) {
      if (!silent) message.error(`压缩包内未找到 live_wallpaper.${ext}`);
      return null;
    }

    const rootId = addWallpaper(config);
    if (!rootId) return null;
    return { rootId, config };
  };

  /**
   * Sticker：包里有 sticker.mov 就按 gif 规则导（list_view.webp + sticker.mov），
   * 否则按静态规则导（sticker.png）。mov 走 upload-file，图片走 upload-image。
   */
  const importStickerFromZip = async (
    zip: JSZip,
    options?: { silent?: boolean },
  ): Promise<{ rootId: string; config: Record<string, any> } | null> => {
    const silent = Boolean(options?.silent);
    const isGif = Boolean(findZipEntry(zip, STICKER_GIF_FILES.sticker));
    const config = structuredClone(
      isGif
        ? StickerDefaultConfig['Sticker Gif']
        : StickerDefaultConfig.Sticker,
    ) as Record<string, any>;

    if (isGif) {
      const listViewResult = await uploadMediaFromZip(
        STICKER_GIF_FILES.listView,
        zip,
      );
      const stickerResult = await uploadVideoFromZip(
        STICKER_GIF_FILES.sticker,
        zip,
      );
      if (!listViewResult || !stickerResult) {
        if (!silent) {
          message.error(
            `gif sticker 需要 ${STICKER_GIF_FILES.listView} 和 ${STICKER_GIF_FILES.sticker} 两个文件`,
          );
        }
        return null;
      }
      config.list_view.source = listViewResult.url;
      config.sticker.movsource = stickerResult.url;
    } else {
      const stickerResult = await uploadMediaFromZip(STICKER_STATIC_FILE, zip);
      if (!stickerResult) {
        if (!silent) {
          message.error(`压缩包内未找到 ${STICKER_STATIC_FILE}`);
        }
        return null;
      }
      config.sticker.source = stickerResult.url;
    }

    const rootId = addSticker(config);
    if (!rootId) return null;
    return { rootId, config };
  };

  /**
   * Charging Animation：规则要求三件套都在。
   * pag/mp4 走 upload-file；spec 只取 origin / style / calendar，缺的用默认配置补。
   */
  const importChargingAnimationFromZip = async (
    zip: JSZip,
    options?: { silent?: boolean },
  ): Promise<{ rootId: string; config: Record<string, any> } | null> => {
    const silent = Boolean(options?.silent);
    const missing = [
      CHARGING_ANIMATION_FILES.preview,
      CHARGING_ANIMATION_FILES.wallpaper,
      CHARGING_ANIMATION_FILES.spec,
    ].filter((filename) => !findZipEntry(zip, filename));
    if (missing.length) {
      if (!silent) {
        message.error(`压缩包内缺少 ${missing.join('、')}`);
      }
      return null;
    }

    const previewResult = await uploadVideoFromZip(
      CHARGING_ANIMATION_FILES.preview,
      zip,
    );
    const wallpaperResult = await uploadVideoFromZip(
      CHARGING_ANIMATION_FILES.wallpaper,
      zip,
    );
    if (!previewResult || !wallpaperResult) {
      if (!silent) {
        message.error('preview.pag 或 charging_wallpaper.mp4 上传失败');
      }
      return null;
    }

    const config = structuredClone(ChargingAnimationDefaultConfig) as Record<
      string,
      any
    >;
    config.preview.pagsource = previewResult.url;
    config.charging_wallpaper.mp4source = wallpaperResult.url;

    const specFile = findZipEntry(zip, CHARGING_ANIMATION_FILES.spec);
    try {
      const parsed = JSON.parse((await specFile?.async('string')) ?? '');
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        if (parsed.origin && typeof parsed.origin === 'object') {
          config.origin = { ...config.origin, ...parsed.origin };
        }
        if (parsed.style && typeof parsed.style === 'object') {
          config.style = { ...config.style, ...parsed.style };
        }
        if (parsed.calendar && typeof parsed.calendar === 'object') {
          config.calendar = { ...config.calendar, ...parsed.calendar };
        }
      }
    } catch (error) {
      console.warn('[ImportModal] charging_animation_spec.json 解析失败:', error);
      if (!silent) message.error('charging_animation_spec.json 不是合法的 JSON');
      return null;
    }

    const rootId = addChargingAnimation(config);
    if (!rootId) return null;
    return { rootId, config };
  };

  /**
   * Control Center：包内 73 个素材名是固定清单（control_center/asset-rules），
   * 按名字精确命中，缺的格子留空让用户后补，不整单拦下来。
   * 上传和回填 config 复用 AddControlCenterModal 那套（pag 走 upload-file）。
   */
  const importControlCenterFromZip = async (
    zip: JSZip,
    options?: { silent?: boolean },
  ): Promise<{
    rootId: string;
    config: Record<string, any>;
    uploadedCount: number;
    failed: string[];
  } | null> => {
    const silent = Boolean(options?.silent);
    if (!projectId) {
      throw new Error('项目未初始化，无法上传资源');
    }

    // 先解析 spec，json 坏了就别白传 70 多个素材
    const specEntry = findZipEntry(zip, CONTROL_CENTER_SPEC_FILE);
    let spec: Record<string, any> | null = null;
    if (specEntry) {
      try {
        const parsed = JSON.parse(await specEntry.async('string'));
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          spec = parsed;
        }
      } catch (error) {
        console.warn(
          `[ImportModal] ${CONTROL_CENTER_SPEC_FILE} 解析失败:`,
          error,
        );
        if (!silent) {
          message.error(`${CONTROL_CENTER_SPEC_FILE} 不是合法的 JSON`);
        }
        return null;
      }
    } else if (!silent) {
      message.warning(`压缩包内缺少 ${CONTROL_CENTER_SPEC_FILE}，配色用默认值`);
    }

    // MIME 由 uploadControlCenterFiles 按扩展名补，这里不用管
    const files: File[] = [];
    const targets: Record<string, string> = {};
    for (const rule of CONTROL_CENTER_FILES) {
      const entry = findZipEntry(zip, rule.name);
      if (!entry) continue;
      files.push(new File([await entry.async('blob')], rule.name));
      targets[rule.name] = rule.name;
    }
    if (!files.length) {
      if (!silent) message.error('压缩包内没有 Control Center 素材');
      return null;
    }

    const result = await uploadControlCenterFiles(projectId, {
      files,
      targets,
    });
    // yaml 的 allow_extra_fields 为 true，包里多写的字段一并留着
    if (spec) result.config.spec = { ...result.config.spec, ...spec };

    const rootId = addControlCenter(result.config);
    if (!rootId) return null;
    return {
      rootId,
      config: result.config,
      uploadedCount: result.uploadedCount,
      failed: result.failed,
    };
  };

  /**
   * Status Bar：包内文件名是 `${key}.${ext}`，key 和 ext 都来自 StatusBarDefaultConfig.assets，
   * 按名字精确命中，缺的素材留空让用户后补。上传和回填 config 复用 AddStatusBarModal 那套。
   */
  const importStatusBarFromZip = async (
    zip: JSZip,
    options?: { silent?: boolean },
  ): Promise<{
    rootId: string;
    config: Record<string, any>;
    uploadedCount: number;
    failed: string[];
  } | null> => {
    const silent = Boolean(options?.silent);
    if (!projectId) {
      throw new Error('项目未初始化，无法上传资源');
    }

    // 先解析 spec，json 坏了就别白传素材
    const specEntry = findZipEntry(zip, STATUS_BAR_SPEC_FILE);
    let spec: Record<string, any> | null = null;
    if (specEntry) {
      try {
        const parsed = JSON.parse(await specEntry.async('string'));
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          spec = parsed;
        }
      } catch (error) {
        console.warn(`[ImportModal] ${STATUS_BAR_SPEC_FILE} 解析失败:`, error);
        if (!silent) {
          message.error(`${STATUS_BAR_SPEC_FILE} 不是合法的 JSON`);
        }
        return null;
      }
    } else if (!silent) {
      message.warning(`压缩包内缺少 ${STATUS_BAR_SPEC_FILE}，样式用默认值`);
    }

    // zip 解出来的 blob 不带 MIME，upload-image 要求 image/ 开头，按后缀补上
    const files: File[] = [];
    const targets: Record<string, string> = {};
    for (const [key, asset] of Object.entries(StatusBarDefaultConfig.assets)) {
      const filename = `${key}.${asset.ext}`;
      const entry = findZipEntry(zip, filename);
      if (!entry) continue;
      files.push(
        new File([await entry.async('blob')], filename, {
          type: MIME_BY_EXT.get(asset.ext) ?? '',
        }),
      );
      targets[filename] = filename;
    }
    if (!files.length) {
      if (!silent) message.error('压缩包内没有 Status Bar 素材');
      return null;
    }

    const result = await uploadStatusBarFiles(projectId, { files, targets });
    // 画布只认模板里的 spec 字段，包里多出来的存了也会在保存时丢掉，这里直接只取模板字段
    if (spec) {
      const picked = Object.fromEntries(
        Object.keys(StatusBarDefaultConfig.spec)
          .filter((key) => spec[key] !== undefined && spec[key] !== null && spec[key] !== '')
          .map((key) => [key, spec[key]]),
      );
      result.config.spec = { ...result.config.spec, ...picked };
    }

    const rootId = addStatusBar(result.config);
    if (!rootId) return null;
    return {
      rootId,
      config: result.config,
      uploadedCount: result.uploadedCount,
      failed: result.failed,
    };
  };

  /**
   * Watch Face：config.json 定 variant，素材按 variant 各传各的。
   * 包里没有 width / height / radius / crop_props（导出时按 EDITOR_ONLY_KEYS 剥掉了），
   * 这些只能落模板默认值，原来的裁剪位置还原不出来。
   */
  const importWatchFaceFromZip = async (
    zip: JSZip,
    options?: { silent?: boolean },
  ): Promise<{
    rootId: string;
    config: Record<string, any>;
    variant: WatchFaceExportVariant;
  } | null> => {
    const silent = Boolean(options?.silent);
    const configEntry = findZipEntry(zip, WATCH_FACE_FILES.config);
    if (!configEntry) {
      if (!silent) message.error(`压缩包内未找到 ${WATCH_FACE_FILES.config}`);
      return null;
    }

    let spec: Record<string, any>;
    try {
      spec = JSON.parse(await configEntry.async('string'));
    } catch (error) {
      console.warn('[ImportModal] watch face config.json 解析失败:', error);
      if (!silent) message.error('config.json 不是合法的 JSON');
      return null;
    }
    if (!spec || typeof spec !== 'object' || Array.isArray(spec)) {
      if (!silent) message.error('config.json 结构不正确');
      return null;
    }

    const variant = resolveWatchFaceImportVariant(zip, String(spec.type ?? ''));
    if (!variant) {
      if (!silent) {
        message.error(`config.json 里的 type 不支持：${spec.type ?? '空'}`);
      }
      return null;
    }

    const template = WatchFaceDefaultConfig[
      WATCH_FACE_TEMPLATE_BY_VARIANT[variant]
    ] as Record<string, any>;
    const config = structuredClone(template) as Record<string, any>;
    Object.assign(config, spec);
    // type 只认模板里的：动态包 config.json 写的是 Photos17，画布要 Photos17_dynamic
    config.type = template.type;

    if (variant === 'photo_layout_1_dynamic') {
      // mov / pag 都走 upload-file，upload-image 的白名单不收
      const mov = await uploadVideoFromZip(WATCH_FACE_FILES.watchMov, zip);
      const pag = await uploadVideoFromZip(WATCH_FACE_FILES.previewPag, zip);
      if (!mov || !pag) {
        if (!silent) {
          message.error(
            `动态表盘需要 ${WATCH_FACE_FILES.watchMov} 和 ${WATCH_FACE_FILES.previewPag} 两个文件`,
          );
        }
        return null;
      }
      config.movsource = mov.url;
      config.pagsource = pag.url;
    } else if (variant === 'portraits') {
      const layers = [
        { filename: WATCH_FACE_FILES.background, field: 'backgroundSource' },
        { filename: WATCH_FACE_FILES.content, field: 'contentSource' },
        { filename: WATCH_FACE_FILES.mask, field: 'maskSource' },
      ];
      for (const layer of layers) {
        const uploaded = await uploadMediaFromZip(layer.filename, zip);
        if (!uploaded) {
          if (!silent) message.error(`压缩包内未找到 ${layer.filename}`);
          return null;
        }
        // 三层素材在 config 里是 { source } 嵌套对象，不是裸字符串
        config[layer.field] = {
          ...(config[layer.field] ?? {}),
          source: uploaded.url,
        };
      }
    } else {
      const uploaded = await uploadMediaFromZip(WATCH_FACE_FILES.watchImage, zip);
      if (!uploaded) {
        if (!silent) {
          message.error(`压缩包内未找到 ${WATCH_FACE_FILES.watchImage}`);
        }
        return null;
      }
      config.source = uploaded.url;
    }

    const rootId = addWatchFace(config);
    if (!rootId) return null;
    return { rootId, config, variant };
  };

  /**
   * Diy Live Wallpaper：读导出包里的 lottie.json + images/，重新打成 .lottie 再上传。
   * 后端 upload-lottie 只收单个文件，images/ 没处安放；内联成 base64 又会撑大体积，
   * 打回 zip 反而有压缩。包里的 wallpapers_spec.json 不读，导出时从 lottie 现算。
   */
  const importDiyLiveWallpaperFromZip = async (
    zip: JSZip,
    options?: { exportIndex?: ExportIndex; silent?: boolean },
  ): Promise<{ rootId: string; config: Record<string, any>; imageCount: number } | null> => {
    const exportIndex = options?.exportIndex ?? null;
    const silent = Boolean(options?.silent);
    if (!projectId) {
      throw new Error('项目未初始化，无法上传资源');
    }

    const jsonFilename = applyIndexSuffix('lottie.json', exportIndex);
    const animationFile =
      zip.file(jsonFilename) ??
      zip.file(new RegExp(`(^|\\/)${escapeRegExp(jsonFilename)}$`, 'i'))?.[0];
    if (!animationFile) {
      if (!silent) message.error(`压缩包内未找到 ${jsonFilename}`);
      return null;
    }

    let animation: Record<string, any>;
    try {
      animation = JSON.parse(await animationFile.async('string'));
    } catch (error) {
      console.warn('[ImportModal] lottie.json 解析失败:', error);
      if (!silent) message.error(`${jsonFilename} 不是合法的 JSON`);
      return null;
    }

    // 目录名与导出一致：无后缀是 images/，多套时是 images_2/ …
    const imageDir = exportIndex == null ? 'images' : `images_${exportIndex}`;
    // 锚定到 lottie.json 所在目录，既兼容外面套了一层文件夹的包，
    // 又不会把其它层级下碰巧也叫 images 的目录一起吃进来
    const basePath = animationFile.name.slice(
      0,
      animationFile.name.lastIndexOf('/') + 1,
    );
    const imagePrefix = `${basePath}${imageDir}/`.toLowerCase();
    const images = new Map<string, Blob>();
    for (const path of Object.keys(zip.files)) {
      const entry = zip.files[path];
      if (!entry || entry.dir) continue;
      if (!path.toLowerCase().startsWith(imagePrefix)) continue;
      const name = path.slice(imagePrefix.length);
      if (!name || name.includes('/')) continue;
      images.set(name, await entry.async('blob'));
    }
    if (!images.size && !silent) {
      message.warning(`压缩包内 ${imageDir}/ 为空，动画可能缺图`);
    }

    const packed = await packDotLottie({ animation, images, imageDir });
    const uploadFile = new File([packed], 'lottie.lottie', {
      type: 'application/zip',
    });
    const { url } = await uploadProjectLottie(projectId, uploadFile);

    const config = structuredClone(
      WallpaperDefaultConfig['Diy Live Wallpaper'],
    ) as Record<string, any>;
    for (const key of Object.keys(config)) {
      const item = config[key];
      if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
      item.lottieSource = url;
    }

    const rootId = addWallpaper(config);
    if (!rootId) return null;
    return { rootId, config, imageCount: images.size };
  };

  const readWallpaperFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }

    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }

        const zip = await JSZip.loadAsync(file);
        const result = await importWallpaperFromZip(zip);
        if (result) {
          onClose();
          message.success(`Wallpaper 导入成功（上传 ${result.uploadedCount} 个）`);
        }
      } catch (error) {
        console.error('[ImportModal] wallpaper 导入失败:', error);
        message.error('wallpaper 导入失败');
      }
      return false;
    });
  };

  const readPhotoShufflesFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }

    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }

        const zip = await JSZip.loadAsync(file);
        const result = await importPhotoShufflesFromZip(zip);
        if (result) {
          onClose();
          message.success(
            `Photo Shuffles 导入成功（上传 ${result.uploadedCount} 个）`,
          );
        }
      } catch (error) {
        console.error('[ImportModal] Photo Shuffles 导入失败:', error);
        message.error('Photo Shuffles 导入失败');
      }
      return false;
    });
  };

  const readWallpaperDepthFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }

    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }

        const zip = await JSZip.loadAsync(file);
        const basenames = listZipBasenames(zip);
        const missing = WALLPAPER_DEPTH_REQUIRED.filter(
          (required) =>
            !basenames.some((name) =>
              new RegExp(`^${escapeRegExp(required)}\\.(?:jpg|jpeg|png)$`, 'i').test(name),
            ),
        );
        if (missing.length) {
          message.error(
            `Wallpaper Depth 压缩包缺少：${missing.map((name) => `${name}.jpg`).join('、')}`,
          );
          return false;
        }

        const result = await importWallpaperDepthFromZip(zip);
        if (result) {
          onClose();
          message.success(
            `Wallpaper Depth 导入成功（上传 ${result.uploadedCount} 个）`,
          );
        }
      } catch (error) {
        console.error('[ImportModal] Wallpaper Depth 导入失败:', error);
        message.error('Wallpaper Depth 导入失败');
      }
      return false;
    });
  };

  const readContactPosterFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }

    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }

        const zip = await JSZip.loadAsync(file);
        const basenames = listZipBasenames(zip);
        const missing = WALLPAPER_DEPTH_REQUIRED.filter(
          (required) =>
            !basenames.some((name) =>
              new RegExp(`^${escapeRegExp(required)}\\.(?:jpg|jpeg|png)$`, 'i').test(name),
            ),
        );
        if (missing.length) {
          message.error(
            `Contact Poster 压缩包缺少：${missing.map((name) => `${name}.jpg`).join('、')}`,
          );
          return false;
        }

        const result = await importContactPosterFromZip(zip);
        if (result) {
          onClose();
          message.success(
            `Contact Poster 导入成功（上传 ${result.uploadedCount} 个）`,
          );
        }
      } catch (error) {
        console.error('[ImportModal] Contact Poster 导入失败:', error);
        message.error('Contact Poster 导入失败');
      }
      return false;
    });
  };

  const readDynamicislandWallpaperFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }

    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }

        const zip = await JSZip.loadAsync(file);
        const result = await importDynamicislandWallpaperFromZip(zip);
        if (result) {
          onClose();
          message.success(
            `Dynamicisland Wallpaper 导入成功（上传 ${result.uploadedCount} 个）`,
          );
        }
      } catch (error) {
        console.error('[ImportModal] Dynamicisland Wallpaper 导入失败:', error);
        message.error('Dynamicisland Wallpaper 导入失败');
      }
      return false;
    });
  };

  const readChatWallpaperFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }

    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }

        const zip = await JSZip.loadAsync(file);
        const result = await importChatWallpaperFromZip(zip);
        if (result) {
          onClose();
          message.success(
            `Chat Wallpaper 导入成功（上传 ${result.uploadedCount} 个）`,
          );
        }
      } catch (error) {
        console.error('[ImportModal] Chat Wallpaper 导入失败:', error);
        message.error('Chat Wallpaper 导入失败');
      }
      return false;
    });
  };

  const readLiveWallpaperFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }

    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }

        const zip = await JSZip.loadAsync(file);
        const result = await importLiveWallpaperFromZip(zip);
        if (result) {
          onClose();
          message.success('Live Wallpaper 导入成功');
        }
      } catch (error) {
        console.error('[ImportModal] Live Wallpaper 导入失败:', error);
        message.error('Live Wallpaper 导入失败');
      }
      return false;
    });
  };

  const readStickerFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }

    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }

        const zip = await JSZip.loadAsync(file);
        const result = await importStickerFromZip(zip);
        if (result) {
          onClose();
          message.success('Sticker 导入成功');
        }
      } catch (error) {
        console.error('[ImportModal] Sticker 导入失败:', error);
        message.error('Sticker 导入失败');
      }
      return false;
    });
  };

  const readChargingAnimationFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }

    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }

        const zip = await JSZip.loadAsync(file);
        const result = await importChargingAnimationFromZip(zip);
        if (result) {
          onClose();
          message.success('Charging Animation 导入成功');
        }
      } catch (error) {
        console.error('[ImportModal] Charging Animation 导入失败:', error);
        message.error('Charging Animation 导入失败');
      }
      return false;
    });
  };

  const readControlCenterFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }

    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }

        const zip = await JSZip.loadAsync(file);
        const result = await importControlCenterFromZip(zip);
        if (result) {
          onClose();
          if (result.failed.length) {
            // 失败的没落进 config，画布上对应格子是空的，重新传那几个覆盖即可
            message.warning(
              `Control Center 导入完成，${result.failed.length} 个文件上传失败：${result.failed.join('、')}`,
            );
          } else {
            message.success(
              `Control Center 导入成功（上传 ${result.uploadedCount} 个）`,
            );
          }
        }
      } catch (error) {
        console.error('[ImportModal] Control Center 导入失败:', error);
        message.error('Control Center 导入失败');
      }
      return false;
    });
  };
  const readStatusBarFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }
    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }

        const zip = await JSZip.loadAsync(file);
        const result = await importStatusBarFromZip(zip);
        if (result) {
          onClose();
          if (result.failed.length) {
            // 失败的没落进 config，画布上对应格子是空的，重新传那几个覆盖即可
            message.warning(
              `Status Bar 导入完成，${result.failed.length} 个文件上传失败：${result.failed.join('、')}`,
            );
          } else {
            message.success(
              `Status Bar 导入成功（上传 ${result.uploadedCount} 个）`,
            );
          }
        }
      } catch (error) {
        console.error('[ImportModal] Status Bar 导入失败:', error);
        message.error('Status Bar 导入失败');
      }
      return false;
    });
  };

  const readWatchFaceFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }

    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }

        const zip = await JSZip.loadAsync(file);
        const result = await importWatchFaceFromZip(zip);
        if (result) {
          onClose();
          message.success(`Watch Face 导入成功（${result.variant}）`);
        }
      } catch (error) {
        console.error('[ImportModal] Watch Face 导入失败:', error);
        message.error('Watch Face 导入失败');
      }
      return false;
    });
  };

  const readDiyLiveWallpaperFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }

    return withImportLoading(async () => {
      try {
        if (!projectId) {
          message.error('项目未初始化，无法上传资源');
          return false;
        }

        const zip = await JSZip.loadAsync(file);
        const result = await importDiyLiveWallpaperFromZip(zip);
        if (result) {
          onClose();
          message.success(
            `Diy Live Wallpaper 导入成功（${result.imageCount} 张图片）`,
          );
        }
      } catch (error) {
        console.error('[ImportModal] Diy Live Wallpaper 导入失败:', error);
        message.error('Diy Live Wallpaper 导入失败');
      }
      return false;
    });
  };

  /**
   * LockPack：单张 wallpaper.jpg + 1~N 套锁屏组件 + 三张整包预览图，不含 icon。
   *
   * 不像 Theme 那样先扫描再确认：锁屏组件只有 iOS 一个平台，没有需要用户选的东西，
   * 拖进来就能一路导完。
   */
  const readLockPackFromZip = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }
    if (!projectId) {
      message.error('项目未初始化，无法上传资源');
      return false;
    }

    return withImportLoading(async () => {
      try {
        const zip = await JSZip.loadAsync(file);

        const lockIndices = discoverWidgetIndices(zip);
        if (!lockIndices.length) {
          message.error('LockPack 压缩包内未找到 widgets_spec.json');
          return false;
        }

        const lockWidgetItems: Array<{
          id: string;
          config: Record<string, any>;
        }> = [];
        for (const exportIndex of lockIndices) {
          const result = await importLockWidgetFromZip(zip, {
            exportIndex,
            silent: true,
          });
          if (result) {
            lockWidgetItems.push({ id: result.rootId, config: result.config });
          }
        }
        if (!lockWidgetItems.length) {
          message.error('LockPack 内的锁屏组件都导入失败');
          return false;
        }

        // LockPack 固定单张 wallpaper.jpg，没有 _N 分组
        const wallpaperResult = await importWallpaperFromZip(zip, {
          silent: true,
        });
        if (!wallpaperResult) {
          message.error('LockPack 压缩包缺少 wallpaper.jpg');
          return false;
        }
        const wallpaperItem = {
          id: wallpaperResult.rootId,
          config: wallpaperResult.config,
        };

        const surfaceSources: Record<string, string> = {};
        const missingSurfaces: string[] = [];
        for (const key of LOCKPACK_SURFACE_KEYS) {
          let surfaceUpload: Awaited<ReturnType<typeof uploadMediaFromZip>> =
            null;
          for (const ext of THEME_SURFACE_EXTS) {
            surfaceUpload = await uploadMediaFromZip(`${key}.${ext}`, zip);
            if (surfaceUpload) break;
          }
          if (surfaceUpload) {
            surfaceSources[key] = surfaceUpload.url;
          } else {
            missingSurfaces.push(`${key}.jpg`);
          }
        }
        if (missingSurfaces.length) {
          message.warning(
            `LockPack 压缩包缺少预览图：${missingSurfaces.join('、')}`,
          );
        }

        const showElements = buildLockpackShowElements({
          wallpaperItem,
          lockWidgetItems,
        });
        const withSurface = (key: string, surface: Record<string, any>) => ({
          ...surface,
          showElements: [...showElements],
          source: surfaceSources[key] ?? '',
        });

        addLockpack({
          ...DEFAULT_LOCKPACK_CONFIG,
          preview_long: withSurface(
            'preview_long',
            DEFAULT_LOCKPACK_CONFIG.preview_long,
          ),
          preview_short: withSurface(
            'preview_short',
            DEFAULT_LOCKPACK_CONFIG.preview_short,
          ),
          list_view: withSurface('list_view', DEFAULT_LOCKPACK_CONFIG.list_view),
          selectElements: {
            lockwidgets: lockWidgetItems.map((item) => item.id),
            wallpaper: [wallpaperItem.id],
          },
        });

        onClose();
        message.success(
          `LockPack 导入完成：锁屏组件 ${lockWidgetItems.length}/${lockIndices.length}，Wallpaper 1`,
        );
      } catch (error) {
        console.error('[ImportModal] lockpack 导入失败:', error);
        message.error('LockPack 导入失败');
      }
      return false;
    });
  };

  /** 选择 Theme zip 后先扫描，有 widget 则进入按套选平台 */
  const prepareThemeImport = async (file: File) => {
    const isZipFile =
      file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip');
    if (!isZipFile) {
      message.error('仅支持上传 zip 压缩包');
      return false;
    }
    if (!projectId) {
      message.error('项目未初始化，无法上传资源');
      return false;
    }

    return withImportLoading(async () => {
      try {
        const zip = await JSZip.loadAsync(file);
        const hasIconPack = hasIconPackAssets(zip);
        if (!hasIconPack) {
          message.error('Theme 压缩包必须包含 iconpack（icon_*.jpg/png）');
          return false;
        }

        const wallpaperIndices = discoverWallpaperIndices(zip);
        const widgetIndices = discoverWidgetIndices(zip);
        setThemePending({
          zip,
          fileName: file.name,
          hasIconPack,
          wallpaperIndices,
          widgetIndices,
          widgetSystems: widgetIndices.map(() => 'common'),
        });
        message.success(
          `已解析 Theme：IconPack 1，Wallpaper ${wallpaperIndices.length}，Widget ${widgetIndices.length}`,
        );
      } catch (error) {
        console.error('[ImportModal] theme 解析失败:', error);
        message.error('Theme 压缩包解析失败');
      }
      return false;
    });
  };

  const confirmThemeImport = async () => {
    if (!themePending || !projectId) return;
    setThemeImporting(true);
    await withImportLoading(async () => {
      try {
        const { zip, wallpaperIndices, widgetIndices, widgetSystems } = themePending;

        const iconResult = await importIconPackFromZip(zip, { silent: true });
        if (!iconResult) {
          message.error('IconPack 导入失败');
          return;
        }

        const wallpaperItems: Array<{ id: string; config: Record<string, any> }> = [];
        for (const exportIndex of wallpaperIndices) {
          const result = await importWallpaperFromZip(zip, {
            exportIndex,
            silent: true,
          });
          if (result) {
            wallpaperItems.push({ id: result.rootId, config: result.config });
          }
        }

        const widgetItems: Array<{
          id: string;
          system: ImportSystem;
          config: Record<string, any>;
        }> = [];
        for (let i = 0; i < widgetIndices.length; i += 1) {
          const system = widgetSystems[i] ?? 'common';
          const result = await importWidgetFromZip(zip, {
            exportIndex: widgetIndices[i],
            system,
            silent: true,
          });
          if (result) {
            widgetItems.push({
              id: result.rootId,
              system: result.system,
              config: result.config,
            });
          }
        }

        const selectElements = {
          apps: [iconResult.rootId],
          widgets: widgetItems.map((item) => `${item.id},${item.system}`),
          wallpaper: wallpaperItems.map((item) => item.id),
        };
        const showElements = buildThemeShowElements({
          iconPackId: iconResult.rootId,
          iconPackConfig: iconResult.config,
          wallpaperItems,
          widgetItems,
        });
        // 预览面不再按选中元素拼装，直接用包里的成品图
        const surfaceSources: Record<string, string> = {};
        const missingSurfaces: string[] = [];
        for (const key of THEME_SURFACE_KEYS) {
          let surfaceUpload: Awaited<ReturnType<typeof uploadMediaFromZip>> = null;
          for (const ext of THEME_SURFACE_EXTS) {
            surfaceUpload = await uploadMediaFromZip(`${key}.${ext}`, zip);
            if (surfaceUpload) break;
          }
          if (surfaceUpload) {
            surfaceSources[key] = surfaceUpload.url;
          } else {
            missingSurfaces.push(`${key}.${THEME_SURFACE_EXTS[0]}`);
          }
        }
        if (missingSurfaces.length) {
          message.warning(`Theme 压缩包缺少预览图：${missingSurfaces.join('、')}`);
        }

        const withSurface = (key: string, surface: Record<string, any>) => ({
          ...surface,
          showElements: [...showElements],
          source: surfaceSources[key] ?? '',
        });

        addTheme({
          ...DEFAULT_THEME_CONFIG,
          preview_long: withSurface('preview_long', {
            ...DEFAULT_THEME_CONFIG.preview_long,
            width: 887,
            height: 1920,
          }),
          preview_short: withSurface('preview_short', DEFAULT_THEME_CONFIG.preview_short),
          list_view: withSurface('list_view', DEFAULT_THEME_CONFIG.list_view),
          preview_long_ipad: withSurface(
            'preview_long_ipad',
            DEFAULT_THEME_CONFIG.preview_long_ipad,
          ),
          list_view_ipad: withSurface('list_view_ipad', DEFAULT_THEME_CONFIG.list_view_ipad),
          selectElements,
        });

        clearThemePending();
        onClose();
        message.success(
          `Theme 导入完成：IconPack 1，Wallpaper ${wallpaperItems.length}/${wallpaperIndices.length}，Widget ${widgetItems.length}/${widgetIndices.length}`,
        );
      } catch (error) {
        console.error('[ImportModal] theme 导入失败:', error);
        message.error('Theme 导入失败');
      } finally {
        setThemeImporting(false);
      }
    });
  };

  const beforeUpload = async (file: File) => {
    if (importKind === 'lockWidget') {
      return readLockWidgetFromZip(file);
    }
    if (importKind === 'iconPack') {
      return readIconPackFromZip(file);
    }
    if (importKind === 'wallpaper') {
      return readWallpaperFromZip(file);
    }
    if (importKind === 'photo_shuffles') {
      return readPhotoShufflesFromZip(file);
    }
    if (importKind === 'wallpaper_depth') {
      return readWallpaperDepthFromZip(file);
    }
    if (importKind === 'contact_poster') {
      return readContactPosterFromZip(file);
    }
    if (importKind === 'dynamicisland_wallpaper') {
      return readDynamicislandWallpaperFromZip(file);
    }
    if (importKind === 'chat_wallpaper') {
      return readChatWallpaperFromZip(file);
    }
    if (importKind === 'live_wallpaper') {
      return readLiveWallpaperFromZip(file);
    }
    if (importKind === 'diy_live_wallpaper') {
      return readDiyLiveWallpaperFromZip(file);
    }
    if (importKind === 'theme') {
      return prepareThemeImport(file);
    }
    if (importKind === 'lockPack') {
      return readLockPackFromZip(file);
    }
    if (importKind === 'sticker') {
      return readStickerFromZip(file);
    }
    if (importKind === 'charging_animation') {
      return readChargingAnimationFromZip(file);
    }
    if (importKind === 'control_center') {
      return readControlCenterFromZip(file);
    }
    if (importKind === 'watchface') {
      return readWatchFaceFromZip(file);
    }
    if (importKind === 'status_bar') {
      return readStatusBarFromZip(file);
    }
    if (importKind === 'widget_figure_shelf') {
      return readWidgetFigureShelfFromZip(file);
    }
    return readWidgetsSpecFromZip(file);
  };

  const updateThemeWidgetSystem = (rowIndex: number, system: ImportSystem) => {
    setThemePending((prev) => {
      if (!prev) return prev;
      const nextSystems = [...prev.widgetSystems];
      nextSystems[rowIndex] = system;
      return { ...prev, widgetSystems: nextSystems };
    });
  };

  return (
    <>
      <div className={`${styles.panel} ${!open ? styles.panelClosed : ''}`}>
        <Typography.Title level={5} className={styles.title}>
          Import
        </Typography.Title>
        <Select
          value={importKind}
          onChange={handleImportKindChange}
          options={[
            { label: 'Widget', value: 'widget' },
            { label: 'Widget Figure Shelf', value: 'widget_figure_shelf' },
            { label: 'LockWidget', value: 'lockWidget' },
            { label: 'IconPack', value: 'iconPack' },
            {
              label: 'WallPaper',
              options: [
                {
                  label: 'wallpaper',
                  value: 'wallpaper',
                },
                {
                  label: 'photo shuffles',
                  value: 'photo_shuffles',
                },
                {
                  label: 'wallpaper depth',
                  value: 'wallpaper_depth',
                },
                {
                  label: 'contact poster',
                  value: 'contact_poster',
                },
                {
                  label: 'dynamicisland wallpaper',
                  value: 'dynamicisland_wallpaper',
                },
                {
                  label: 'chat wallpaper',
                  value: 'chat_wallpaper',
                },
                {
                  label: 'live wallpaper',
                  value: 'live_wallpaper',
                },
                {
                  label: 'diy live wallpaper',
                  value: 'diy_live_wallpaper',
                }
              ],
            },
            { label: 'Theme', value: 'theme' },
            { label: 'LockPack', value: 'lockPack' },
            { label: 'Sticker', value: 'sticker' },
            { label: 'Charging Animation', value: 'charging_animation' },
            { label: 'Control Center', value: 'control_center' },
            { label: 'Watch Face', value: 'watchface' },
            { label: 'Status Bar', value: 'status_bar' },
          ]}
          style={{ width: '100%' }}
        />
        {importKind === 'widget' || importKind === 'live_wallpaper' ? (
          <Segmented<ImportSystem>
            block
            value={importSystem}
            onChange={(value) => setImportSystem(value)}
            options={[
              { label: 'Common', value: 'common', disabled: importKind === 'live_wallpaper' },
              { label: 'iOS', value: 'ios' },
              { label: 'Android', value: 'android' },
            ]}
          />
        ) : null}
        {importKind === 'theme' && themePending ? (
          <>
            <div className={styles.themeMeta}>
              {themePending.fileName}
              <br />
              IconPack: 1 · Wallpaper: {themePending.wallpaperIndices.length} ·
              Widget: {themePending.widgetIndices.length}
            </div>
            {themePending.widgetIndices.map((exportIndex, rowIndex) => (
              <div className={styles.widgetRow} key={`widget-${exportIndex ?? 'plain'}-${rowIndex}`}>
                <div className={styles.widgetRowTitle}>
                  Widget #{exportIndex == null ? 1 : exportIndex}
                  {exportIndex != null ? ` (_${exportIndex})` : ''}
                </div>
                <Segmented<ImportSystem>
                  block
                  size="small"
                  value={themePending.widgetSystems[rowIndex] ?? 'common'}
                  onChange={(value) => updateThemeWidgetSystem(rowIndex, value)}
                  options={[
                    { label: 'Common', value: 'common' },
                    { label: 'iOS', value: 'ios' },
                    { label: 'Android', value: 'android' },
                  ]}
                />
              </div>
            ))}
            <Button
              type="primary"
              block
              loading={themeImporting}
              onClick={confirmThemeImport}
            >
              确认导入
            </Button>
            <Button block disabled={themeImporting} onClick={clearThemePending}>
              重新选择文件
            </Button>
          </>
        ) : (
          <Upload.Dragger
            fileList={[]}
            accept=".zip,application/zip"
            maxCount={1}
            beforeUpload={beforeUpload}
          >
            <p className="ant-upload-drag-icon">
              <InboxOutlined />
            </p>
            <p className="ant-upload-text">
              点击或拖拽 zip 压缩包到这里
            </p>
          </Upload.Dragger>
        )}
      </div>
    </>
  );
};

export default ImportModal;

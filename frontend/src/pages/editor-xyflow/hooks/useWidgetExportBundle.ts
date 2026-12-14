import { useCallback, useState } from 'react';
import JSZip from 'jszip';
import type { Node as FlowNode } from '@xyflow/react';
import { useEditorNodes } from '../context';
import { useNodeChildElements } from './useNodeChildElements';
import { cropMediaByUrl } from '../util/cropMediaByUrl';
import {
  generateElementPreview,
  isGifSource,
} from '../util/generateElementPreview';
import { setWidgetCaptureFrameIndex } from '../util/widgetCaptureFrame';
import { resolveAlternateAnimationCycleMs } from '../widget/util';
import {
  CONFIG_SIZE_MAP,
  SOURCENAME_TYPE_WIDGET_MAP,
  TYPE_WIDGET_MAP,
  WIDGET_EXPORT_FILE_RULES,
  WIDGET_EXPORT_LAYOUT_FILE_RULES,
  getAppLinkImageExt,
  shouldSkipWidgetTimeJpg,
  type WidgetExportMode,
  type WidgetPlatform,
  type WidgetSizeLabel,
} from '../widget/base-config';
import {
  EXTRA_LARGE_WIDGET_EXPORT_SIZE,
  getExtraLargeWidgetFrames,
  getExtraLargeWidgetRule,
  parseExtraLargeWidgetFrame,
  type ExtraLargeWidgetImageRule,
  type ExtraLargeWidgetRule,
  FIGURE_SHELF_XL_RULES,
} from '../widget/extra-large-config';

import type {
  ExportBundleOptions,
  ExportProgressLevel,
  ExportProgressLine,
} from './exportBundleShared';

export type {
  ExportBundleOptions,
  ExportProgressLevel,
  ExportProgressLine,
} from './exportBundleShared';

export type WidgetExportFile = {
  filename: string;
  blob: Blob;
};

type SizeLabel = WidgetSizeLabel;

const EXPORT_JPEG_QUALITY = 1;
/** gif.js 取样步长：越小调色板越准、色差越小，导出越慢；不开 dither，避免逐帧噪点闪烁和体积膨胀 */
const EXPORT_GIF_QUALITY = 10;
const EXPORT_PREVIEW_SCALE = 3;
/** 格子图 link{size}_{i} 导出 jpg 时，透明区域铺白 */
const LINK_IMAGE_BACKGROUND = '#ffffff';

const SIZE_LABEL_MAP: Record<number, SizeLabel> = {
  1: 'small',
  2: 'medium',
  3: 'large',
};

const downloadBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
};

const sanitizeWidgetsSpec = (value: unknown): unknown => {
  const delKey = [
    'source',
    'crop_props',
    'radius',
    'label',
    'appLinksSource',
    'battery_20',
    'battery_40',
    'battery_60',
    'battery_80',
    'battery_100',
    'imageCloud',
    'imageRain',
    'imageSnow',
    'imageSun',
    'imageThunder',
    'imageWind',
    'minuteClock',
    'hourClock',
    'dotClock',
    'dialLargeClock',
    'dialSmallClock',
    'themekitSizewithTypes',
    'music',
    'show',
    'charge_source',
    'batteryPlayOrder',
    'themekitType',
    'extraLargeWidget',
  ];
  const showKey = ['weekday']
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeWidgetsSpec(item));
  }
  if (value && typeof value === 'object') {
    const source = value as Record<string, any>;
    const next: Record<string, unknown> = {};
    Object.keys(source).forEach((key) => {
      if (delKey.includes(key)) return;
      if (showKey.includes(key) && typeof source[key] === 'object' && !source[key].show) {
        return;
      };
      next[key] = sanitizeWidgetsSpec(source[key]);
    });
    return next;
  }
  return value;
};

/** type 12 + layoutType 2 的静态天气组件，客户端读取的字段名是 isGIF */
const renameIsGifKeyForWeatherLayout2 = (spec: unknown): unknown => {
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) return spec;
  const source = spec as Record<string, any>;
  const isTarget =
    Number(source.type) === 12 &&
    source.isGif === false &&
    Array.isArray(source.sizes) &&
    source.sizes.some((item: any) => Number(item?.layoutType) === 2);
  if (!isTarget) return spec;
  const next: Record<string, unknown> = {};
  Object.keys(source).forEach((key) => {
    if (key === 'isGif') {
      next.isGIF = source.isGif;
      return;
    }
    next[key] = source[key];
  });
  return next;
};

const toPositiveNumber = (value: unknown) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : null;
};

const getSizeConfig = (size: number) => {
  const raw =
    (CONFIG_SIZE_MAP as Record<number, { width?: number; height?: number }>)[
      size
    ] ?? {};
  return {
    width: toPositiveNumber(raw.width) ?? undefined,
    height: toPositiveNumber(raw.height) ?? undefined,
  };
};

const formatSizeText = (width?: number, height?: number) =>
  `${width ?? '-'} * ${height ?? '-'}`;

const loadImageByBlobUrl = (blobUrl: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to decode image.'));
    img.src = blobUrl;
  });

const toPngBlobFromUrl = async (
  sourceUrl: string,
  options?: {
    width?: number;
    height?: number;
    mimeType?: string;
    quality?: number;
    /** 先铺底色再绘制，导出 jpg 时避免透明区域变黑 */
    background?: string;
  },
) => {
  const response = await fetch(sourceUrl);
  if (!response.ok) {
    throw new Error(`Failed to fetch animation source: ${response.status}`);
  }
  const blob = await response.blob();
  const targetWidth = toPositiveNumber(options?.width);
  const targetHeight = toPositiveNumber(options?.height);
  const mimeType = options?.mimeType ?? 'image/png';
  const quality = options?.quality;

  if ('createImageBitmap' in window) {
    try {
      const bitmap = await createImageBitmap(blob);
      const canvas = document.createElement('canvas');
      canvas.width = targetWidth ?? bitmap.width;
      canvas.height = targetHeight ?? bitmap.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Cannot create canvas context.');
      if (options?.background) {
        ctx.fillStyle = options.background;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      const pngBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((nextBlob) => {
          if (!nextBlob) {
            reject(new Error('Failed to encode png.'));
            return;
          }
          resolve(nextBlob);
        }, mimeType, quality);
      });
      return pngBlob;
    } catch {
      // createImageBitmap 对部分 gif/格式兼容性差，回退到 <img> 解码
    }
  }

  const objectUrl = URL.createObjectURL(blob);
  try {
    const image = await loadImageByBlobUrl(objectUrl);
    const canvas = document.createElement('canvas');
    const sourceWidth = image.naturalWidth || image.width || 1;
    const sourceHeight = image.naturalHeight || image.height || 1;
    canvas.width = targetWidth ?? sourceWidth;
    canvas.height = targetHeight ?? sourceHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Cannot create canvas context.');
    if (options?.background) {
      ctx.fillStyle = options.background;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((nextBlob) => {
        if (!nextBlob) {
          reject(new Error('Failed to encode png.'));
          return;
        }
        resolve(nextBlob);
      }, mimeType, quality);
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
};

const normalizeCropProps = (cropProps: any) => ({
  translateX: Number(cropProps?.translateX ?? 0),
  translateY: Number(cropProps?.translateY ?? 0),
  rotation: Number(cropProps?.rotation ?? 0),
  scaleX: Number(cropProps?.scaleX ?? 1),
  scaleY: Number(cropProps?.scaleY ?? 1),
});

const resolvePlatform = (parentId: unknown): any | null => {
  const value = String(parentId ?? '');
  if (value.endsWith('_ios')) return 'ios';
  if (value.endsWith('_android')) return 'android';
  if (value.endsWith('_common')) return 'common';
  return null;
};

const getExportRule = (params: {
  sizeLabel: SizeLabel;
  platform: WidgetPlatform | null;
  type: number;
  layoutType: number;
  mode: WidgetExportMode;
}) => {
  const { sizeLabel, platform, type, layoutType, mode } = params;

  if (platform) {
    const byTypeLayout =
      WIDGET_EXPORT_LAYOUT_FILE_RULES[platform]?.[`${type}_${layoutType}`]?.[sizeLabel]?.[mode];
    if (byTypeLayout) return byTypeLayout;
    const platformRules = WIDGET_EXPORT_FILE_RULES[platform];
    const byLayout = platformRules?.[type]?.[sizeLabel]?.[mode];
    if (byLayout) return byLayout;
  }
  return WIDGET_EXPORT_FILE_RULES.default[sizeLabel][mode];
};

const getNodeSelectorById = (nodeId: string) => {
  if (!nodeId) return '';
  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
    return `.xyflow-stage .react-flow__node[data-id="${CSS.escape(nodeId)}"]`;
  }
  return `.xyflow-stage .react-flow__node[data-id="${nodeId}"]`;
};

const resolveWidgetChildContext = (nodes: FlowNode[], nodeId?: string) => {
  if (!nodeId) {
    return { childNodes: [] as FlowNode[], elementById: new Map<string, HTMLElement>() };
  }
  const childNodes = nodes.filter(
    (node) => node.parentId === nodeId && !(node.data as Record<string, any> | undefined)?.isExtraLarge,
  );
  const elementById = new Map<string, HTMLElement>();
  if (typeof document !== 'undefined') {
    childNodes.forEach((node) => {
      const selector = getNodeSelectorById(String(node.id));
      if (!selector) return;
      const element = document.querySelector(selector) as HTMLElement | null;
      if (element) elementById.set(String(node.id), element);
    });
  }
  return { childNodes, elementById };
};

type ExtraLargeExportContext = {
  rule: ExtraLargeWidgetRule;
  data: Record<string, any>;
  layoutType: number;
  targetElement: HTMLElement;
  frames: string[];
  bgSource: string;
  isDynamic: boolean;
  outputSize: { width: number; height: number };
  pushFile: (filename: string, blob: Blob) => void;
  pushLine: (level: ExportProgressLevel, text: string) => void;
};

const EXTRA_LARGE_STILL_MIME: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
};

const getXlImageSource = (value: unknown) => {
  const source = (value as { source?: unknown } | null | undefined)?.source;
  return typeof source === 'string' ? source : '';
};

const buildExtraLargeSpec = (ctx: ExtraLargeExportContext) => {
  const { rule, data, layoutType, frames, bgSource, isDynamic } = ctx;
  const fallback = { ...rule.defaults, ...(rule.layoutDefaults?.[layoutType] ?? {}) };
  const spec: Record<string, unknown> = {
    version: data.version ?? 0,
    type: data.type,
    layoutType,
    // 背景图按实际格式出包，isGif 要和包里的文件一致
    isGif: bgSource ? isDynamic : Boolean(data.isGif),
  };
  [...(rule.specFields ?? []), ...(rule.layoutSpecFields?.[layoutType] ?? [])].forEach((field) => {
    const value = data[field] ?? fallback[field];
    if (value !== undefined) spec[field] = value;
  });
  if (rule.omitFields?.includes('frames')) spec.frames = frames;
  rule.slots.forEach((slot) => {
    const links = Array.isArray(data[slot.linksField]) ? data[slot.linksField] : [];
    // 标准包里未设置的槽位是 -1
    spec[slot.linksField] = links.map((link: unknown) =>
      link === '' || link === null || link === undefined ? -1 : link,
    );
  });
  return spec;
};

/** 背景图按 crop_props 裁切，静态出 jpg、gif 源出 gif，尺寸随之切换 */
const exportExtraLargeBackground = async (
  ctx: ExtraLargeExportContext,
  image: ExtraLargeWidgetImageRule,
) => {
  const { rule, data, targetElement, bgSource, isDynamic, outputSize, pushFile, pushLine } = ctx;
  const filename = `${rule.dir}/${image.filename}.${isDynamic ? 'gif' : 'jpg'}`;
  if (!bgSource) {
    pushLine('warning', `跳过 ${filename}（未上传背景图）`);
    return;
  }
  const { jpegBlob, gifBlob } = await cropMediaByUrl(bgSource, {
    transform: normalizeCropProps(data.crop_props ?? {}),
    targetElement,
    gifOutputWidth: outputSize.width,
    gifOutputHeight: outputSize.height,
    jpegOutputWidth: outputSize.width,
    jpegOutputHeight: outputSize.height,
    jpegQuality: EXPORT_JPEG_QUALITY,
    outputScale: 1,
    renderScale: 2,
    resizeMode: 'stretch',
    skipJpeg: isDynamic,
  });
  const blob = isDynamic ? gifBlob : jpegBlob;
  if (!blob) {
    pushLine('warning', `跳过 ${filename}（生成失败）`);
    return;
  }
  pushFile(filename, blob);
  pushLine('info', `${filename} ${formatSizeText(outputSize.width, outputSize.height)}`);
};

/** 非背景的单张图，按 exts[0] 定格式 */
const exportExtraLargeImage = async (
  ctx: ExtraLargeExportContext,
  image: ExtraLargeWidgetImageRule,
) => {
  const { rule, data, pushFile, pushLine } = ctx;
  const ext = image.exts[0];
  const filename = `${rule.dir}/${image.filename}.${ext}`;
  const source = getXlImageSource(data[image.field]);
  if (!source) {
    if (image.required) pushLine('warning', `跳过 ${filename}（未上传）`);
    return;
  }
  const size = image.exportStretch ? EXTRA_LARGE_WIDGET_EXPORT_SIZE.static : null;
  try {
    const blob = await toPngBlobFromUrl(source, {
      ...size,
      mimeType: EXTRA_LARGE_STILL_MIME[ext] ?? 'image/png',
      quality: EXPORT_JPEG_QUALITY,
    });
    pushFile(filename, blob);
    pushLine('info', size ? `${filename} ${formatSizeText(size.width, size.height)}` : filename);
  } catch {
    pushLine('warning', `跳过 ${filename}（资源下载失败）`);
  }
};

/** 槽位图按对应 frame 的百分比 × 静态导出尺寸缩放 */
const exportExtraLargeSlots = async (ctx: ExtraLargeExportContext) => {
  const { rule, data, frames, pushFile, pushLine } = ctx;
  const canvas = EXTRA_LARGE_WIDGET_EXPORT_SIZE.static;
  for (const slot of rule.slots) {
    const sources = Array.isArray(data[slot.sourceField]) ? data[slot.sourceField] : [];
    for (let index = 0; index < frames.length; index += 1) {
      const filename = `${rule.dir}/${slot.filename(index)}.${slot.exts[0]}`;
      const linkSource = getXlImageSource(sources[index]);
      if (!linkSource) {
        pushLine('warning', `跳过 ${filename}（未找到 ${slot.sourceField}）`);
        continue;
      }
      const frame = parseExtraLargeWidgetFrame(frames[index]);
      const width = Math.round((frame.width / 100) * canvas.width);
      const height = Math.round((frame.height / 100) * canvas.height);
      try {
        pushFile(filename, await toPngBlobFromUrl(linkSource, { width, height }));
      } catch {
        pushLine('warning', `跳过 ${filename}（资源下载失败）`);
      }
    }
  }
};

/** 逐帧指定轮播下标再截图，避免依赖组件定时器导致漏帧、重复帧 */
const captureExtraLargeCarouselPreview = async (
  ctx: ExtraLargeExportContext,
  frameCount: number,
  outputSize: { width: number; height: number },
) => {
  try {
    return await generateElementPreview(ctx.targetElement, {
      isGif: true,
      fps: 1,
      durationMs: frameCount * 1000,
      frameCount,
      onFrame: (frameIndex) => setWidgetCaptureFrameIndex(frameIndex),
      scale: EXPORT_PREVIEW_SCALE,
      gifQuality: EXPORT_GIF_QUALITY,
      outputWidth: outputSize.width,
      outputHeight: outputSize.height,
    });
  } finally {
    setWidgetCaptureFrameIndex(null);
  }
};

const captureExtraLargeBackgroundPreview = async (ctx: ExtraLargeExportContext) => {
  const { targetElement, bgSource, isDynamic, outputSize } = ctx;
  const placeholders = Array.from(
    targetElement.querySelectorAll<HTMLElement>('[data-xl-placeholder]'),
  );
  placeholders.forEach((element) => {
    element.style.visibility = 'hidden';
  });
  try {
    return await generateElementPreview(targetElement, {
      isGif: isDynamic,
      sourceUrl: bgSource,
      scale: EXPORT_PREVIEW_SCALE,
      jpegQuality: EXPORT_JPEG_QUALITY,
      gifQuality: EXPORT_GIF_QUALITY,
      outputWidth: outputSize.width,
      outputHeight: outputSize.height,
      alignSourceGifTiming: true,
      gifExactCaptureScale: true,
    });
  } finally {
    placeholders.forEach((element) => {
      element.style.visibility = '';
    });
  }
};

const exportExtraLargePreview = async (ctx: ExtraLargeExportContext) => {
  const { rule, data, layoutType, bgSource, isDynamic, outputSize, pushFile, pushLine } = ctx;
  const frameFields = rule.layoutPreviewFrameFields?.[layoutType];
  const isCarousel = Boolean(frameFields);
  const previewName = `${rule.dir}/preview.${isCarousel || isDynamic ? 'gif' : 'jpg'}`;
  // 轮播 preview 总是 gif，按 gif 包尺寸导出；outputSize 只看背景图格式，没有背景时会落到静态尺寸
  const previewSize = isCarousel ? EXTRA_LARGE_WIDGET_EXPORT_SIZE.dynamic : outputSize;
  let previewBlob: Blob | null = null;
  if (frameFields) {
    const frameCount = frameFields.filter((field) => getXlImageSource(data[field])).length;
    if (!frameCount) {
      pushLine('warning', `跳过 ${previewName}（未上传轮播图）`);
      return;
    }
    previewBlob = await captureExtraLargeCarouselPreview(ctx, frameCount, previewSize);
  } else {
    if (!bgSource) {
      pushLine('warning', `跳过 ${rule.dir}/preview（未上传背景图）`);
      return;
    }
    previewBlob = await captureExtraLargeBackgroundPreview(ctx);
  }
  if (previewBlob) {
    pushFile(previewName, previewBlob);
    pushLine('info', `${previewName} ${formatSizeText(previewSize.width, previewSize.height)}`);
  }
};

/**
 * 导出 platform_group 下的 XL 节点，按 EXTRA_LARGE_WIDGET_RULES 写进规则里的 XL 子目录：
 * spec、单张图（含背景）、槽位图、preview。新增 XL 类型只需补规则。
 */
const collectExtraLargeWidgetFiles = async (
  nodes: FlowNode[],
  platformGroupId: string,
  widgetType: number,
  pushFile: (filename: string, blob: Blob) => void,
  pushLine: (level: ExportProgressLevel, text: string) => void,
) => {
  const xlNode = nodes.find(
    (node) =>
      node.parentId === platformGroupId &&
      Boolean((node.data as Record<string, any> | undefined)?.isExtraLarge),
  );
  if (!xlNode) return;
  const selector = getNodeSelectorById(String(xlNode.id));
  const targetElement = selector
    ? (document.querySelector(selector) as HTMLElement | null)
    : null;
  if (!targetElement) {
    pushLine('warning', `跳过 XL（画布上未找到 XL 节点）`);
    return;
  }
  /** 手办架整图没有导出规则，单独处理 */
  if (widgetType === 0) {
    const data = (xlNode.data ?? {}) as Record<string, any>;
    const layoutType = Number(data.layoutType ?? 0);
    const rule = FIGURE_SHELF_XL_RULES;
    pushFile(`extra_large_widget_spec.json`, new Blob([JSON.stringify({
      version: 0,
      type: 0,
      layoutType,
      frames: getExtraLargeWidgetFrames(19, layoutType),
      angles: data.angles,
    }, null, 2)], { type: 'application/json' }));
    const slots = rule.slots[layoutType];
    if (!slots) {
      pushLine('warning', `跳过 ${rule.dir}（未找到 slots）`);
      return;
    }
    const icons = Array.isArray(data.elwFigureIconSource) ? data.elwFigureIconSource : [];
    for (let index = 0; index < icons.length; index += 1) {
      const filename = `elw_figure_icon_${index + 1}.png`;
      const source = getXlImageSource(icons[index]);
      if (!source) {
        pushLine('warning', `跳过 ${filename}（未找到 elwFigureIconSource）`);
        continue;
      }
      try {
        const blob = await toPngBlobFromUrl(source, {
          ...slots?.[index],
          mimeType: 'image/png',
          quality: EXPORT_JPEG_QUALITY,
        });
        pushFile(filename, blob);
      } catch {
        pushLine('warning', `跳过 ${filename}（资源下载失败）`);
      }
    }
    if (!rule.images) {
      pushLine('warning', `跳过 ${rule.dir}（未找到 images）`);
      return;
    }
    for (const image of rule.images) {
      const filename = `${image.filename}.png`;
      const source = getXlImageSource(data[image.field]);
      if (!source) {
        if (image.required) pushLine('warning', `跳过 ${filename}（未上传）`);
        continue;
      }
      try {
        const blob = await toPngBlobFromUrl(source, {
          ...image.size?.[layoutType],
          mimeType: 'image/png',
          quality: EXPORT_JPEG_QUALITY,
        });
        pushFile(filename, blob);
      } catch {
        pushLine('warning', `跳过 ${filename}（资源下载失败）`);
      }
    }
    const preview = rule.preview[layoutType];
    if (!preview) {
      pushLine('warning', `跳过 ${rule.dir}（未找到 preview）`);
      return;
    }
    const previewBlob = await generateElementPreview(targetElement, {
      isGif: false,
      imageFormat: 'png',
      scale: EXPORT_PREVIEW_SCALE,
      jpegQuality: EXPORT_JPEG_QUALITY,
      gifQuality: EXPORT_GIF_QUALITY,
      outputWidth: preview.width,
      outputHeight: preview.height,
      alignSourceGifTiming: true,
      gifExactCaptureScale: true,
    });
    pushFile(`preview.png`, previewBlob);
    return;
  }
  // 其他 XL 类型
  const rule = getExtraLargeWidgetRule(widgetType);
  if (!rule) {
    pushLine('warning', `跳过 XL（type=${widgetType} 没有导出规则）`);
    return;
  }
  pushLine('info', `开始处理 ${rule.dir}...`);
  const data = (xlNode.data ?? {}) as Record<string, any>;
  const layoutType = Number(data.layoutType ?? 0);
  const images = [...rule.images, ...(rule.layoutImages?.[layoutType] ?? [])];
  const background = images.find((image) => image.isBackground);
  const bgSource = background ? getXlImageSource(data[background.field]) : '';
  const isDynamic = isGifSource(bgSource);
  if (bgSource && Boolean(data.isGif) !== isDynamic) {
    pushLine('warning', `${rule.dir} 的 isGif 与背景图格式不一致，按背景图${isDynamic ? '（gif）' : '（静态）'}导出`);
  }
  const ctx: ExtraLargeExportContext = {
    rule,
    data,
    layoutType,
    targetElement,
    frames: getExtraLargeWidgetFrames(widgetType, layoutType),
    bgSource,
    isDynamic,
    outputSize: isDynamic
      ? EXTRA_LARGE_WIDGET_EXPORT_SIZE.dynamic
      : EXTRA_LARGE_WIDGET_EXPORT_SIZE.static,
    pushFile,
    pushLine,
  };

  pushFile(
    `${rule.dir}/${rule.specFile}`,
    new Blob([JSON.stringify(buildExtraLargeSpec(ctx), null, 2)], { type: 'application/json' }),
  );
  for (const image of images) {
    if (image.isBackground) await exportExtraLargeBackground(ctx, image);
    else await exportExtraLargeImage(ctx, image);
  }
  await exportExtraLargeSlots(ctx);
  await exportExtraLargePreview(ctx);
};

/**
 * 收集 Widget 可导出资源（不打包、不下载）。
 * nodeId 应为 platform_group（与单品导出一致）。
 * includeExtraLarge：是否带上 extra_large_widget/；主题导出的多组件命名规则未定，暂不带。
 */
export const collectWidgetExportFiles = async (
  nodes: FlowNode[],
  nodeId?: string,
  options?: ExportBundleOptions,
  extra?: { includeExtraLarge?: boolean },
): Promise<WidgetExportFile[] | null> => {
  const pushLine = (level: ExportProgressLevel, text: string) => {
    options?.onProgressLine?.({ level, text });
  };

  const { childNodes, elementById } = resolveWidgetChildContext(nodes, nodeId);
  // 手办架只有 XL。这里的 childNodes 不含 XL，子节点为空是正常的，仅这种单组件导出放行。
  const hasExtraLargeOnly = Boolean(
    extra?.includeExtraLarge &&
    nodeId &&
    !childNodes.length &&
    nodes.some(
      (node) =>
        node.parentId === nodeId &&
        Boolean((node.data as Record<string, any> | undefined)?.isExtraLarge),
    ),
  );
  if ((!childNodes.length || !elementById.size) && !hasExtraLargeOnly) {
    pushLine('warning', '未获取到可导出的子节点');
    options?.onWarning?.('未获取到可导出的子节点');
    return null;
  }

  pushLine('info', '开始收集 Widget 资源...');
  const files: WidgetExportFile[] = [];
  const pushFile = (filename: string, blob: Blob) => {
    files.push({ filename, blob });
    pushLine('success', `生成 ${filename}`);
  };

  const selectedNode = nodes.find(
    (node) => String(node.id) === String(nodeId),
  );
  const selectedNodeData = ((selectedNode?.data as Record<
    string,
    unknown
  > | null) ?? {}) as Record<string, unknown>;
  const childConfigs = childNodes
    .map((node: any) => ({ ...(node?.data ?? {}) }))
    .filter((config) => Object.keys(config).length > 0)
    .sort((a: any, b: any) => Number(a?.size ?? 0) - Number(b?.size ?? 0));
  const widgetsSpec = renameIsGifKeyForWeatherLayout2(
    sanitizeWidgetsSpec({
      ...selectedNodeData,
      sizes: childConfigs,
    }),
  );
  const type: any = selectedNodeData ? selectedNodeData.type : 1;
  if (childNodes.length > 0) {
    pushFile(
      'widgets_spec.json',
      new Blob([JSON.stringify(widgetsSpec, null, 2)], {
        type: 'application/json',
      }),
    );
  }

  const weatherImageEntries = [
    { key: 'cloud', source: (selectedNodeData as any)?.imageCloud?.source },
    { key: 'rain', source: (selectedNodeData as any)?.imageRain?.source },
    { key: 'snow', source: (selectedNodeData as any)?.imageSnow?.source },
    { key: 'sun', source: (selectedNodeData as any)?.imageSun?.source },
    { key: 'thunder', source: (selectedNodeData as any)?.imageThunder?.source },
    { key: 'wind', source: (selectedNodeData as any)?.imageWind?.source },
  ];
  for (let imageIndex = 0; imageIndex < weatherImageEntries.length; imageIndex += 1) {
    const { key, source: imageSource } = weatherImageEntries[imageIndex];
    if (!imageSource || typeof imageSource !== 'string') continue;
    const filename = `image_${key}.png`;
    try {
      const imageBlob = await toPngBlobFromUrl(imageSource);
      pushFile(filename, imageBlob);
    } catch {
      pushLine('warning', `跳过 ${filename}（资源下载失败）`);
    }
  }

  const clockImageEntries = [
    { key: 'minute_clock', source: (selectedNodeData as any)?.minuteClock?.source },
    { key: 'hour_clock', source: (selectedNodeData as any)?.hourClock?.source },
    { key: 'dot_clock', source: (selectedNodeData as any)?.dotClock?.source },
    { key: 'dial_large_clock', source: (selectedNodeData as any)?.dialLargeClock?.source },
    { key: 'dial_small_clock', source: (selectedNodeData as any)?.dialSmallClock?.source },
  ];
  for (let imageIndex = 0; imageIndex < clockImageEntries.length; imageIndex += 1) {
    const { key, source: imageSource } = clockImageEntries[imageIndex];
    if (!imageSource || typeof imageSource !== 'string') continue;
    const filename = `widgets_${key}.png`;
    try {
      const imageBlob = await toPngBlobFromUrl(imageSource);
      pushFile(filename, imageBlob);
    } catch {
      pushLine('warning', `跳过 ${filename}（资源下载失败）`);
    }
  }

  const pngWidgetTypes = [17];
  const musicPlayerSourceSizeMap: any = {
    2: { width: 220, height: 220 },
    3: { width: 268, height: 268 },
  };
  const timeStillExt = pngWidgetTypes.includes(Number(type)) ? 'png' : 'jpg';
  for (let index = 0; index < childNodes.length; index += 1) {
    const childNode = childNodes[index] as any;
    const childNodeId = String(childNode?.id ?? '');
    const targetElement = elementById.get(childNodeId) ?? null;
    if (!targetElement) continue;

    const data = (childNode?.data ?? {}) as any;
    const source = data?.source;
    const batteryEntries = [
      { key: 'battery_20', source: data?.battery_20?.source },
      { key: 'battery_40', source: data?.battery_40?.source },
      { key: 'battery_60', source: data?.battery_60?.source },
      { key: 'battery_80', source: data?.battery_80?.source },
      { key: 'battery_100', source: data?.battery_100?.source },
    ].filter((item) => typeof item.source === 'string' && item.source);
    const batterySources = batteryEntries.map((item) => item.source as string);
    const isDynamic =
      Boolean(data?.firstImageAnimation) ||
      Boolean(data?.secondImageAnimation) ||
      isGifSource(source);
    // 存在交替动画时，preview 必须完整覆盖一轮交替，否则采样窗口由截图快慢决定、可能只拍到一层。
    // 但背景或任一动画层是 GIF 时会走「按源 GIF 时间轴采样」的分支，那条分支的节奏由源 GIF 决定，不能覆盖。
    const alternateCycleMs = resolveAlternateAnimationCycleMs(data);
    const hasGifLayer = [
      source,
      data?.firstImageAnimation?.source,
      data?.secondImageAnimation?.source,
      data?.thirdImageAnimation?.source,
      data?.fourthImageAnimation?.source,
    ].some((item) => isGifSource(String(item ?? '')));
    const shouldPaceToAlternateCycle = alternateCycleMs > 0 && !hasGifLayer;

    const sizeNumber = Number(data?.size ?? 0);
    const sizeLabel =
      SIZE_LABEL_MAP[sizeNumber] ?? `size_${sizeNumber || index + 1}`;
    const platform = resolvePlatform(childNode?.parentId);
    const type = Number(selectedNodeData?.type ?? 0);
    const fixedRule = SIZE_LABEL_MAP[sizeNumber]
      ? getExportRule({
          sizeLabel: SIZE_LABEL_MAP[sizeNumber],
          platform,
          type,
          layoutType: Number(data?.layoutType ?? 0),
          mode: (selectedNodeData?.isGif || data?.isGif || ((type === 1 ||  type === 2) && isDynamic)) ? 'dynamic' : 'static',
        })
      : null;
    const sizeConfig = getSizeConfig(sizeNumber);
    const timejpgWidth = fixedRule?.timejpg.width ?? sizeConfig.width;
    const timejpgHeight = fixedRule?.timejpg.height ?? sizeConfig.height;
    const timegifWidth = fixedRule?.timegif.width ?? sizeConfig.width;
    const timegifHeight = fixedRule?.timegif.height ?? sizeConfig.height;
    const previewWidth = fixedRule?.preview.width ?? sizeConfig.width;
    const previewHeight = fixedRule?.preview.height ?? sizeConfig.height;
    // 电量档位图（Battery Layout 0）与主图 timejpg 不同尺寸，未单独配置时沿用 timejpg
    const batteryjpgWidth = fixedRule?.batteryjpg?.width ?? timejpgWidth;
    const batteryjpgHeight = fixedRule?.batteryjpg?.height ?? timejpgHeight;
    const normalizedCropProps = normalizeCropProps(data?.crop_props ?? {});
    pushLine('info', `开始处理 widgets_${sizeLabel}...`);

    // Battery Layout 1 和 Layout 2 的 gif 主图只输出 gif，不额外产出首帧 jpg
    const isBatteryGifOnlySource =
      type === 5 &&
      (Number(data?.layoutType) === 2 || Number(data?.layoutType) === 1) &&
      isGifSource(String(source ?? ''));
    const skipTimeJpg =
      shouldSkipWidgetTimeJpg(type) || isBatteryGifOnlySource;
    const { jpegBlob, gifBlob } = await cropMediaByUrl(source, {
      transform: normalizedCropProps,
      targetElement,
      gifOutputWidth: timegifWidth,
      gifOutputHeight: timegifHeight,
      jpegOutputWidth: timejpgWidth,
      jpegOutputHeight: timejpgHeight,
      jpegQuality: EXPORT_JPEG_QUALITY,
      outputScale: 1,
      renderScale: 2,
      resizeMode: 'stretch',
      skipJpeg: skipTimeJpg,
      stillMimeType: pngWidgetTypes.includes(type) ? 'image/png' : 'image/jpeg',
    });
    if (!jpegBlob && !gifBlob) {
      pushLine(
        'warning',
        skipTimeJpg && source
          ? `跳过 ${sizeLabel} 主图（该类型不导出 jpg）`
          : `跳过 ${sizeLabel} 主图（未找到 source）`,
      );
    } else {
      const expectedFilename = `widgets_${sizeLabel}_${SOURCENAME_TYPE_WIDGET_MAP[type] || TYPE_WIDGET_MAP[type]}`;
      if (jpegBlob) {
        pushFile(`${expectedFilename}.${timeStillExt}`, jpegBlob);
        pushLine(
          'info',
          `${expectedFilename}.${timeStillExt} ${formatSizeText(timejpgWidth, timejpgHeight)}`,
        );
      }
      if (gifBlob) {
        pushFile(`${expectedFilename}.gif`, gifBlob);
        pushLine(
          'info',
          `${expectedFilename}.gif ${formatSizeText(timegifWidth, timegifHeight)}`,
        );
      }
    }

    // 充电图与主图共用 crop_props 和导出尺寸；gif 源保留 gif，其余一律输出 jpg
    const chargeSource = data?.charge_source;
    if (typeof chargeSource === 'string' && chargeSource) {
      const chargeIsGif = isGifSource(chargeSource);
      const chargeWidth = chargeIsGif ? timegifWidth : timejpgWidth;
      const chargeHeight = chargeIsGif ? timegifHeight : timejpgHeight;
      const chargeFilename = `widgets_${sizeLabel}_charge.${chargeIsGif ? 'gif' : 'jpg'}`;
      try {
        const chargeResult = await cropMediaByUrl(chargeSource, {
          transform: normalizedCropProps,
          targetElement,
          gifOutputWidth: timegifWidth,
          gifOutputHeight: timegifHeight,
          jpegOutputWidth: timejpgWidth,
          jpegOutputHeight: timejpgHeight,
          jpegQuality: EXPORT_JPEG_QUALITY,
          outputScale: 1,
          renderScale: 2,
          resizeMode: 'stretch',
          skipJpeg: chargeIsGif,
        });
        const chargeBlob = chargeIsGif
          ? chargeResult.gifBlob
          : chargeResult.jpegBlob;
        if (chargeBlob) {
          pushFile(chargeFilename, chargeBlob);
          pushLine(
            'info',
            `${chargeFilename} ${formatSizeText(chargeWidth, chargeHeight)}`,
          );
        } else {
          pushLine('warning', `跳过 ${chargeFilename}（生成失败）`);
        }
      } catch {
        pushLine('warning', `跳过 ${chargeFilename}（资源下载失败）`);
      }
    }

    if (source) {
      // 配了充电图时组件会交替背景，preview 只录主图：先接管组件停掉交替，截完再交还
      const shouldFreezeAlternateBackground = Boolean(data?.charge_source);
      let previewBlob: Blob | null = null;
      try {
        if (shouldFreezeAlternateBackground) {
          setWidgetCaptureFrameIndex(0);
          // 等 React 提交并绘制，避免首帧仍停在充电图上。
          // 标签页不可见时 rAF 不会触发，用超时兜底，否则导出会永久卡在这里。
          await new Promise<void>((resolve) => {
            const timer = window.setTimeout(resolve, 100);
            window.requestAnimationFrame(() => {
              window.requestAnimationFrame(() => {
                window.clearTimeout(timer);
                resolve();
              });
            });
          });
        }
        previewBlob = await generateElementPreview(targetElement, {
          isGif: isDynamic,
          sourceUrl: source,
          scale: EXPORT_PREVIEW_SCALE,
          jpegQuality: EXPORT_JPEG_QUALITY,
          gifQuality: EXPORT_GIF_QUALITY,
          outputWidth: previewWidth,
          outputHeight: previewHeight,
          // preview 的帧数与播放速度必须和源 GIF 一致，不接受固定 fps 重采样后的截断
          alignSourceGifTiming: true,
          // 按输出尺寸直接截图，省掉 3 倍超采样再缩回的插值，体积和耗时都会明显下降
          gifExactCaptureScale: true,
          ...(shouldPaceToAlternateCycle
            ? { durationMs: alternateCycleMs, paceSampling: true }
            : {}),
        });
      } finally {
        if (shouldFreezeAlternateBackground) {
          setWidgetCaptureFrameIndex(null);
        }
      }
      if (previewBlob) {
        const previewName = `widgets_${sizeLabel}_preview.${isDynamic ? 'gif' : 'jpg'}`;
        pushFile(previewName, previewBlob);
        pushLine(
          'info',
          `${previewName} ${formatSizeText(previewWidth, previewHeight)}`,
        );
      }
    }

    if (batterySources.length) {
      // 逐帧指定电量档位再截图，避免依赖组件自身定时器导致漏帧、重复帧
      let previewBlob: Blob | null = null;
      try {
        previewBlob = await generateElementPreview(targetElement, {
          isGif: true,
          fps: 1,
          durationMs: batterySources.length * 1000,
          frameCount: batterySources.length,
          onFrame: (frameIndex) => setWidgetCaptureFrameIndex(frameIndex),
          scale: EXPORT_PREVIEW_SCALE,
          gifQuality: EXPORT_GIF_QUALITY,
          outputWidth: previewWidth,
          outputHeight: previewHeight,
        });
      } finally {
        setWidgetCaptureFrameIndex(null);
      }
      if (previewBlob) {
        pushFile(`widgets_${sizeLabel}_preview.gif`, previewBlob);
        pushLine(
          'info',
          `widgets_${sizeLabel}_preview.gif ${formatSizeText(previewWidth, previewHeight)}`,
        );
      }
      const promislist = batteryEntries.map((bs: any) => {
        return toPngBlobFromUrl(bs.source, {
          width: batteryjpgWidth,
          height: batteryjpgHeight,
          mimeType: 'image/jpeg',
        }).then((jpegBlob) => {
          if (!jpegBlob) return;
          const expectedFilename = `widgets_${sizeLabel}_${bs.key}`;
          pushFile(`${expectedFilename}.jpg`, jpegBlob);
          pushLine(
            'info',
            `${expectedFilename}.jpg ${formatSizeText(batteryjpgWidth, batteryjpgHeight)}`,
          );
        });
      });
      await Promise.all(promislist);
    }

    const firstAnimationSource = data?.firstImageAnimation?.source;
    if (firstAnimationSource) {
      const firstAnimationBlob = await toPngBlobFromUrl(firstAnimationSource);
      pushFile(`widgets_${sizeLabel}_animation_first.png`, firstAnimationBlob);
    }

    const secondAnimationSource = data?.secondImageAnimation?.source;
    if (secondAnimationSource) {
      const secondAnimationBlob = await toPngBlobFromUrl(secondAnimationSource);
      pushFile(`widgets_${sizeLabel}_animation_second.png`, secondAnimationBlob);
    }

    const thirdImageAnimationSource = data?.thirdImageAnimation?.source;
    if (thirdImageAnimationSource) {
      const thirdAnimationBlob = await toPngBlobFromUrl(thirdImageAnimationSource);
      pushFile(`widgets_${sizeLabel}_animation_third.png`, thirdAnimationBlob);
    }

    const fourthImageAnimationSource = data?.fourthImageAnimation?.source;
    if (fourthImageAnimationSource) {
      const fourthAnimationBlob = await toPngBlobFromUrl(fourthImageAnimationSource);
      pushFile(`widgets_${sizeLabel}_animation_fourth.png`, fourthAnimationBlob);
    }

    const musicPlayerSource = data?.player?.source;
    if (musicPlayerSource) {
      const wh = musicPlayerSourceSizeMap[sizeNumber] || {};
      const musicPlayerBlob = await toPngBlobFromUrl(musicPlayerSource, wh);
      pushFile(`widgets_${sizeLabel}_music_player.png`, musicPlayerBlob);
    }
    if (Array.isArray(data?.appLinks) && data?.appLinksSource) {
      const appLinksSource = Array.isArray(data?.appLinksSource)
        ? data.appLinksSource
        : [];
      for (let appLinkIndex = 0; appLinkIndex < data.appLinks.length; appLinkIndex += 1) {
        const linkSource = appLinksSource[appLinkIndex]?.source;
        const linkExt = getAppLinkImageExt(type, data?.layoutType, sizeNumber);
        const filename = `link${sizeLabel}_${appLinkIndex + 1}.${linkExt}`;
        if (!linkSource || typeof linkSource !== 'string') {
          pushLine('warning', `跳过 ${filename}（未找到 appLinksSource）`);
          continue;
        }
        try {
          const linkBlob = await toPngBlobFromUrl(
            linkSource,
            linkExt === 'jpg'
              ? {
                  mimeType: 'image/jpeg',
                  quality: EXPORT_JPEG_QUALITY,
                  background: LINK_IMAGE_BACKGROUND,
                }
              : undefined,
          );
          pushFile(filename, linkBlob);
        } catch {
          pushLine('warning', `跳过 ${filename}（资源下载失败）`);
        }
      }
    }
  }

  if (extra?.includeExtraLarge && nodeId) {
    await collectExtraLargeWidgetFiles(
      nodes,
      String(nodeId),
      Number(selectedNodeData?.type ?? 0),
      pushFile,
      pushLine,
    );
  }

  if (!files.length || (files.length === 1 && files[0].filename === 'widgets_spec.json')) {
    pushLine('warning', '没有可导出的文件');
    options?.onWarning?.('没有可导出的文件');
    return [];
  }

  pushLine('success', `Widget 资源收集完成，共 ${files.length} 个文件`);
  return files;
};

export const useWidgetExportBundle = (nodeId?: string) => {
  const nodes = useEditorNodes();
  const { elements, childNodes } = useNodeChildElements(nodeId);
  const [exporting, setExporting] = useState(false);

  const exportBundle = useCallback(async (options?: ExportBundleOptions) => {
    const pushLine = (level: ExportProgressLevel, text: string) => {
      options?.onProgressLine?.({ level, text });
    };

    if (!childNodes.length || !elements.length) {
      pushLine('warning', '未获取到可导出的子节点');
      options?.onWarning?.('未获取到可导出的子节点');
      return;
    }
    if (exporting) return;

    setExporting(true);
    try {
      const files = await collectWidgetExportFiles(nodes, nodeId, options, {
        includeExtraLarge: true,
      });
      if (!files?.length) return;

      pushLine('info', '正在打包 zip...');
      const zip = new JSZip();
      for (const file of files) {
        zip.file(file.filename, file.blob);
      }
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      downloadBlob(zipBlob, `widgets-export-${Date.now()}.zip`);
      pushLine('success', '导出完成');
      options?.onSuccess?.('压缩包已下载');
    } catch (error) {
      console.warn('[useWidgetExportBundle] export failed:', error);
      pushLine('error', '导出失败');
      options?.onError?.('导出失败');
    } finally {
      setExporting(false);
    }
  }, [childNodes, elements, exporting, nodeId, nodes]);

  return {
    exporting,
    exportBundle,
  };
};

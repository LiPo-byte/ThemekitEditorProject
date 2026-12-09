import { useEditorNodes } from '../context';
import { useState, useCallback } from 'react';
import type { Node as FlowNode } from '@xyflow/react';
import JSZip from 'jszip';
import {
  buildStatusBarConfigJson,
  type StatusBarAsset,
} from '../components/status_bar/util';
import {
  fetchSourceBlob,
  findRootGroupNode,
  type ExportBundleOptions,
  type ExportProgressLevel,
} from './exportBundleShared';
import { summarize } from './useControlCenterExportBundle';
import { decodeImageBlob } from './useLockpackExportBundle';

export const STATUS_BAR_SPEC_FILE = 'status_bar_spec.json';
const EXPORT_JPEG_QUALITY = 1;
/** jpg 没有透明通道，png 转 jpg 时透明处填白，否则会变黑 */
const JPEG_BACKGROUND = '#ffffff';

const IMAGE_MIME_BY_EXT: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
};

type StatusBarExportFile = {
  filename: string;
  blob: Blob;
};

const getNodeData = (node?: FlowNode | null) =>
  ((node?.data as Record<string, any> | undefined) ?? {}) as Record<
    string,
    any
  >;

/** 字段跟模板走：pag 在 pagsource，ttf 在 fontsource，图片在 source */
const getAssetSource = (asset: StatusBarAsset) => {
  if (asset.ext === 'pag') return asset.pagsource;
  if (asset.ext === 'ttf') return asset.fontsource;
  return asset.source;
};

/**
 * 包内文件名后缀是固定的（wallpaper.jpg / wifi.png），用户上传的可能是别的格式，
 * 原样透传会出现内容是 png 的 wallpaper.jpg，这里按后缀重新编码。
 */
const encodeImage = async (
  blob: Blob,
  ext: string,
): Promise<{ blob: Blob; width: number; height: number } | null> => {
  const decoded = await decodeImageBlob(blob);
  if (!decoded) return null;
  try {
    const { width, height } = decoded;
    const mime = IMAGE_MIME_BY_EXT[ext];
    if (!mime || blob.type === mime) return { blob, width, height };

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    if (mime === 'image/jpeg') {
      ctx.fillStyle = JPEG_BACKGROUND;
      ctx.fillRect(0, 0, width, height);
    }
    ctx.drawImage(decoded.source, 0, 0);
    const encoded = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob(resolve, mime, EXPORT_JPEG_QUALITY);
    });
    return encoded ? { blob: encoded, width, height } : null;
  } finally {
    decoded.release();
  }
};

const collectStatusBarExportFiles = async (
  nodes: FlowNode[],
  nodeId?: string,
  options?: ExportBundleOptions,
): Promise<StatusBarExportFile[] | null> => {
  const pushLine = (level: ExportProgressLevel, text: string) => {
    options?.onProgressLine?.({ level, text });
  };
  const warn = (text: string) => {
    pushLine('warning', text);
    options?.onWarning?.(text);
  };

  const rootNode = findRootGroupNode(nodes, nodeId);
  const rootData = getNodeData(rootNode);
  if (!rootNode || rootData.category !== 'status_bar') {
    warn('当前选中节点不属于 Status Bar');
    return null;
  }
  pushLine('info', '开始收集 Status Bar 资源...');

  // 画布节点 → config 的逻辑在 util 里，导出直接用它的产物，避免两份口径
  const config = buildStatusBarConfigJson(rootNode, nodes);
  const assets = Object.entries(
    (config.assets ?? {}) as Record<string, StatusBarAsset>,
  );

  const missing: string[] = [];
  const failed: string[] = [];
  const sizeIssues: string[] = [];

  const results = await Promise.all(
    assets.map(async ([key, asset]): Promise<StatusBarExportFile | null> => {
      const ext = asset.ext ?? '';
      const filename = `${key}.${ext}`;
      const source = getAssetSource(asset);
      if (!source) {
        missing.push(filename);
        return null;
      }
      const blob = await fetchSourceBlob(source);
      if (!blob) {
        failed.push(filename);
        return null;
      }
      if (ext === 'pag' || ext === 'ttf') return { filename, blob };

      const image = await encodeImage(blob, ext);
      if (!image) {
        failed.push(filename);
        return null;
      }
      if (
        asset.width &&
        asset.height &&
        (image.width !== asset.width || image.height !== asset.height)
      ) {
        sizeIssues.push(
          `${filename}（${image.width}×${image.height}，应为 ${asset.width}×${asset.height}）`,
        );
      }
      return { filename, blob: image.blob };
    }),
  );
  const files = results.filter(
    (file): file is StatusBarExportFile => file !== null,
  );

  if (failed.length) {
    pushLine('warning', `${failed.length} 个文件下载或转码失败：${summarize(failed)}`);
  }
  if (sizeIssues.length) {
    pushLine('warning', `${sizeIssues.length} 个素材尺寸不符：${summarize(sizeIssues)}`);
  }
  if (!files.length) {
    warn('没有可导出的素材，请先上传 Status Bar 素材');
    return null;
  }
  pushLine('success', `取回 ${files.length} 个素材`);

  const spec = (config.spec ?? {}) as Record<string, unknown>;
  const emptySpecKeys = Object.keys(spec).filter(
    (key) => spec[key] === undefined || spec[key] === null || spec[key] === '',
  );
  if (emptySpecKeys.length) {
    pushLine(
      'warning',
      `${STATUS_BAR_SPEC_FILE} 有 ${emptySpecKeys.length} 个字段为空：${summarize(emptySpecKeys)}`,
    );
  }
  files.push({
    filename: STATUS_BAR_SPEC_FILE,
    blob: new Blob([JSON.stringify(spec, null, 2)], {
      type: 'application/json',
    }),
  });
  pushLine('success', `生成 ${STATUS_BAR_SPEC_FILE}`);

  // 缺图时仍然让用户拿到包去补，只给出警告
  if (missing.length) {
    warn(`缺少 ${missing.length} 个素材：${summarize(missing)}`);
  }

  pushLine('success', `Status Bar 资源收集完成，共 ${files.length} 个文件`);
  return files;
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

export const useStatusBarExportBundle = (nodeId?: string) => {
  const nodes = useEditorNodes();
  const [exporting, setExporting] = useState(false);
  const exportBundle = useCallback(
    async (options?: ExportBundleOptions) => {
      const pushLine = (level: ExportProgressLevel, text: string) => {
        options?.onProgressLine?.({ level, text });
      };

      if (exporting) return;

      setExporting(true);
      try {
        const files = await collectStatusBarExportFiles(
          nodes,
          nodeId,
          options,
        );
        if (!files) return;
        pushLine('info', '正在打包 zip...');
        const zip = new JSZip();
        for (const file of files) {
          zip.file(file.filename, file.blob);
        }
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        downloadBlob(zipBlob, `status-bar-export-${Date.now()}.zip`);
        pushLine('success', '导出完成');
        options?.onSuccess?.('Status Bar 压缩包已下载');
      } catch (error) {
        console.warn('[useStatusBarExportBundle] export failed:', error);
        pushLine('error', '导出失败');
        options?.onError?.('导出失败');
      } finally {
        setExporting(false);
      }
    },
    [exporting, nodeId, nodes],
  );

  return {
    exporting,
    exportBundle,
  };
};

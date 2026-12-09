import { useCallback, useMemo } from 'react';
import { useEditorFitView, useEditorNodes } from '../context';
import {
  resolveExportCategory,
  waitForExportViewportReady,
  type ExportBundleApi,
  type ExportBundleOptions,
} from './exportBundleShared';
import { useWidgetExportBundle } from './useWidgetExportBundle';
import { useLockWidgetExportBundle } from './useLockWidgetExportBundle';
import { useIconPackExportBundle } from './useIconPackExportBundle';
import { useWallpaperExportBundle } from './useWallpaperExportBundle';
import { useThemeExportBundle } from './useThemeExportBundle';
import { useLockpackExportBundle } from './useLockpackExportBundle';
import { useStickerExportBundle } from './useStickerExportBundle';
import { useChargingAnimationExportBundle } from './useChargingAnimationExportBundle';
import { useWatchFaceExportBundle } from './useWatchFaceExportBundle';
import { useControlCenterExportBundle } from './useControlCenterExportBundle';
import { useStatusBarExportBundle } from './useStatusBarExportBundle';

const DEFAULT_EXPORT_CATEGORY = 'widget';

/**
 * 统一导出入口：根据选中节点所属根 category 分发到对应导出器。
 * ActionPopover 等调用方只依赖本 hook，不必写死类型分支。
 *
 * 新增类型：
 * 1. 实现 useXxxExportBundle
 * 2. 下方无条件调用该 hook（React hooks 规则）
 * 3. 写入 byCategory
 */
export const useExportBundle = (nodeId?: string): ExportBundleApi & {
  category: string;
} => {
  const nodes = useEditorNodes();
  const fitView = useEditorFitView();
  const category = useMemo(
    () => resolveExportCategory(nodes, nodeId),
    [nodes, nodeId],
  );

  // 必须无条件调用所有已注册 hook（React hooks 规则）
  const widgetExport = useWidgetExportBundle(
    category === 'widget' ? nodeId : undefined,
  );
  const lockWidgetExport = useLockWidgetExportBundle(
    category === 'lockwidget' ? nodeId : undefined,
  );
  const iconPackExport = useIconPackExportBundle(
    category === 'iconpack' ? nodeId : undefined,
  );
  const wallpaperExport = useWallpaperExportBundle(
    category === 'wallpaper' ? nodeId : undefined,
  );
  const themeExport = useThemeExportBundle(
    category === 'theme' ? nodeId : undefined,
  );
  const lockpackExport = useLockpackExportBundle(
    category === 'lockpack' ? nodeId : undefined,
  );
  const stickerExport = useStickerExportBundle(
    category === 'sticker' ? nodeId : undefined,
  );
  const chargingAnimationExport = useChargingAnimationExportBundle(
    category === 'charging_animation' ? nodeId : undefined,
  );
  const watchFaceExport = useWatchFaceExportBundle(
    category === 'watchface' ? nodeId : undefined,
  );
  const controlCenterExport = useControlCenterExportBundle(
    category === 'control_center' ? nodeId : undefined,
  );

  const statusBarExport = useStatusBarExportBundle(
    category === 'status_bar' ? nodeId : undefined,
  );

  const byCategory: Record<string, ExportBundleApi> = {
    widget: widgetExport,
    lockwidget: lockWidgetExport,
    iconpack: iconPackExport,
    wallpaper: wallpaperExport,
    theme: themeExport,
    lockpack: lockpackExport,
    sticker: stickerExport,
    charging_animation: chargingAnimationExport,
    watchface: watchFaceExport,
    control_center: controlCenterExport,
    status_bar: statusBarExport,
  };

  const active =
    byCategory[category] ??
    byCategory[DEFAULT_EXPORT_CATEGORY] ??
    widgetExport;

  const exportBundle = useCallback(
    async (options?: ExportBundleOptions) => {
      fitView({ duration: 0 });
      await waitForExportViewportReady();
      await active.exportBundle(options);
    },
    [active.exportBundle, fitView],
  );

  return {
    category,
    exporting: active.exporting,
    exportBundle,
  };
};

/** 供外部查看当前已注册的导出 category */
export const listRegisteredExportCategories = () => [
  'widget',
  'lockwidget',
  'iconpack',
  'wallpaper',
  'theme',
  'lockpack',
  'sticker',
  'charging_animation',
  'watchface',
  'control_center',
  'status_bar',
];

import type { Node as FlowNode } from '@xyflow/react';
import { nanoid } from 'nanoid';
import { StatusBarDefaultConfig } from '@/editor-core/defaultConfig';
import { PLATFORM_GROUP_STYLE, ROOT_GROUP_STYLE } from '../../util/groupNodeStyle';

/** platform_group 的内边距，与 control_center 对齐 */
const GAP = 50;

export const STATUS_BAR_NODE_TYPE = 'status_bar';

/**
 * PropForm 里用来认「这是平铺在 data 上的素材」的 key，和 config.assets 同一套。
 * battery 不放进来：SelectedNodePropForm 本来就有 battery 分支，放进来会渲染两遍。
 */
export const STATUS_BAR_FILES_PROPFORM = Object.keys(
  StatusBarDefaultConfig.assets,
).filter((key) => key !== 'battery' && key !== 'font');

/** 画布上的效果图按壁纸尺寸画，和成品包里的 preview.jpg 一样大 */
const PREVIEW_WIDTH = StatusBarDefaultConfig.assets.wallpaper.width;
const PREVIEW_HEIGHT = StatusBarDefaultConfig.assets.wallpaper.height;

export type StatusBarAsset = {
  source?: string;
  pagsource?: string;
  fontsource?: string;
  ext?: string;
  width?: number;
  height?: number;
};

export type StatusBarSpec = typeof StatusBarDefaultConfig.spec;

const getNodeData = (node?: FlowNode | null) =>
  ((node?.data as Record<string, any> | undefined) ?? {}) as Record<
    string,
    any
  >;

/** 以模板为底合并，缺的 key 补成空素材，字段名（source / pagsource / fontsource）跟模板走 */
const mergeAssets = (assets?: Record<string, StatusBarAsset>) => {
  const merged = structuredClone(StatusBarDefaultConfig.assets) as Record<
    string,
    StatusBarAsset
  >;
  Object.entries(assets ?? {}).forEach(([key, asset]) => {
    if (!merged[key] || !asset) return;
    merged[key] = { ...merged[key], ...asset };
  });
  return merged;
};

const mergeSpec = (spec?: Partial<StatusBarSpec>): StatusBarSpec => ({
  ...StatusBarDefaultConfig.spec,
  ...(spec ?? {}),
});

/**
 * config → 画布节点：root group → platform_group → 一张整屏效果图。
 * 素材和 spec 都平铺在效果图节点的 data 上，方便右侧表单直接按 key 取：
 * 素材是 data.wallpaper.source 这种按素材名的对象，spec 是 data.height 这种顶层字段。
 */
export const statusBarConfig2Nodes: any = (config: any, elementKey?: any) => {
  const rootGroupId = elementKey || nanoid();
  const platformGroupId = `${nanoid()}_status_bar`;
  const groupWidth = PREVIEW_WIDTH + GAP * 2;
  const groupHeight = PREVIEW_HEIGHT + GAP * 2;

  const rootNode = {
    id: rootGroupId,
    type: 'group',
    deleteable: true,
    position: { x: 0, y: 0 },
    data: {
      category: 'status_bar',
    //   name: config?.name ?? StatusBarDefaultConfig.name,
    },
    packable: true,
    draggable: false,
    connectable: false,
    focusable: false,
    zIndex: 1,
    style: {
      width: groupWidth + GAP * 2,
      height: groupHeight + GAP * 2,
      ...ROOT_GROUP_STYLE.status_bar,
    },
  };

  const platformNode = {
    id: platformGroupId,
    type: 'platform_group',
    className: 'widget-group-node',
    position: { x: GAP, y: GAP },
    data: {
      label: 'android',
      themekitType: 'status_bar',
    },
    parentId: rootGroupId,
    extent: 'parent',
    draggable: false,
    connectable: false,
    focusable: false,
    zIndex: 10,
    style: {
      width: groupWidth,
      height: groupHeight,
      ...PLATFORM_GROUP_STYLE.status_bar,
    },
  };

  // 素材按 asset key 平铺在 data 上，组件和右侧表单按 key 直接取
  const files = Object.fromEntries(
    Object.entries(mergeAssets(config?.assets)).map(([key, asset]) => {
      // 字段跟 defaultConfig 走：图只有 source，pag 只有 pagsource，字体只有 fontsource，不要交叉抄成 undefined
      const file: StatusBarAsset = { ext: asset.ext };
      if (asset.ext === 'pag') {
        file.pagsource = asset.pagsource ?? '';
      } else if (asset.ext === 'ttf') {
        file.fontsource = asset.fontsource ?? '';
      } else {
        file.source = asset.source ?? '';
      }
      return [key, file];
    }),
  );

  const previewNode = {
    id: nanoid(),
    type: STATUS_BAR_NODE_TYPE,
    data: {
      ...files,
      ...mergeSpec(config?.spec),
    },
    position: { x: GAP, y: GAP },
    parentId: platformGroupId,
    extent: 'parent',
    draggable: false,
    connectable: false,
    focusable: false,
    selectable: false,
    style: {
      width: PREVIEW_WIDTH,
      height: PREVIEW_HEIGHT,
    },
  };

  return { nodes: [rootNode, platformNode, previewNode], rootNode };
};

/** 从当前 nodes 组装 status_bar 的 config_json，结构和 StatusBarDefaultConfig 一致 */
export const buildStatusBarConfigJson = (
  rootNode: FlowNode,
  nodes: FlowNode[],
): Record<string, any> => {
  const rootData = getNodeData(rootNode);
  const platformIds = new Set(
    nodes
      .filter(
        (node) =>
          node.type === 'platform_group' && node.parentId === rootNode.id,
      )
      .map((node) => node.id),
  );
  const previewNode = nodes.find(
    (node) =>
      node.type === STATUS_BAR_NODE_TYPE &&
      Boolean(node.parentId && platformIds.has(node.parentId)),
  );
  const data = getNodeData(previewNode);
  const pick = (keys: string[]) =>
    Object.fromEntries(
      keys.filter((key) => data[key] !== undefined).map((key) => [key, data[key]]),
    );

  return {
    name: rootData.name ?? StatusBarDefaultConfig.name,
    assets: mergeAssets(pick(Object.keys(StatusBarDefaultConfig.assets))),
    spec: mergeSpec(pick(Object.keys(StatusBarDefaultConfig.spec))),
  };
};

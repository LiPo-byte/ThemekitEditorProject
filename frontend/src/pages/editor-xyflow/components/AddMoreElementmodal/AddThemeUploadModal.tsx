import { DeleteOutlined, UploadOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';
import { App, Button, Flex, Select, Typography, Upload } from 'antd';
import { createStyles } from 'antd-style';
import JSZip from 'jszip';
import React, { useEffect, useState } from 'react';
import { DEFAULT_THEME_CONFIG } from '@/editor-core/defaultConfig';
import { uploadProjectImage } from '../../service';

export const THEME_SURFACE_KEYS = [
  'preview_long',
  'preview_short',
  'list_view',
  'preview_long_ipad',
  'list_view_ipad',
] as const;
export type ThemeSurfaceKey = (typeof THEME_SURFACE_KEYS)[number];

const THEME_SURFACE_SIZE_MAP: Record<ThemeSurfaceKey, { width: number; height: number }> = {
  preview_long: {
    width: DEFAULT_THEME_CONFIG.preview_long.width,
    height: DEFAULT_THEME_CONFIG.preview_long.height,
  },
  preview_short: {
    width: DEFAULT_THEME_CONFIG.preview_short.width,
    height: DEFAULT_THEME_CONFIG.preview_short.height,
  },
  list_view: {
    width: DEFAULT_THEME_CONFIG.list_view.width,
    height: DEFAULT_THEME_CONFIG.list_view.height,
  },
  preview_long_ipad: {
    width: DEFAULT_THEME_CONFIG.preview_long_ipad.width,
    height: DEFAULT_THEME_CONFIG.preview_long_ipad.height,
  },
  list_view_ipad: {
    width: DEFAULT_THEME_CONFIG.list_view_ipad.width,
    height: DEFAULT_THEME_CONFIG.list_view_ipad.height,
  },
};
const THEME_SURFACE_OPTIONS = THEME_SURFACE_KEYS.map((key) => {
  const size = THEME_SURFACE_SIZE_MAP[key];
  return {
    value: key,
    label: `${key} ${size.width}×${size.height}`,
  };
});
const THEME_ALLOWED_SIZE_TEXT = THEME_SURFACE_KEYS.map((key) => {
  const size = THEME_SURFACE_SIZE_MAP[key];
  return `${key} ${size.width}×${size.height}`;
}).join('、');
const THEME_IMAGE_EXT = new Set(['jpg', 'jpeg', 'gif']);
const THEME_IMAGE_MIME = new Set(['image/jpeg', 'image/jpg', 'image/gif']);

export type ThemeUploadValue = {
  images: File[];
  surfaceKeys: Record<string, ThemeSurfaceKey>;
};

export const EMPTY_THEME_UPLOAD: ThemeUploadValue = {
  images: [],
  surfaceKeys: {},
};

const getFileExt = (name: string) => {
  const dot = name.lastIndexOf('.');
  return dot >= 0 ? name.slice(dot + 1).toLowerCase() : '';
};

const isThemeImageFile = (file: File) =>
  THEME_IMAGE_EXT.has(getFileExt(file.name)) || THEME_IMAGE_MIME.has(file.type);

const isZipFile = (file: File) =>
  file.type === 'application/zip' ||
  file.type === 'application/x-zip-compressed' ||
  getFileExt(file.name) === 'zip';

const isSkippableZipPath = (path: string) => {
  const base = path.split('/').pop() || '';
  return (
    !base ||
    path.startsWith('__MACOSX/') ||
    path.includes('/__MACOSX/') ||
    base.startsWith('.')
  );
};

const readImageSize = (file: File) =>
  new Promise<{ width: number; height: number }>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('image decode failed'));
    };
    img.src = url;
  });

const resolveSurfaceBySize = (width: number, height: number) =>
  THEME_SURFACE_KEYS.find((key) => {
    const size = THEME_SURFACE_SIZE_MAP[key];
    return size.width === width && size.height === height;
  });

const mergeThemeUploadBySurface = (
  prev: ThemeUploadValue,
  nextImages: File[],
  nextKeys: Record<string, ThemeSurfaceKey>,
): ThemeUploadValue => {
  const occupied = new Set(Object.values(nextKeys));
  const nextNames = new Set(nextImages.map((file) => file.name));
  const images = prev.images.filter(
    (file) => !nextNames.has(file.name) && !occupied.has(prev.surfaceKeys[file.name]),
  );
  const surfaceKeys: Record<string, ThemeSurfaceKey> = {};
  for (const file of images) {
    const key = prev.surfaceKeys[file.name];
    if (key) surfaceKeys[file.name] = key;
  }
  for (const file of nextImages) {
    images.push(file);
    surfaceKeys[file.name] = nextKeys[file.name];
  }
  return { images, surfaceKeys };
};

const extractThemeImagesFromZip = async (file: File) => {
  const zip = await JSZip.loadAsync(file);
  const images: File[] = [];
  for (const [path, entry] of Object.entries(zip.files)) {
    if (!entry || entry.dir || isSkippableZipPath(path)) continue;
    const name = path.split('/').pop() || '';
    const ext = getFileExt(name);
    if (!THEME_IMAGE_EXT.has(ext)) continue;
    const blob = await entry.async('blob');
    const mime = ext === 'gif' ? 'image/gif' : 'image/jpeg';
    images.push(new File([blob], name, { type: blob.type || mime }));
  }
  return images;
};

export const validateThemeUpload = (value: ThemeUploadValue) => {
  if (!value.images.length) return null;
  const missing = value.images.filter((file) => !value.surfaceKeys[file.name]);
  if (!missing.length) return null;
  return `请为以下图片选择预览面：${missing.map((file) => file.name).join('、')}`;
};

export const validateThemeUploadSizes = async (value: ThemeUploadValue) => {
  for (const file of value.images) {
    const key = value.surfaceKeys[file.name];
    if (!key) continue;
    const expected = THEME_SURFACE_SIZE_MAP[key];
    try {
      const size = await readImageSize(file);
      if (size.width !== expected.width || size.height !== expected.height) {
        return `${file.name} 必须是 ${expected.width}×${expected.height}，当前是 ${size.width}×${size.height}`;
      }
    } catch {
      return `无法读取 ${file.name} 的尺寸`;
    }
  }
  return null;
};

export const uploadThemeSurfaceFiles = async (
  projectId: string,
  value: ThemeUploadValue,
) => {
  const sources: Partial<Record<ThemeSurfaceKey, string>> = {};
  const isGifMap: Partial<Record<ThemeSurfaceKey, boolean>> = {};
  for (const file of value.images) {
    const key = value.surfaceKeys[file.name];
    if (!key) continue;
    const { url } = await uploadProjectImage(projectId, file);
    sources[key] = url;
    isGifMap[key] = getFileExt(file.name) === 'gif';
  }
  return { sources, isGifMap };
};

const useStyles = createStyles(({ token, css }) => ({
  wrap: css`
    display: flex;
    flex-direction: column;
    gap: 12px;
  `,
  tip: css`
    color: ${token.colorTextTertiary};
    font-size: 12px;
  `,
  list: css`
    display: flex;
    flex-direction: column;
    gap: 8px;
  `,
  item: css`
    display: flex;
    align-items: center;
    gap: 8px;
  `,
  preview: css`
    width: 40px;
    height: 40px;
    flex: 0 0 auto;
    border-radius: 4px;
    object-fit: contain;
    background: ${token.colorFillQuaternary};
  `,
  fileBtn: css`
    flex: 1;
    justify-content: flex-start;
    overflow: hidden;
  `,
}));

const ImageThumb: React.FC<{ file: File }> = ({ file }) => {
  const { styles } = useStyles();
  const [url, setUrl] = useState('');

  useEffect(() => {
    const next = URL.createObjectURL(file);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [file]);

  if (!url) return null;
  return <img className={styles.preview} src={url} alt="" />;
};

type Props = {
  value: ThemeUploadValue;
  onChange: (value: ThemeUploadValue) => void;
};

const AddThemeUploadModal: React.FC<Props> = ({ value, onChange }) => {
  const { styles } = useStyles();
  const { message } = App.useApp();
  const [reading, setReading] = useState(false);

  const onUploadChange: UploadProps['onChange'] = async ({ fileList }) => {
    const rawFiles = fileList
      .map((item) => item.originFileObj as File | undefined)
      .filter((file): file is File => Boolean(file));
    if (!rawFiles.length) return;

    setReading(true);
    try {
      const collected: File[] = [];
      for (const file of rawFiles) {
        if (isZipFile(file)) {
          const images = await extractThemeImagesFromZip(file);
          if (!images.length) {
            message.error(`${file.name} 里没有 jpg/gif`);
            continue;
          }
          collected.push(...images);
          continue;
        }
        if (isThemeImageFile(file)) {
          collected.push(file);
          continue;
        }
        message.error(`${file.name} 不是 zip 或 jpg/gif`);
      }

      const accepted: File[] = [];
      const acceptedKeys: Record<string, ThemeSurfaceKey> = {};
      const rejected: string[] = [];
      for (const file of collected) {
        try {
          const size = await readImageSize(file);
          const key = resolveSurfaceBySize(size.width, size.height);
          if (!key) {
            rejected.push(`${file.name}（${size.width}×${size.height}）`);
            continue;
          }
          const sameSurface = accepted.findIndex(
            (item) => acceptedKeys[item.name] === key,
          );
          if (sameSurface >= 0) {
            const [removed] = accepted.splice(sameSurface, 1);
            delete acceptedKeys[removed.name];
          }
          const sameName = accepted.findIndex((item) => item.name === file.name);
          if (sameName >= 0) {
            const [removed] = accepted.splice(sameName, 1);
            delete acceptedKeys[removed.name];
          }
          accepted.push(file);
          acceptedKeys[file.name] = key;
        } catch {
          rejected.push(`${file.name}（无法读取尺寸）`);
        }
      }

      if (accepted.length) {
        onChange(mergeThemeUploadBySurface(value, accepted, acceptedKeys));
      } else if (collected.length && !rejected.length) {
        message.error('没有符合预览面尺寸的 jpg/gif');
      }
      if (rejected.length) {
        const detail =
          rejected.length <= 3
            ? rejected.join('、')
            : `${rejected.length} 张图片`;
        message.error(
          `尺寸不符已跳过：${detail}。需要：${THEME_ALLOWED_SIZE_TEXT}`,
        );
      }
    } catch {
      message.error('读取失败，请重试');
    } finally {
      setReading(false);
    }
  };

  const onRemove = (name: string) => {
    const restKeys = { ...value.surfaceKeys };
    delete restKeys[name];
    onChange({
      images: value.images.filter((file) => file.name !== name),
      surfaceKeys: restKeys,
    });
  };

  const onSurfaceKeyChange = async (
    filename: string,
    surfaceKey: ThemeSurfaceKey | null,
  ) => {
    const nextKeys = { ...value.surfaceKeys };
    if (!surfaceKey) {
      delete nextKeys[filename];
      onChange({ ...value, surfaceKeys: nextKeys });
      return;
    }
    const file = value.images.find((item) => item.name === filename);
    if (!file) return;
    const expected = THEME_SURFACE_SIZE_MAP[surfaceKey];
    try {
      const size = await readImageSize(file);
      if (size.width !== expected.width || size.height !== expected.height) {
        message.error(
          `${filename} 必须是 ${expected.width}×${expected.height}，当前是 ${size.width}×${size.height}`,
        );
        return;
      }
    } catch {
      message.error(`无法读取 ${filename} 的尺寸`);
      return;
    }
    for (const name of Object.keys(nextKeys)) {
      if (nextKeys[name] === surfaceKey) delete nextKeys[name];
    }
    nextKeys[filename] = surfaceKey;
    onChange({ ...value, surfaceKeys: nextKeys });
  };

  return (
    <div className={styles.wrap}>
      <span className={styles.tip}>
        可上传 zip 或 jpg/gif，文件名不强制；尺寸必须与预览面对齐（{THEME_ALLOWED_SIZE_TEXT}），不符的丢掉，同尺寸后传覆盖
      </span>
      <Flex gap={12}>
        <Upload
          accept=".zip,.jpg,.jpeg,.gif"
          multiple
          fileList={[]}
          beforeUpload={() => false}
          onChange={onUploadChange}
        >
          <Button variant="filled" color="default" loading={reading}>
            <UploadOutlined />
            upload zip or images
          </Button>
        </Upload>
        <Button
          disabled={!value.images.length}
          variant="filled"
          color="danger"
          onClick={() => onChange(EMPTY_THEME_UPLOAD)}
        >
          Clear All
        </Button>
      </Flex>
      {value.images.length ? (
        <div className={styles.list}>
          {value.images.map((file) => (
            <div className={styles.item} key={file.name}>
              <ImageThumb file={file} />
              <Button variant="filled" color="default" className={styles.fileBtn}>
                <Typography.Text style={{ width: 200 }} ellipsis={{ tooltip: file.name }}>
                  {file.name}
                </Typography.Text>
              </Button>
              <Select
                style={{ width: 200 }}
                allowClear
                placeholder="预览面"
                options={THEME_SURFACE_OPTIONS}
                value={value.surfaceKeys[file.name]}
                onChange={(next) => onSurfaceKeyChange(file.name, next ?? null)}
              />
              <Button type="text" icon={<DeleteOutlined />} onClick={() => onRemove(file.name)} />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default AddThemeUploadModal;

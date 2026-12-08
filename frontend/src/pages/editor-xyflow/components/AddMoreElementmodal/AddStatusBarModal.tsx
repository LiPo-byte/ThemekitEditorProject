import { Flex, Upload, Button, App, Typography, Select } from 'antd';
import { DeleteOutlined, UploadOutlined } from '@ant-design/icons';
import { createStyles } from 'antd-style';
import React, { useState, useEffect, useMemo } from 'react';
import type { UploadProps } from 'antd';
import { StatusBarDefaultConfig } from '@/editor-core/defaultConfig';
import { uploadProjectFile, uploadProjectImage } from '../../service';
import { isZipFile, extractFromZip, getExt, mergeFiles, mergeTargets } from './util';

const useStyles = createStyles(({ token, css }) => ({
    wrap: css`
      display: flex;
      flex-direction: column;
      gap: 12px;
    `,
    row: css`
      display: flex;
      flex-direction: column;
      gap: 4px;
    `,
    label: css`
      color: ${token.colorText};
      font-size: 13px;
      font-weight: 600;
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
    placeholder: css`
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${token.colorTextQuaternary};
      font-size: 18px;
    `,
    fileBtn: css`
      flex: 1;
      justify-content: flex-start;
      overflow: hidden;
    `,
    /** 下拉选项的第二行：出处 + 包内文件名，落库的是这个名字，得让人看得见 */
    optionSub: css`
      color: ${token.colorTextTertiary};
      font-size: 12px;
      line-height: 1.4;
    `,
  }));

const ASSET_EXT = new Set(['png', 'jpg', 'jpeg', 'pag', 'ttf']);
/** 字段后面再补，先把表单值和外层的 value / onChange 对上 */
export type StatusBarFormValue = {
  files: File[];
  /** 上传的文件名 → 包内目标文件名 */
  targets: Record<string, string>;
};

export const EMPTY_STATUS_BAR_VALUE: StatusBarFormValue = {
  files: [],
  targets: {},
};

export const validateStatusBarValue = (value: StatusBarFormValue) => {
  // 可以不传文件直接 add；传了就必须每个都指定包内文件名
  if (!value.files.length) return null;
  const missing = value.files.filter((file) => !value.targets[file.name]);
  if (!missing.length) return null;
  return `请为以下文件选择包内文件名：${missing.map((file) => file.name).join('、')}`;
};

export type StatusBarUploadProgress = { done: number; total: number };

export type StatusBarUploadResult = {
  config: Record<string, any>;
  uploadedCount: number;
  /** 传失败的文件名；其余照常落进 config，不整单回滚 */
  failed: string[];
};

/** 不传素材时直接落默认模板，和其他元素的空 config 一致 */
export const buildEmptyStatusBarConfig = () =>
  structuredClone(StatusBarDefaultConfig) as Record<string, any>;

export const buildStatusBarConfig = (result: {
  config: Record<string, any>;
}) => result.config;

const UPLOAD_CONCURRENCY = 6;

/** upload-image 只收图片，pag 和 ttf 走 upload-file */
const uploadOne = (projectId: string, file: File) =>
  ['pag', 'ttf'].includes(getExt(file.name))
    ? uploadProjectFile(projectId, file)
    : uploadProjectImage(projectId, file);

/** 模板里每个素材只有一个地址字段：图片 source、pag pagsource、字体 fontsource */
const resolveSourceKey = (asset: Record<string, any>) =>
  ['pagsource', 'fontsource'].find((key) => key in asset) ?? 'source';

/**
 * 点 add 时才真正上传，只传已经指定了包内文件名的那些。
 * 单个失败只记下来不中断。
 */
export const uploadStatusBarFiles = async (
  projectId: string,
  value: StatusBarFormValue,
  onProgress?: (progress: StatusBarUploadProgress) => void,
): Promise<StatusBarUploadResult> => {
  const config = buildEmptyStatusBarConfig();
  const assets = config.assets as Record<string, Record<string, any>>;
  const tasks = value.files
    .map((file) => ({ file, target: value.targets[file.name] }))
    .filter((task): task is { file: File; target: string } =>
      Boolean(task.target),
    );

  const failed: string[] = [];
  let uploadedCount = 0;
  let done = 0;
  let cursor = 0;

  const worker = async () => {
    while (cursor < tasks.length) {
      const task = tasks[cursor];
      cursor += 1;
      try {
        const { url } = await uploadOne(projectId, task.file);
        // target 是带后缀的包内文件名，config 的 key 不带后缀
        const asset = assets[task.target.replace(/\.[^.]+$/, '')];
        if (asset) {
          asset[resolveSourceKey(asset)] = url;
          uploadedCount += 1;
        }
      } catch {
        failed.push(task.file.name);
      }
      done += 1;
      onProgress?.({ done, total: tasks.length });
    }
  };

  await Promise.all(
    Array.from({ length: Math.min(UPLOAD_CONCURRENCY, tasks.length) }, () =>
      worker(),
    ),
  );

  return { config, uploadedCount, failed };
};

type Props = {
  value: StatusBarFormValue;
  onChange: (value: StatusBarFormValue) => void;
};

type AssetRowProps = {
    file: File;
    target?: string;
    /** 已被别的文件占用的包内文件名 */
    taken: Set<string>;
    onTargetChange: (filename: string, target: string | null) => void;
    onRemove: (filename: string) => void;
};

/** 顺带把真实宽高回传出去，缩略图本来就要解码一次，不用再读一遍文件 */
const AssetThumb: React.FC<{
    file: File;
    onSize: (size: ImageSize) => void;
  }> = ({ file, onSize }) => {
    const { styles } = useStyles();
    const [url, setUrl] = useState('');
    const previewable = ['png', 'jpg', 'jpeg'].includes(getExt(file.name));
    const pagable = getExt(file.name) === 'pag';
    const ttfable = getExt(file.name) === 'ttf';

    useEffect(() => {
      if (previewable) {
        const next = URL.createObjectURL(file);
        setUrl(next);
        return () => URL.revokeObjectURL(next);
      }
      if (pagable) {
        setUrl('/icons/img_pag.png');
      }
      if (ttfable) {
        setUrl('/icons/img_font.png');
      }
      return () => setUrl('');
    }, [file, previewable, pagable, ttfable]);

    if (!url) return null;
    return (
      <img
        className={styles.preview}
        src={url}
        alt=""
        onLoad={(event) => {
            if (previewable) {
                onSize({
                  width: event.currentTarget.naturalWidth,
                  height: event.currentTarget.naturalHeight,
                })
            }
        }}
      />
    );
  };

const asFileOption = (option: unknown) =>
    option as StatusBarFileOption | undefined;

type StatusBarFileOption = {
  value: string;
  label: string;
  section: string;
  keywords: string;
  dimension?: string;
};

/** 包内素材，不含 status_bar_spec.json。value 是落库用的文件名 */
const STATUS_BAR_FILE_OPTIONS: StatusBarFileOption[] = [
  {
    label: '状态栏预览图',
    value: 'status_bar_preview.png',
    section: '预览与壁纸',
    dimension: '614X76',
  },
  {
    label: '预览图',
    value: 'preview.jpg',
    section: '预览与壁纸',
    dimension: '614X1329',
  },
  {
    label: '壁纸图',
    value: 'wallpaper.jpg',
    section: '预览与壁纸',
    dimension: '614X1329',
  },
  {
    label: '状态栏背景',
    value: 'background.png',
    section: '状态栏',
    dimension: '1080X132',
  },
  {
    label: '动画',
    value: 'animation.pag',
    section: '状态栏',
  },
  {
    label: '字体',
    value: 'font.ttf',
    section: '状态栏',
  },
  {
    label: '飞行模式',
    value: 'airplane.png',
    section: '状态图标',
    dimension: '72X72',
  },
  {
    label: '蜂窝信号',
    value: 'cellular.png',
    section: '状态图标',
    dimension: '72X72',
  },
  {
    label: 'Wi-Fi',
    value: 'wifi.png',
    section: '状态图标',
    dimension: '84X84',
  },
  {
    label: '移动数据',
    value: 'mobile_data.png',
    section: '状态图标',
    dimension: '72X72',
  },
  {
    label: '个人热点',
    value: 'hotspot.png',
    section: '状态图标',
    dimension: '72X72',
  },
  {
    label: '静音',
    value: 'silent.png',
    section: '状态图标',
    dimension: '72X72',
  },
  {
    label: '振动',
    value: 'vibrate.png',
    section: '状态图标',
    dimension: '72X72',
  },
  {
    label: '电池',
    value: 'battery.png',
    section: '状态图标',
    dimension: '96X60',
  },
  {
    label: '充电',
    value: 'charging.png',
    section: '状态图标',
    dimension: '36X72',
  },
  {
    label: '表情',
    value: 'emoji.png',
    section: '状态图标',
    dimension: '78X78',
  },
  {
    label: '电池表情',
    value: 'battery_emoji.png',
    section: '状态图标',
    dimension: '120X120',
  },
].map((option) => ({
  ...option,
  keywords: `${option.label} ${option.section} ${option.value}`.toLowerCase(),
}));

const STATUS_BAR_FILE_NAMES = new Set(
  STATUS_BAR_FILE_OPTIONS.map((option) => option.value),
);

/** 包内文件名是固定清单，只认精确命中，命不中的留空让用户手选 */
const guessTarget = (filename: string) =>
  STATUS_BAR_FILE_NAMES.has(filename) ? filename : undefined;

type StatusBarFileOptionGroup = {
  label: string;
  options: StatusBarFileOption[];
};

type ImageSize = { width: number; height: number };
const AssetRow: React.FC<AssetRowProps> = ({
    file,
    target,
    taken,
    onTargetChange,
    onRemove,
  }) => {
    const { styles } = useStyles();
    const [size, setSize] = useState<ImageSize | null>(null);

    /**
     * 已被别的文件占用的不显示；尺寸和上传图一致的提到最前面单独成组。
     * 尺寸只排序不过滤，设计师交的图差几个像素也还能选到；pag、ttf 读不出尺寸就不分组。
     */
    const options = useMemo<
      Array<StatusBarFileOption | StatusBarFileOptionGroup>
    >(() => {
      const usable = STATUS_BAR_FILE_OPTIONS.filter(
        (option) => !taken.has(option.value) || option.value === target,
      );
      if (!size) return usable;
      const dimension = `${size.width}X${size.height}`;
      const fit = usable.filter((option) => option.dimension === dimension);
      if (!fit.length) return usable;
      const rest = usable.filter((option) => option.dimension !== dimension);
      return [
        { label: `尺寸相符 · ${dimension}`, options: fit },
        ...(rest.length ? [{ label: '其他', options: rest }] : []),
      ];
    }, [size, taken, target]);

    return (
      <div className={styles.item}>
        <AssetThumb file={file} onSize={setSize} />
        <Button variant="filled" color="default" className={styles.fileBtn}>
          <Typography.Text
            style={{ width: 200 }}
            ellipsis={{ tooltip: file.name }}
          >
            {file.name}
          </Typography.Text>
        </Button>
        <Select
            style={{ width: 380 }}
            allowClear
            showSearch={{
            // 中文名和包内文件名都能搜，输入「手电」或 flashlight 都命中
            filterOption: (input, option) =>
                Boolean(
                    asFileOption(option)?.keywords.includes(input.toLowerCase()),
                ),
            }}
            placeholder="UnSelect"
            options={options}
            optionRender={(option) => {
                const data = asFileOption(option.data);
                return (
                    <div>
                    <div>{data?.label}</div>
                    <div className={styles.optionSub}>
                        {data?.value}
                    </div>
                    </div>
                );
            }}
            value={target}
            onChange={(next) => onTargetChange(file.name, next ?? null)}
        />
        <Button
          type="text"
          icon={<DeleteOutlined />}
          onClick={() => onRemove(file.name)}
        />
      </div>
    );
  };

/**
 * Status Bar。
 */
const AddStatusBarModal: React.FC<Props> = ({ value, onChange }) => {
  const { styles } = useStyles();
  const [reading, setReading] = useState(false);
  const { message } = App.useApp();

  /** 一个包内文件名只能被一个上传文件占用 */
  const taken = useMemo(
    () => new Set(Object.values(value.targets)),
    [value.targets],
  );

  const onTargetChange = (filename: string, target: string | null) => {
    const nextTargets = { ...value.targets };
    if (target) nextTargets[filename] = target;
    else delete nextTargets[filename];
    onChange({ ...value, targets: nextTargets });
  };

  const onRemove = (name: string) => {
    const { [name]: _, ...restTargets } = value.targets;
    onChange({
      files: value.files.filter((file) => file.name !== name),
      targets: restTargets,
    });
  };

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
                const assets = await extractFromZip(file, ASSET_EXT);
                if (!assets.length) {
                    message.error(`${file.name} 里没有可用文件`);
                    continue;
                }
                collected.push(...assets);
                continue;
            }
            if (ASSET_EXT.has(getExt(file.name) as string)) {
                collected.push(file);
                continue;
            }
            message.error(`${file.name} 不是 zip、图片、pag、ttf`);
        }
        if (collected.length) {
            const files = mergeFiles(value.files, collected); // 合并文件
            onChange({
              files,
              targets: mergeTargets(value.targets, collected, files, guessTarget),
            });
          }
    } catch (error) {
      console.error(error);
    } finally {
      setReading(false);
    }
  };
  return (
    <div className={styles.wrap}>
      <div className={styles.row}>
        <span className={styles.label}>Status Bar</span>
        <span className={styles.tip}>
          可上传整包
          zip，或一个一个选文件（.png, .jpg, .jpeg, .pag, .ttf）；同名文件会覆盖；文件名对得上会自动选中
        </span>
        <Flex gap={12}>
          <Upload
            accept=".zip,.png,.jpg,.jpeg,.pag,.ttf"
            multiple
            fileList={[]}
            beforeUpload={() => false}
            onChange={onUploadChange}
          >
            <Button variant="filled" color="default" loading={reading}>
              <UploadOutlined />
              upload zip or files
            </Button>
          </Upload>
          <Button
            disabled={!value.files.length}
            variant="filled"
            color="danger"
            onClick={() => onChange(EMPTY_STATUS_BAR_VALUE)}
          >
            Clear All
          </Button>
        </Flex>
        {value.files.length ? (
          <div className={styles.list}>
            {value.files.map((file) => (
              <AssetRow
                key={file.name}
                file={file}
                target={value.targets[file.name]}
                taken={taken}
                onTargetChange={onTargetChange}
                onRemove={onRemove}
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default AddStatusBarModal;

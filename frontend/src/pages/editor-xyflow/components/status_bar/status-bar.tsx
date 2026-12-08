import { PictureOutlined } from '@ant-design/icons';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import {
  loadPagRuntime,
  type PagFile,
  type PagView,
} from '../../control_center/pagRuntime';
import { StatusBarDefaultConfig } from '@/editor-core/defaultConfig';
import type { StatusBarAsset, StatusBarSpec } from './util';

/** 素材尺寸是成品包规定的固定值，不存在 data 上，按 key 从模板取 */
const TEMPLATE_ASSETS = StatusBarDefaultConfig.assets as Record<
  string,
  { width?: number; height?: number }
>;

/** 素材按 1080 宽的屏幕出图，spec 的单位是 dp，1080px = 360dp */
const DESIGN_WIDTH_PX = 1080;
const DESIGN_WIDTH_DP = 360;
/** 图标之间的间距，从成品包的 status_bar_preview.png 量出来约 1dp */
const ITEM_GAP_DP = 1;
/** pag 没有尺寸信息，按普通状态图标 72px 的格子画 */
const ANIMATION_SIZE_PX = 72;
/** 电量是示意值，和成品包预览图一致 */
const SAMPLE_BATTERY_TEXT = '95%';

const pad2 = (value: number) => String(value).padStart(2, '0');

/** 和成品包预览图同一个格式：13:58 Fri,Oct 16 */
const formatTimeText = (now: Date) => {
  const weekday = now.toLocaleDateString('en-US', { weekday: 'short' });
  const month = now.toLocaleDateString('en-US', { month: 'short' });
  return `${pad2(now.getHours())}:${pad2(now.getMinutes())} ${weekday},${month} ${now.getDate()}`;
};

/** 同一个字体地址只注册一次 FontFace，多个节点共用 */
const fontFamilyCache = new Map<string, Promise<string>>();

const loadFontFamily = (source: string) => {
  const cached = fontFamilyCache.get(source);
  if (cached) return cached;
  const family = `status_bar_font_${fontFamilyCache.size}`;
  const task = new FontFace(family, `url("${source}")`)
    .load()
    .then((face) => {
      document.fonts.add(face);
      return family;
    })
    .catch((error) => {
      fontFamilyCache.delete(source);
      throw error;
    });
  fontFamilyCache.set(source, task);
  return task;
};

const useFontFamily = (source?: string) => {
  const [family, setFamily] = useState('');
  useEffect(() => {
    setFamily('');
    if (!source) return;
    let alive = true;
    loadFontFamily(source)
      .then((name) => {
        if (alive) setFamily(name);
      })
      .catch((error) => console.warn('status bar 字体加载失败', error));
    return () => {
      alive = false;
    };
  }, [source]);
  return family;
};

/**
 * 循环播放的 pag。PAGFile 和 PAGView 都是 wasm 对象，卸载时要手动 destroy。
 */
const PagLoop: React.FC<{ source: string; size: number }> = ({
  source,
  size,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let alive = true;
    // await 之后才赋值，放进对象里 cleanup 才能销毁刚创建出来的那份
    const session: { view: PagView | null; file: PagFile | null } = {
      view: null,
      file: null,
    };
    const dispose = () => {
      session.view?.destroy();
      session.file?.destroy();
      session.view = null;
      session.file = null;
    };

    void (async () => {
      try {
        const [PAG, response] = await Promise.all([
          loadPagRuntime(),
          fetch(source),
        ]);
        if (!response.ok) throw new Error(`fetch failed: ${response.status}`);
        const buffer = await response.arrayBuffer();
        if (!alive || !canvasRef.current) return;
        session.file = await PAG.PAGFile.load(buffer);
        if (!alive || !canvasRef.current) {
          dispose();
          return;
        }
        session.view =
          (await PAG.PAGView.init(session.file, canvasRef.current)) ?? null;
        if (!session.view) throw new Error('PAGView init failed');
        if (!alive) {
          dispose();
          return;
        }
        session.view.setRepeatCount(0);
        await session.view.play();
      } catch (error) {
        console.warn('status bar pag 预览失败', error);
        dispose();
      }
    })();

    return () => {
      alive = false;
      dispose();
    };
  }, [source]);

  return (
    <canvas
      ref={canvasRef}
      // 不给宽高属性的话 canvas 默认 300x150，pag 会被拉变形
      width={ANIMATION_SIZE_PX}
      height={ANIMATION_SIZE_PX}
      style={{ width: size, height: size, display: 'block', flex: '0 0 auto' }}
    />
  );
};

/**
 * Status Bar 效果图：壁纸铺满，状态栏按 status_bar_spec.json 合成在顶部，
 * 排布对照成品包的 preview.jpg。
 *
 * 左边：时间日期、静音、表情、动画；右边：Wi-Fi、信号、电量、电池（蝴蝶结居中叠在上面）、充电。
 * 飞行模式、移动数据、热点、振动是其他状态下才出现的图标，效果图里不画。
 */
export default function StatusBar(props: any) {
  const data = props.data ?? {};
  // 素材和 spec 都平铺在 data 上，见 util 的 statusBarConfig2Nodes
  const assets = data as Record<string, StatusBarAsset>;
  const spec = data as Partial<StatusBarSpec>;

  const nodeWidth = Number(props.width) || Number(props.style?.width) || 614;
  const pxPerDp = nodeWidth / DESIGN_WIDTH_DP;
  const pxPerAssetPx = nodeWidth / DESIGN_WIDTH_PX;
  const dp = (value?: number) => (Number(value) || 0) * pxPerDp;

  const fontFamily = useFontFamily(assets.font?.fontsource);
  const [timeText] = useState(() => formatTimeText(new Date()));

  const sizeOf = (key: string) => ({
    width: (Number(TEMPLATE_ASSETS[key]?.width) || 0) * pxPerAssetPx,
    height: (Number(TEMPLATE_ASSETS[key]?.height) || 0) * pxPerAssetPx,
  });

  const renderIcon = (key: string) => {
    const source = assets[key]?.source;
    if (!source) return null;
    return (
      <img
        key={key}
        src={source}
        alt=""
        draggable={false}
        style={{ ...sizeOf(key), display: 'block', flex: '0 0 auto' }}
      />
    );
  };

  const renderText = (text: string, size?: number, color?: string) => (
    <span
      style={{
        fontFamily: fontFamily || undefined,
        fontSize: dp(size),
        color,
        lineHeight: 1,
        whiteSpace: 'nowrap',
        flex: '0 0 auto',
      }}
    >
      {text}
    </span>
  );

  const renderBattery = () => {
    const battery = sizeOf('battery');
    const emoji = sizeOf('battery_emoji');
    if (!assets.battery?.source && !assets.battery_emoji?.source) return null;
    return (
      <div style={{ ...battery, position: 'relative', flex: '0 0 auto' }}>
        {renderIcon('battery')}
        {assets.battery_emoji?.source ? (
          <img
            src={assets.battery_emoji.source}
            alt=""
            draggable={false}
            style={{
              ...emoji,
              position: 'absolute',
              left: (battery.width - emoji.width) / 2,
              top: (battery.height - emoji.height) / 2,
              display: 'block',
            }}
          />
        ) : null}
      </div>
    );
  };

  const animationSource = assets.animation?.pagsource;
  const rowStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: dp(ITEM_GAP_DP),
  };

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: '#f5f5f5',
      }}
    >
      {assets.wallpaper?.source ? (
        <img
          src={assets.wallpaper.source}
          alt=""
          draggable={false}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      ) : (
        <span
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            color: 'rgba(0, 0, 0, 0.25)',
          }}
        >
          <PictureOutlined style={{ fontSize: 28 }} />
          <span style={{ fontSize: 12 }}>暂无壁纸</span>
        </span>
      )}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: dp(spec.height),
          boxSizing: 'border-box',
          paddingLeft: dp(spec.paddingStart),
          paddingRight: dp(spec.paddingEnd),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundImage: assets.background?.source
            ? `url("${assets.background.source}")`
            : undefined,
          backgroundSize: '100% 100%',
        }}
      >
        <div style={rowStyle}>
          {renderText(timeText, spec.timeTextSize, spec.timeTextColor)}
          {renderIcon('silent')}
          {renderIcon('emoji')}
          {animationSource ? (
            <PagLoop
              source={animationSource}
              size={ANIMATION_SIZE_PX * pxPerAssetPx}
            />
          ) : null}
        </div>
        <div style={rowStyle}>
          {renderIcon('wifi')}
          {renderIcon('cellular')}
          {renderText(
            SAMPLE_BATTERY_TEXT,
            spec.batteryTextSize,
            spec.batteryTextColor,
          )}
          {renderBattery()}
          {renderIcon('charging')}
        </div>
      </div>
    </div>
  );
}

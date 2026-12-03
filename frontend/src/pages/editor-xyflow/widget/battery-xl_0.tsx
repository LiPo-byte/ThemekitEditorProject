import { useEffect, useMemo, useState } from 'react';
// import CropEditableImage from '../components/CropEditableImage';
// import { useEditorCropEditingNodeId, useEditorCropToolOpen } from '../context';
import { useWidgetCaptureFrameIndex } from '../util/widgetCaptureFrame';
import {
  EXTRA_LARGE_WIDGET_SIZE,
} from './extra-large-config';
import { resolveWidgetFontFamily } from './util';

const BATTERY_BG_KEYS = [
  'elw_extra_bg_battery_20',
  'elw_extra_bg_battery_40',
  'elw_extra_bg_battery_60',
  'elw_extra_bg_battery_80',
  'elw_extra_bg_battery_100',
];

const CLOCK_SOURCE_KEYS = [
  'elw_battery_clock_bg',
  'elw_battery_clock_dot_clock',
  'elw_battery_clock_hour_clock',
  'elw_battery_clock_minute_clock',
];

/** 时钟区域（XL 画布坐标，素材 576×576 按 1/2 显示） */
const CLOCK_FRAME = { left: 20, top: 40, width: 288, height: 288 };

/** 指针素材默认指向 12 点；固定展示 2:00，与 preview.gif 一致。中心点需压在指针之上 */
const CLOCK_LAYER_STYLE: Record<string, { zIndex: number; rotate: number }> = {
  elw_battery_clock_bg: { zIndex: 0, rotate: 0 },
  elw_battery_clock_hour_clock: { zIndex: 1, rotate: 60 },
  elw_battery_clock_minute_clock: { zIndex: 2, rotate: 0 },
  elw_battery_clock_dot_clock: { zIndex: 3, rotate: 0 },
};

/** spec 里的 "w60.12" / "h88.76" → 60.12（相对 XL 画面的百分比） */
const parsePercent = (value: any, fallback: number) => {
  const num = Number(String(value ?? '').replace(/[wh]/g, ''));
  return Number.isFinite(num) && String(value ?? '') !== '' ? num : fallback;
};

const resolveBatteryPercent = (key?: string) => {
  const match = key?.match(/(\d+)$/);
  const value = match ? Number(match[1]) : 100;
  return Number.isFinite(value) ? value : 100;
};

export default function BatteryXL_0(props: any) {
  const data = props.data;
  const scale = props.scale || 1;

  const batterySources = useMemo(() => {
    const keys =
      data?.batteryPlayOrder === 'desc'
        ? [...BATTERY_BG_KEYS].reverse()
        : BATTERY_BG_KEYS;
    return keys
      .map((key) => ({
        key,
        ...(data?.[key] ?? {}),
      }))
      .filter((item) => item?.source);
  }, [data]);

  const [activeIndex, setActiveIndex] = useState(0);
  const captureFrameIndex = useWidgetCaptureFrameIndex();

  useEffect(() => {
    setActiveIndex(0);
  }, [batterySources]);

  useEffect(() => {
    // 导出截图期间由导出流程逐帧指定，停掉自身轮播避免两个节奏互相干扰
    if (captureFrameIndex !== null) return undefined;
    if (batterySources.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % batterySources.length);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [batterySources, captureFrameIndex]);

  if (!data) return null;

  const effectiveIndex =
    captureFrameIndex !== null && batterySources.length
      ? captureFrameIndex % batterySources.length
      : activeIndex;
  const activeBattery = batterySources[effectiveIndex];
  const batteryText = data.battery ?? {};
  const activeKey = activeBattery?.key ?? BATTERY_BG_KEYS[0];

  return (
    <div
      style={{
        width: EXTRA_LARGE_WIDGET_SIZE.width,
        height: EXTRA_LARGE_WIDGET_SIZE.height,
        transform: `scale(${scale}, ${scale})`,
        transformOrigin: '0 0',
        backgroundColor: '#ffffff',
        borderRadius: `${data.radius ?? 0}px`,
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {batterySources.map((item, index) => (
        <img
          key={item.key}
          src={item.source}
          alt=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            opacity: index === effectiveIndex ? 1 : 0,
          }}
        />
      ))}
      <div
        style={{
          position: 'absolute',
          left: CLOCK_FRAME.left,
          top: CLOCK_FRAME.top,
          width: CLOCK_FRAME.width,
          height: CLOCK_FRAME.height,
          pointerEvents: 'none',
        }}
      >
        {CLOCK_SOURCE_KEYS.map((key) =>
          data?.[key]?.source ? (
            <img
              key={key}
              src={data[key].source}
              alt=""
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                display: 'block',
                zIndex: CLOCK_LAYER_STYLE[key]?.zIndex ?? 0,
                transform: `rotate(${CLOCK_LAYER_STYLE[key]?.rotate ?? 0}deg)`,
                transformOrigin: 'center',
              }}
            />
          ) : null,
        )}
      </div>
      <div
        style={{
          position: 'absolute',
          left: `${parsePercent(batteryText.centerX, 60.12)}%`,
          top: `${parsePercent(batteryText.centerY, 88.76)}%`,
          transform: 'translate(-50%, -50%)',
          fontSize: batteryText.textSize ?? 40,
          fontFamily: resolveWidgetFontFamily(props.parentId, batteryText.font),
          opacity: batteryText.alpha ?? 1,
          color:
            activeKey !== 'elw_extra_bg_battery_20'
              ? (batteryText.textColor ?? '#000000')
              : '#ff0000',
          lineHeight: 1,
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
        }}
      >
        {resolveBatteryPercent(activeKey)}%
      </div>
    </div>
  );
}

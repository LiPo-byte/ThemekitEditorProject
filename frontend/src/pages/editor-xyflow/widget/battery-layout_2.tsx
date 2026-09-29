import { type CSSProperties, useEffect, useState } from 'react';
import CropEditableImage from '../components/CropEditableImage';
import {
  useEditorCropEditingNodeId,
  useEditorCropToolOpen,
} from '../context';
import { useWidgetCaptureFrameIndex } from '../util/widgetCaptureFrame';
import {
  BACKGROUND_ALTERNATE_HOLD_MS,
  resolveAnimationHoldMs,
  resolveWidgetFontFamily,
} from './util';
import './style.css';

const getTextStyle = (parentId?: string, textData?: any) => ({
  fontSize: textData?.textSize ?? 14,
  fontFamily: resolveWidgetFontFamily(parentId, textData?.font),
  opacity: textData?.alpha ?? 1,
  color: textData?.textColor ?? '#111827',
  lineHeight: 1,
  height: textData?.textHeight ? `${textData.textHeight}px` : 'auto',
  whiteSpace: 'nowrap' as const,
});
export default function BatteryLayout_2(props: any) {
  const cropToolOpen = useEditorCropToolOpen();
  const cropEditingNodeId = useEditorCropEditingNodeId();
  const isCropEditingNode = cropToolOpen && cropEditingNodeId === props.id;
  const data = props.data;
  const scale = props.scale || 1;

  // 第三、第四个动画都配了图时交替显示，各自按自己的 duration 停留
  const shouldAlternateAnimation =
    Boolean(data?.thirdImageAnimation?.source) &&
    Boolean(data?.fourthImageAnimation?.source);
  const thirdHoldMs = resolveAnimationHoldMs(data?.thirdImageAnimation?.duration);
  const fourthHoldMs = resolveAnimationHoldMs(
    data?.fourthImageAnimation?.duration,
  );
  const [alternateIndex, setAlternateIndex] = useState(0);

  useEffect(() => {
    if (!shouldAlternateAnimation) return undefined;
    // 两段停留时长可能不同，用链式 timeout 而非固定间隔
    const holdMs = [thirdHoldMs, fourthHoldMs];
    let cancelled = false;
    let timer = 0;
    let current = 0;
    setAlternateIndex(0);
    const schedule = () => {
      timer = window.setTimeout(() => {
        if (cancelled) return;
        current = (current + 1) % holdMs.length;
        setAlternateIndex(current);
        schedule();
      }, holdMs[current]);
    };
    schedule();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [shouldAlternateAnimation, thirdHoldMs, fourthHoldMs]);

  // source 与 charge_source 都配了图时交替显示；
  // 裁剪编辑期间固定显示主图避免画面跳动，导出截图期间同样交出控制权、只保留主图
  const captureFrameIndex = useWidgetCaptureFrameIndex();
  const shouldAlternateBackground =
    Boolean(data?.source) &&
    Boolean(data?.charge_source) &&
    !isCropEditingNode &&
    captureFrameIndex === null;
  const [backgroundIndex, setBackgroundIndex] = useState(0);

  useEffect(() => {
    if (!shouldAlternateBackground) {
      setBackgroundIndex(0);
      return undefined;
    }
    const timer = window.setInterval(() => {
      setBackgroundIndex((prev) => (prev === 0 ? 1 : 0));
    }, BACKGROUND_ALTERNATE_HOLD_MS);
    return () => {
      window.clearInterval(timer);
    };
  }, [shouldAlternateBackground]);

  if (!data) return null;
  const size = data.size;
  // 只配了其中一张时回退显示有值的那张
  const backgroundSource =
    shouldAlternateBackground && backgroundIndex === 1
      ? data.charge_source
      : data.source || data.charge_source;

  const firstImageAnimation = data?.firstImageAnimation;
  const secondImageAnimation = data?.secondImageAnimation;
  const thirdImageAnimation = data?.thirdImageAnimation;
  const fourthImageAnimation = data?.fourthImageAnimation;
  const hasAnimationFields =
    Object.prototype.hasOwnProperty.call(data, 'firstImageAnimation')
    || Object.prototype.hasOwnProperty.call(data, 'secondImageAnimation')
    || Object.prototype.hasOwnProperty.call(data, 'thirdImageAnimation')
    || Object.prototype.hasOwnProperty.call(data, 'fourthImageAnimation');
  const animationConfigs = [
    firstImageAnimation,
    secondImageAnimation,
    thirdImageAnimation,
    fourthImageAnimation,
  ].filter(Boolean);

  // 交替期间被隐藏的那一层，按对象引用比对，不依赖过滤后的下标
  const hiddenAnimationConfig = shouldAlternateAnimation
    ? alternateIndex === 0
      ? fourthImageAnimation
      : thirdImageAnimation
    : null;

  const resolveAnimationCategory = (animationConfig: any, index: number) => {
    const categoryValue = Number(animationConfig?.animationCategory);
    if (Number.isFinite(categoryValue)) {
      return categoryValue;
    }
    return index === 0 ? 0 : 1;
  };

  const getAnimationLayerStyle = (animationConfig: any, category: number) => {
    if (!animationConfig || typeof animationConfig !== 'object') return null;
    const {
      imageHeight,
      imageWidth,
      animationType,
      padding,
      crossPadding,
      duration,
      distance,
    } = animationConfig ?? {};
    const width = Number(imageWidth) || 40;
    const height = Number(imageHeight) || 40;
    const axis = animationType === 0 || animationType === 1 ? 'y' : 'x';
    const absDistance = Math.abs(distance ?? 0);
    const isReverse = animationType === 1 || animationType === 3;
    const startOffset = 0;
    const endOffset = isReverse ? -absDistance : absDistance;
    const resolvedCrossPadding = Number(crossPadding);
    const resolvedPadding = Number(padding);
    const isCrossCentered = resolvedCrossPadding === -1;
    const left = isCrossCentered
      ? `calc(50% - ${width / 2}px)`
      : `${Number.isFinite(resolvedCrossPadding) ? resolvedCrossPadding : 0}px`;
    const top = `${Number.isFinite(resolvedPadding) ? resolvedPadding : 0}px`;

    const baseStyle: CSSProperties = {
      position: 'absolute',
      width: `${width}px`,
      height: `${height}px`,
      borderRadius: 8,
      boxSizing: 'border-box',
      overflow: 'hidden',
      zIndex: 8,
      left,
      top,
      '--xyflow-time4-start-offset': `${startOffset}px`,
      '--xyflow-time4-end-offset': `${endOffset}px`,
    } as CSSProperties;
    const mainPadding = `${Number.isFinite(resolvedPadding) ? resolvedPadding : 0}px`;
    if (axis === 'x') {
      if (isReverse) {
        baseStyle.left = 'auto';
        baseStyle.right = mainPadding;
      } else {
        baseStyle.left = mainPadding;
      }
      baseStyle.top = isCrossCentered
        ? `calc(50% - ${height / 2}px)`
        : `${Number.isFinite(resolvedCrossPadding) ? resolvedCrossPadding : 0}px`;
    } else if (isReverse) {
      baseStyle.top = 'auto';
      baseStyle.bottom = mainPadding;
    }
    if (category === 0) {
      baseStyle.animation = `${Math.max(Number(duration) || 0, 0.1)}s ease-in-out infinite ${
        axis === 'x' ? 'xyflow-time4-move-x' : 'xyflow-time4-move-y'
      }`;
      return baseStyle;
    }
    if (category === 1) {
      const rawRotateDuration = Number(animationConfig?.duration2 ?? duration);
      const rotateDuration = Math.max(Math.abs(rawRotateDuration) || 0, 0.1);
      const rotateDirection = rawRotateDuration < 0 ? 'reverse' : 'normal';
      baseStyle.animation = `${rotateDuration}s linear infinite xyflow-time5-rotate`;
      baseStyle.animationDirection = rotateDirection;
      // baseStyle.transformOrigin = '50% 50%';
      return baseStyle;
    }
    return baseStyle;
  };

  const renderAnimationLayer = (animationConfig: any, index: number) => {
    const category = resolveAnimationCategory(animationConfig, index);
    const style = getAnimationLayerStyle(animationConfig, category);
    if (!style) return null;
    const source = animationConfig?.source;
    const isAlternateHidden =
      hiddenAnimationConfig != null && animationConfig === hiddenAnimationConfig;
    return (
      <div
        key={`anim-layer-${index}`}
        style={isAlternateHidden ? { ...style, opacity: 0 } : style}
      >
        {source ? (
          <img
            src={source}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              background: category === 1 ? 'rgba(99, 102, 241, 0.28)' : 'rgba(59, 130, 246, 0.35)',
              border: category === 1
                ? '1px solid rgba(99, 102, 241, 0.75)'
                : '1px solid rgba(59, 130, 246, 0.85)',
              borderRadius: 8,
              boxSizing: 'border-box',
            }}
          />
        )}
      </div>
    );
  };

  
  return (
    <div className={`size_${data?.size}`} style={{
      transform: `scale(${scale}, ${scale})`,
      transformOrigin: '0 0',
      backgroundColor: '#ffffff',
      overflow: isCropEditingNode ? 'visible' : 'hidden',
      borderRadius: `${data.radius ?? 0}px`,
      boxSizing: 'border-box',
      position: 'relative',
      // padding: '20px 16px'
    }}>
      {hasAnimationFields
        ? animationConfigs.map((item: any, index: number) => renderAnimationLayer(item, index))
        : null}
      <CropEditableImage
        nodeId={props.id}
        source={backgroundSource}
        radius={data.radius}
        cropProps={data.crop_props}
      />
      {size === 3 && (
        <div style={{
          display: 'flex',
          position: 'relative',
          zIndex: 9,
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{
            ...getTextStyle(props.parentId, data.title),
            marginBottom: 113,
          }}>
            {data?.title.content}
          </div>
          <div
            style={{
              ...getTextStyle(props.parentId, data.battery),
            }}
          >
            100%
          </div>
        </div>
      )}
      {size === 2 && (
        <div style={{
          display: 'flex',
          position: 'relative',
          marginLeft: '50%',
          marginRight: 30,
          zIndex: 9,
          flexDirection: 'column',
          // width: '50%',
          height: '100%',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{
            ...getTextStyle(props.parentId, data.title),
            marginBottom: 5,
            width: '100%',
            textAlign: 'right',
          }}>
            {data?.title.content}
          </div>
          <div
            style={{
              ...getTextStyle(props.parentId, data.battery),
            }}
          >
            100%
          </div>
        </div>
      )}
      {size === 1 && (
        <div style={{
          display: 'flex',
          position: 'relative',
          zIndex: 9,
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{
            ...getTextStyle(props.parentId, data.title),
            marginBottom: 42,
          }}>
            {data?.title.content}
          </div>
          <div
            style={{
              ...getTextStyle(props.parentId, data.battery),
            }}
          >
            100%
          </div>
        </div>
      )}
    </div>
  );
}
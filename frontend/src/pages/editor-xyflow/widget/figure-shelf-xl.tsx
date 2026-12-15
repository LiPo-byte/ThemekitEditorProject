// import CropEditableImage from '../components/CropEditableImage';
// import { useEditorCropEditingNodeId, useEditorCropToolOpen } from '../context';
import {
  getExtraLargeWidgetFrames,
  getExtraLargeWidgetSize,
  parseExtraLargeWidgetFrame,
} from './extra-large-config';

const FIGURE_SHELF_TYPE = 19;
/** frame 高度百分比相对画布高度的 layoutType；其余 layout 的高度相对画布宽度（格子是正方形） */
const HEIGHT_BY_HEIGHT_LAYOUTS = [1, 6];

export default function FigureShelfXL(props: any) {
  const data = props.data;
  const scale = props.scale || 1;
  if (!data) return null;
  const frames = getExtraLargeWidgetFrames(FIGURE_SHELF_TYPE, data.layoutType);
  const canvasSize = getExtraLargeWidgetSize(data.type, data.layoutType);
  const heightByWidth = !HEIGHT_BY_HEIGHT_LAYOUTS.includes(Number(data.layoutType ?? 0));
  const elwFigureIconSourceList = Array.isArray(data.elwFigureIconSource)
    ? data.elwFigureIconSource
    : [];
  const elwFigureIconAngleList = Array.isArray(data.angles)
    ? data.angles
    : [];
  return (
    <div
      style={{
        width: canvasSize.width,
        height: canvasSize.height,
        transform: `scale(${scale}, ${scale})`,
        transformOrigin: '0 0',
        backgroundColor: data.elw_extra_bg_icon?.source ? 'none' : '#ffffff',
        borderRadius: `${data.radius ?? 0}px`,
        boxSizing: 'border-box',
        position: 'relative',
      }}
    >
      {data.elw_figure_shelf_icon?.source && (
        <img
          style={{position: 'absolute', zIndex: 2, width: '100%', height: '100%', objectFit: 'cover' }}
          src={data.elw_figure_shelf_icon.source}
          alt=""
        />
      )}
      {data.elw_extra_bg_icon?.source && (
        <img
          style={{ position: 'absolute', zIndex: 1, width: '100%', height: '100%', objectFit: 'cover' }}
          src={data.elw_extra_bg_icon.source}
          alt=""
        />
      )}
      {frames.map((frame, index) => {
        const parsed = parseExtraLargeWidgetFrame(frame);
        const { left, width } = parsed;
        const height = heightByWidth
          ? (parsed.height * canvasSize.width) / canvasSize.height
          : parsed.height;
        const top = parsed.top + (parsed.height - height) / 2;
        const elwFigureIconSource = elwFigureIconSourceList[index];
        return (
          <div
            key={frame}
            // 导出 preview 时按这个标记隐藏空槽位的占位
            data-xl-placeholder={elwFigureIconSource?.source ? undefined : ''}
            style={{
              position: 'absolute',
              zIndex: 2,
              left: `${left}%`,
              top: `${top}%`,
              width: `${width}%`,
              height: `${height}%`,
              // borderRadius: '10px',
              // 有的模板第一个槽位铺满整个画面，占位色必须半透明，否则会盖住背景图
              background: elwFigureIconSource?.source
                ? 'none'
                : 'rgba(139, 139, 139, 0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {elwFigureIconSource?.source ? (
              <img
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `rotate(${elwFigureIconAngleList[index]}deg)` }}
                // style={{ width: '100%', objectFit: 'cover', transform: `rotate(${elwFigureIconAngleList[index]}deg)` }}
                src={elwFigureIconSource.source}
                alt=""
              />
            ) : (
              index + 1
            )}
          </div>
        );
      })}
    </div>
  );
}

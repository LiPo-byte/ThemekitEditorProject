import CropEditableImage from '../components/CropEditableImage';
import { useEditorCropEditingNodeId, useEditorCropToolOpen } from '../context';
import {
  EXTRA_LARGE_WIDGET_SIZE,
  getExtraLargeWidgetFrames,
  parseExtraLargeWidgetFrame,
} from './extra-large-config';

const LAUNCHER_TYPE = 14;

export default function LauncherXL(props: any) {
  const data = props.data;
  const scale = props.scale || 1;
  const cropToolOpen = useEditorCropToolOpen();
  const cropEditingNodeId = useEditorCropEditingNodeId();
  if (!data) return null;
  const isCropEditingNode = cropToolOpen && cropEditingNodeId === props.id;
  const frames = getExtraLargeWidgetFrames(LAUNCHER_TYPE, data.layoutType);
  const appLinksSource = Array.isArray(data.appLinksSource)
    ? data.appLinksSource
    : [];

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
        overflow: isCropEditingNode ? 'visible' : 'hidden',
        position: 'relative',
      }}
    >
      <CropEditableImage
        nodeId={props.id}

        source={data.elwExtraBgIcon?.source ?? data.source}
        radius={data.radius}
        cropProps={data.crop_props}
      />
      {frames.map((frame, index) => {
        const { left, top, width, height } = parseExtraLargeWidgetFrame(frame);
        const appsource = appLinksSource[index];
        return (
          <div
            key={frame}
            // 导出 preview 时按这个标记隐藏空槽位的占位
            data-xl-placeholder={appsource?.source ? undefined : ''}
            style={{
              position: 'absolute',
              zIndex: 2,
              left: `${left}%`,
              top: `${top}%`,
              width: `${width}%`,
              height: `${height}%`,
              // borderRadius: '10px',
              // 有的模板第一个槽位铺满整个画面，占位色必须半透明，否则会盖住背景图
              background: appsource?.source
                ? 'none'
                : 'rgba(139, 139, 139, 0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {appsource?.source ? (
              <img
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                src={appsource.source}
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

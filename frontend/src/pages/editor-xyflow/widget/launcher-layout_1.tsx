import CropEditableImage from '../components/CropEditableImage';
// import GridSpanLayout from '@/pages/editor-xyflow/components/GridSpanLayout';
import {
  useEditorCropEditingNodeId,
  useEditorCropToolOpen,
} from '../context';
import { resolveWidgetFontFamily } from './util';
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

type SlotRect = { left: number; top: number; width: number; height: number };

/** medium / large 每个槽位的绝对位置（px），下标与 appLinksSource 一一对应 */
const SLOT_RECTS: Record<number, SlotRect[]> = {
  2: [
    { left: 13, top: 9, width: 144, height: 64 },
    { left: 173, top: 9, width: 64, height: 64 },
    { left: 253, top: 9, width: 64, height: 64 },
    { left: 13, top: 83, width: 64, height: 64 },
    { left: 93, top: 83, width: 64, height: 64 },
    { left: 173, top: 83, width: 144, height: 64 },
  ],
  3: [
    { left: 13, top: 20, width: 144, height: 64 },
    { left: 173, top: 20, width: 64, height: 64 },
    { left: 253, top: 20, width: 64, height: 64 },
    { left: 13, top: 100, width: 64, height: 144 },
    { left: 93, top: 100, width: 64, height: 144 },
    { left: 173, top: 100, width: 144, height: 144 },
    { left: 13, top: 260, width: 144, height: 64 },
    { left: 173, top: 260, width: 64, height: 64 },
    { left: 253, top: 260, width: 64, height: 64 },
  ],
};

export default function LauncherLayout_1(props: any) {
  const data = props.data;
  const scale = props.scale || 1;
  if (!data) return null;
  const size = data.size;
  const cropToolOpen = useEditorCropToolOpen();
  const cropEditingNodeId = useEditorCropEditingNodeId();
  const isCropEditingNode = cropToolOpen && cropEditingNodeId === props.id;
  // const appLinks = Array.isArray(data.appLinks) ? data.appLinks : [];
  const title = data.title;
  const appLinksSource = Array.isArray(data.appLinksSource) ? data.appLinksSource : [];


  // const layoutTemplate = layoutTemplateMap[data.size ?? 1] || layoutTemplateMap[1];
  // const cellCount = Math.max(1, appLinks.length);
  // const points = layoutTemplate.slice(0, cellCount);

  const box: any = (displayIndex: number) => {
    const index = displayIndex - 1;
    const appsource = appLinksSource[index];
    return (
      <div style={{
        width: '100%',
        height: '100%',
        borderRadius: '10px',
        background: appsource?.source ? 'none' : '#f6efe9',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}>
        {appsource?.source ? <>
        <img style={{ width: '100%', height: '100%', objectFit: 'cover' }} src={appsource.source} alt="" />
        </> : displayIndex}
      </div>
    )
  }

  const renderSlot = (rect: SlotRect, index: number) => {
    const source = appLinksSource[index]?.source;
    return (
      <div
        key={index}
        style={{
          position: 'absolute',
          ...rect,
          borderRadius: '10px',
          background: '#f6efe9',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {source ? (
          <img style={{ width: '100%', height: '100%', objectFit: 'cover' }} src={source} alt="" />
        ) : (
          index + 1
        )}
      </div>
    );
  };
  return (
    <div
      className={`size_${data?.size}`}
      style={{
        transform: `scale(${scale}, ${scale})`,
        transformOrigin: '0 0',
        backgroundColor: '#ffffff',
        borderRadius: `${data.radius ?? 0}px`,
        boxSizing: 'border-box',
        overflow: isCropEditingNode ? 'visible' : 'hidden',
        display: 'flex',
        position: 'relative',
        padding: 0,
      }}
    >
      <CropEditableImage
        nodeId={props.id}
        source={data.source}
        radius={data.radius}
        cropProps={data.crop_props}
      />

      {size === 3 ? (
        <div style={{position: 'relative', zIndex: 2}}>
          {SLOT_RECTS[3].map(renderSlot)}
        </div>
      ) : null }

      {size === 2 ? (

        <div style={{position: 'relative', zIndex: 2}}>
          {SLOT_RECTS[2].map(renderSlot)}
        </div>
      ) : null }
      { size === 1 ? (
        <div style={{
          position: 'absolute',
          zIndex: 2,
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}>
          {box(1)}
        </div>
      ) : null }

      {title && title.content ? (
        <div style={{
          zIndex: 2,
          ...getTextStyle(props.parentId, data?.title),
          position: 'absolute',
          transform: 'translate(-23px, 0%)',
          left: '40%',
          bottom: '20px',
        }} >{title.content}</div>
      ) : null}
    </div>
  );
}

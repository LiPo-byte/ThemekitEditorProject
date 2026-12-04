import CropEditableImage from '../components/CropEditableImage';
import { useEditorCropEditingNodeId, useEditorCropToolOpen } from '../context';
import {
  EXTRA_LARGE_WIDGET_SIZE,
} from './extra-large-config';
import { resolveWidgetFontFamily } from './util';

/** spec 只给了 battery 的中心点；date / time 的中心点按 preview.gif 量出（相对 XL 画面的百分比） */
const TEXT_CENTER_FALLBACK = {
  date: { x: 50, y: 8.76 },
  time: { x: 50, y: 17.43 },
  battery: { x: 31.35, y: 62.67 },
};

/** spec 里的 "w31.35" / "h62.67" → 31.35 */
const parsePercent = (value: any, fallback: number) => {
  const num = Number(String(value ?? '').replace(/[wh]/g, ''));
  return Number.isFinite(num) && String(value ?? '') !== '' ? num : fallback;
};

const getCenteredTextStyle = (
  parentId: string | undefined,
  textData: any,
  fallback: { x: number; y: number },
) => ({
  position: 'absolute' as const,
  zIndex: 2,
  left: `${parsePercent(textData?.centerX, fallback.x)}%`,
  top: `${parsePercent(textData?.centerY, fallback.y)}%`,
  transform: 'translate(-50%, -50%)',
  fontSize: textData?.textSize ?? 14,
  fontFamily: resolveWidgetFontFamily(parentId, textData?.font),
  opacity: textData?.alpha ?? 1,
  color: textData?.textColor ?? '#000000',
  lineHeight: 1,
  whiteSpace: 'nowrap' as const,
  pointerEvents: 'none' as const,
});

export default function BatteryXL_1(props: any) {
  const data = props.data;
  const scale = props.scale || 1;
  const cropToolOpen = useEditorCropToolOpen();
  const cropEditingNodeId = useEditorCropEditingNodeId();
  if (!data) return null;
  const isCropEditingNode = cropToolOpen && cropEditingNodeId === props.id;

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
        overflow: isCropEditingNode ? 'visible' : 'hidden',
      }}
    >
      <CropEditableImage
        nodeId={props.id}
        source={data.elwExtraBgIcon?.source}
        radius={data.radius}
        cropProps={data.crop_props}
      />
      <div
        style={getCenteredTextStyle(
          props.parentId,
          data.date,
          TEXT_CENTER_FALLBACK.date,
        )}
      >
        01/09 Fri
      </div>
      <div
        style={getCenteredTextStyle(
          props.parentId,
          data.time,
          TEXT_CENTER_FALLBACK.time,
        )}
      >
        10:09
      </div>
      <div
        style={getCenteredTextStyle(
          props.parentId,
          data.battery,
          TEXT_CENTER_FALLBACK.battery,
        )}
      >
        100%
      </div>
    </div>
  );
}

import type { ComponentType } from 'react';
import TimeLayout_0 from './widget/time-layout_0';
import TimeLayout_1 from './widget/time-layout_1';
import TimeLayout_2 from './widget/time-layout_2';
import TimeLayout_3 from './widget/time-layout_3';
import TimeLayout_4 from './widget/time-layout_4';
import TimeLayout_5 from './widget/time-layout_5';
import TimeLayout_6 from './widget/time-layout_6';
import pureimageLayout_0 from './widget/pureimage-layout_0';
import quotationLayout_0 from './widget/quotation-layout_0';
import calendarLayout_0 from './widget/calendar-layout_0';
import calendarLayout_1 from './widget/calendar-layout_1';
import calendarLayout_2 from './widget/calendar-layout_2';
import countdownLayout_0 from './widget/countdown-layout_0';
import launcherLayout_0 from './widget/launcher-layout_0';
import launcherLayout_1 from './widget/launcher-layout_1';
import launcherLayout_5 from './widget/launcher-layout_5';
import launcherLayout_6 from './widget/launcher-layout_6';
import launcherLayout_7 from './widget/launcher-layout_7';
import launcherLayout_8 from './widget/launcher-layout_8';
import launcherLayout_9 from './widget/launcher-layout_9';
import launcherXL from './widget/launcher-xl';
import batteryXL_0 from './widget/battery-xl_0';
import batteryXL_1 from './widget/battery-xl_1';
import figureShelfXL from './widget/figure-shelf-xl';
import dynamicLayout_0 from './widget/dynamic-layout_0';
import batteryLayout_0 from './widget/battery-layout_0';
import batteryLayout_1 from './widget/battery-layout_1';
import batteryLayout_2 from './widget/battery-layout_2';
import DigitalLayout_0 from './widget/digital-layout_0';
import WeatherLayout_0 from './widget/weather-layout_0';
import WeatherLayout_1 from './widget/weather-layout_1';
import WeatherLayout_2 from './widget/weather-layout_2';
import ClockLayout_0 from './widget/clock-layout_0';
import ClockLayout_1 from './widget/clock-layout_1';
import MusicLayout_0 from './widget/music-layout_0';
import TimeMixBatteryLayout_0 from './widget/timemixbattery-layout_0';
import TimeMixCalendarMixBatteryLayout_0 from './widget/timemixcalendarmixbattery-layout_0';
import TimeMixCalendarMixBatteryLayout_1 from './widget/timemixcalendarmixbattery-layout_1';
import ClockMixBatteryLayout_0 from './widget/clockmixbattery-layout_0';
import LockBatteryRect_0 from './lockwidget/battery-rect_0';
import LockCalendarRect_0 from './lockwidget/calendar-rect_0';
import LockWeatherCircle_1 from './lockwidget/weather-circle_1';
import LockWeatherCircle_2 from './lockwidget/weather-circle_2';
import LockWeatherCircle_3 from './lockwidget/weather-circle_3';
import LockWeatherCircle_4 from './lockwidget/weather-circle_4';
import LockWeatherRect_1 from './lockwidget/weather-rect_1';
import LockWeatherRect_2 from './lockwidget/weather-rect_2';
import LockWeatherRect_3 from './lockwidget/weather-rect_3';
import LockWeatherRect_4 from './lockwidget/weather-rect_4';
import LockWeatherRect_5 from './lockwidget/weather-rect_5';
import LockWeatherRect_6 from './lockwidget/weather-rect_6';
import LockDynamicRect_0 from './lockwidget/dynamic-rect_0';
import LockDynamicCircle_0 from './lockwidget/dynamic-circle_0';
import LockStaticRect_0 from './lockwidget/static-rect_0';
import LockStaticCircle_0 from './lockwidget/static-circle_0';
import LockQuotationRect_0 from './lockwidget/quotation-rect_0';
import LockCustomInLine_0 from './lockwidget/custominline-inline_0';
import LockCountDownRectNoDIY_0 from './lockwidget/countdown-rect_nodiy_0';
import LockCountDownRectDIY_0 from './lockwidget/countdown-rect_diy_0';
import LockCountDownRectDIY_1 from './lockwidget/countdown-rect_diy_1';
import LockHealthRect_0 from './lockwidget/health-rect_0';
import LockHealthRect_1 from './lockwidget/health-rect_1';
import LockHealthCircle_0 from './lockwidget/health-circle_0';
import LockHealthCircle_1 from './lockwidget/health-circle_1';
import LockHealthCircle_2 from './lockwidget/health-circle_2';
import LockHealthInLine_0 from './lockwidget/health-inline_0';

import LockLauncherRect_0 from './lockwidget/launcher-rect_0';
import LockLauncherCircle_0 from './lockwidget/launcher-circle_0';

import WatchFacePhotoStatic1 from './watchface/watchface-photo-static_1';
import WatchFacePhotoDynamic1 from './watchface/watchface-photo-dynamic_1';
import WatchFacePhoto2 from './watchface/watchface-photo_2';
import WatchFacePortraits from './watchface/watchface-portraits';

import Icon from './icon';
import PlatformGroupNode from './components/PlatformGroupNode';
import { withLockCaptureTheme } from './util/lockCaptureTheme';
import Wallpaper from './wallpaper/wallpaper';
import LiveWallpaper from './wallpaper/live-wallpaper';
import LottieWallpaper from './wallpaper/lottie_wallpaper';
import Sticker from './sticker/sticker';
import ChargingAnimation from './charginganimation/charging-animation';
import controlCenterSource from './control_center/control-center-source';
import controlCenterToggle from './control_center/control-center-toggle';
import StatusBar from './components/status_bar/status-bar';
// import PreviewLong from './theme/preview_long';
// import PreviewShort from './theme/preview_short';
// import ListView from './theme/list_view';
// import PreviewLongIpad from './theme/preview_long_ipad';
// import ListViewIpad from './theme/list_view_ipad';

/** 不含 preview，避免与 icon/preview 循环依赖 */
const rawXyFlowTypeNodeType: Record<string, ComponentType<any>> = {
  platform_group: PlatformGroupNode,
  time_0: TimeLayout_0,
  time_1: TimeLayout_1,
  time_2: TimeLayout_2,
  time_3: TimeLayout_3,
  time_4: TimeLayout_4,
  time_5: TimeLayout_5,
  time_6: TimeLayout_6,
  pureimage_0: pureimageLayout_0,
  quotation_0: quotationLayout_0,
  calendar_0: calendarLayout_0,
  calendar_1: calendarLayout_1,
  calendar_2: calendarLayout_2,
  countdown_0: countdownLayout_0,
  launcher_0: launcherLayout_0,
  launcher_1: launcherLayout_1,
  launcher_5: launcherLayout_5,
  launcher_6: launcherLayout_6,
  launcher_7: launcherLayout_7,
  launcher_8: launcherLayout_8,
  launcher_9: launcherLayout_9,
  launcher_xl_0: launcherXL,
  launcher_xl_1: launcherXL,
  launcher_xl_5: launcherXL,
  launcher_xl_6: launcherXL,
  launcher_xl_7: launcherXL,
  launcher_xl_8: launcherXL,
  launcher_xl_9: launcherXL,
  figure_shelf_xl_0: figureShelfXL,
  figure_shelf_xl_1: figureShelfXL,
  figure_shelf_xl_2: figureShelfXL,
  figure_shelf_xl_3: figureShelfXL,
  figure_shelf_xl_4: figureShelfXL,
  figure_shelf_xl_5: figureShelfXL,
  figure_shelf_xl_6: figureShelfXL,
  battery_xl_0: batteryXL_0,
  battery_xl_1: batteryXL_1,
  dynamic_0: dynamicLayout_0,
  battery_0: batteryLayout_0,
  battery_1: batteryLayout_1,
  battery_2: batteryLayout_2,
  digital_0: DigitalLayout_0,
  weather_0: WeatherLayout_0,
  weather_1: WeatherLayout_1,
  weather_2: WeatherLayout_2,
  clock_0: ClockLayout_0,
  clock_1: ClockLayout_1,
  music_0: MusicLayout_0,
  timemixbattery_0: TimeMixBatteryLayout_0,
  timemixcalendarmixbattery_0: TimeMixCalendarMixBatteryLayout_0,
  timemixcalendarmixbattery_1: TimeMixCalendarMixBatteryLayout_1,
  clockmixbattery_0: ClockMixBatteryLayout_0,
  lock_battery_rect_0: LockBatteryRect_0,
  lock_calendar_rect_0: LockCalendarRect_0,
  lock_weather_rect_1: LockWeatherRect_1,
  lock_weather_rect_2: LockWeatherRect_2,
  lock_weather_rect_3: LockWeatherRect_3,
  lock_weather_rect_4: LockWeatherRect_4,
  lock_weather_rect_5: LockWeatherRect_5,
  lock_weather_rect_6: LockWeatherRect_6,
  lock_weather_circle_1: LockWeatherCircle_1,
  lock_weather_circle_2: LockWeatherCircle_2,
  lock_weather_circle_3: LockWeatherCircle_3,
  lock_weather_circle_4: LockWeatherCircle_4,
  lock_dynamic_rect_0: LockDynamicRect_0,
  lock_dynamic_circle_0: LockDynamicCircle_0,
  lock_static_circle_0: LockStaticCircle_0,
  lock_static_rect_0: LockStaticRect_0,
  lock_quotation_rect_0: LockQuotationRect_0,
  lock_custominline_inline_0: LockCustomInLine_0,
  lock_countdown_rect_nodiy_0: LockCountDownRectNoDIY_0,
  lock_countdown_rect_diy_0: LockCountDownRectDIY_0,
  lock_countdown_rect_diy_1: LockCountDownRectDIY_1,
  lock_health_rect_0: LockHealthRect_0,
  lock_health_rect_1: LockHealthRect_1,
  lock_health_circle_0: LockHealthCircle_0,
  lock_health_circle_1: LockHealthCircle_1,
  lock_health_circle_2: LockHealthCircle_2,
  lock_health_inline_0: LockHealthInLine_0,
  lock_launcher_rect_0 :LockLauncherRect_0,
  lock_launcher_circle_0 :LockLauncherCircle_0,
  icon: Icon,
  wallpaper: Wallpaper,
  live_wallpaper: LiveWallpaper,
  lottie_wallpaper: LottieWallpaper,
  sticker: Sticker,
  charging_animation: ChargingAnimation,
  control_center_source: controlCenterSource,
  control_center_toggle: controlCenterToggle,
  status_bar: StatusBar,
  photo_watch_face_1_static: WatchFacePhotoStatic1,
  photo_watch_face_1_dynamic: WatchFacePhotoDynamic1,
  photo_watch_face_2: WatchFacePhoto2,
  portraits_watch_face: WatchFacePortraits,
};

/**
 * lock_* 统一套一层配色接管：导出 previewTransParent 时要求「没有背景 + 元素纯白」，
 * 而这两个颜色在所有锁屏组件里都取自 data.backgroundColor / data.focusColor。
 * 包在这里，29 个组件不用各自加代码；不在导出截图期间行为与原来完全一致。
 */
export const xyFlowTypeNodeType: Record<string, ComponentType<any>> =
  Object.fromEntries(
    Object.entries(rawXyFlowTypeNodeType).map(([nodeType, Component]) => [
      nodeType,
      nodeType.startsWith('lock_')
        ? withLockCaptureTheme(Component)
        : Component,
    ]),
  );

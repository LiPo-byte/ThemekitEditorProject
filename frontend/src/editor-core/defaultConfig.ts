import { DEFAULT_CROP_PROPS } from "@/pages/editor-xyflow/widget/base-config";

export const defaultCropProps = {
    scaleX: 1,
    scaleY: 1,
    rotation: 0,
    translateX: 0,
    translateY: 0,
};

export const DEFAULT_ICON_RADIUS = 39.96;

const withDefaultIconRadius = <T extends Record<string, Record<string, any>>>(apps: T): T => {
    const next = {} as T;
    for (const key of Object.keys(apps) as Array<keyof T>) {
        next[key] = {
            ...apps[key],
            radius: DEFAULT_ICON_RADIUS,
        };
    }
    return next;
};
export const WidgetDefaultConfig = {
    Time_LayoutType_0: {
        ios: {
          "version":0,
          "isLockScreen":false,
          "type":1,
          "textAlignment":1,
          "isGif": true,
          "sizes":[
                {
                    "size":1,
                    "name": "Time_IOS_Small",
                    "radius": 28,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "padding":16,
                    "time":{
                        "font":"AvenirNext-HeavyItalic",
                        "textSize":28,
                        "textHeight":38,
                        "textColor":"#000000",
                        "alpha":1.0
                    },
                    "day" :{
                        "font":"AvenirNext-Bold",
                        "textSize":20,
                        "textHeight":27,
                        "textColor":"#000000",
                        "alpha":1.0,
                          "topSpacing":10,
                        "bottomSpacing":10
                    },
                    "date":{
                        "font":"AvenirNext-Bold",
                        "textSize":16,
                        "textHeight":22,
                        "textColor":"#000000",
                        "alpha":1.0
                    }
                },
                {
                    "size":2,
                    "name": "Time_IOS_Medium",
                    "padding":16,
                    "radius": 28,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "time":{
                        "font":"AvenirNext-Bold",
                        "textSize":32,
                        "textHeight":44,
                        "textColor":"#000000",
                        "alpha":1.0
                    },
                    "day" :{
                        "font":"AvenirNext-Bold",
                        "textSize":28,
                        "textHeight":38,
                        "textColor":"#000000",
                        "alpha":1.0,
                          "topSpacing":14,
                        "bottomSpacing":10
                    },
                    "date":{
                        "font":"AvenirNext-Bold",
                        "textSize":18,
                        "textHeight":25,
                        "textColor":"#000000",
                        "alpha":1.0
                    }
                },
                {
                    "size":3,
                    "name": "Time_IOS_Large",
                    "padding":16,
                    "radius": 28,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "time":{
                        "font":"AvenirNext-Bold",
                        "textSize":54,
                        "textHeight":74,
                        "textColor":"#000000",
                        "alpha":1.0
                    },
                    "day" :{
                        "font":"AvenirNext-Bold",
                        "textSize":38,
                        "textHeight":52,
                        "textColor":"#000000",
                        "alpha":1.0,
                          "topSpacing":20,
                        "bottomSpacing":20
                    },
                    "date":{
                        "font":"AvenirNext-Bold",
                        "textSize":30,
                        "textHeight":41,
                        "textColor":"#000000",
                        "alpha":1.0
                    }
                }
          ]
        },
        android: {
          "version":0,
          "isLockScreen":false,
          "type":1,
          "textAlignment":1,
          "isGif": true,
          "sizes":[
                {
                    "size":1,
                    "name": "Time_Android_Small",
                    "source": "",
                    "crop_props": defaultCropProps,
                    "radius": 28,
                    "padding": 16,
                    "time":{
                        "font":"AvenirNext-Bold",
                        "textSize":28,
                        "textHeight":38,
                        "textColor":"#000000",
                        "alpha":1.0
                    },
                    "day" :{
                        "font":"AvenirNext-Bold",
                        "textSize":20,
                        "textHeight":27,
                        "textColor":"#000000",
                        "alpha":1.0,
                          "topSpacing":10,
                        "bottomSpacing":10
                    },
                    "date":{
                        "font":"AvenirNext-Bold",
                        "textSize":16,
                        "textHeight":22,
                        "textColor":"#000000",
                        "alpha":1.0
                    }
                },
                {
                    "size":2,
                    "name": "Time_Android_Medium",
                    "padding":16,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "radius": 28,
                    "time":{
                        "font":"AvenirNext-Bold",
                        "textSize":32,
                        "textHeight":44,
                        "textColor":"#000000",
                        "alpha":1.0
                    },
                    "day" :{
                        "font":"AvenirNext-Bold",
                        "textSize":28,
                        "textHeight":38,
                        "textColor":"#000000",
                        "alpha":1.0,
                          "topSpacing":14,
                        "bottomSpacing":10
                    },
                    "date":{
                        "font":"AvenirNext-Bold",
                        "textSize":18,
                        "textHeight":25,
                        "textColor":"#000000",
                        "alpha":1.0
                    }
                },
                {
                    "size":3,
                    "name": "Time_Android_Large",
                    "padding":16,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "radius": 28,
                    "time":{
                        "font":"AvenirNext-Bold",
                        "textSize":54,
                        "textHeight":74,
                        "textColor":"#000000",
                        "alpha":1.0
                    },
                    "day" :{
                        "font":"AvenirNext-Bold",
                        "textSize":38,
                        "textHeight":52,
                        "textColor":"#000000",
                        "alpha":1.0,
                          "topSpacing":20,
                        "bottomSpacing":20
                    },
                    "date":{
                        "font":"AvenirNext-Bold",
                        "textSize":30,
                        "textHeight":41,
                        "textColor":"#000000",
                        "alpha":1.0
                    }
                }
          ]
        }
    },
    Time_LayoutType_0_1: {
        ios: {
          "version":0,
          "isLockScreen":false,
          "type":1,
          "textAlignment":1,
          "isGif": true,
          "sizes":[
                {
                    "size":1,
                    "name": "Time_IOS_Small",
                    "source": "",
                    "crop_props": defaultCropProps,
                    "radius": 28,
                    "padding":16,
                    "time":{
                        "font":"AvenirNext-Bold",
                        "textSize":28,
                        "textHeight":38,
                        "textColor":"#000000",
                        "alpha":1.0
                    },
                    "AmAndPm": {
                      show: true,
                    }
                },
                {
                    "size":2,
                    "name": "Time_IOS_Medium",
                    "padding":16,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "radius": 28,
                    "time":{
                        "font":"AvenirNext-Bold",
                        "textSize":32,
                        "textHeight":44,
                        "textColor":"#000000",
                        "alpha":1.0
                    },
                    "AmAndPm": {
                      show: true,
                    }
                },
                {
                    "size":3,
                    "name": "Time_IOS_Large",
                    "padding":16,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "radius": 28,
                    "time":{
                        "font":"AvenirNext-Bold",
                        "textSize":54,
                        "textHeight":74,
                        "textColor":"#000000",
                        "alpha":1.0
                    },
                    "AmAndPm": {
                      show: true,
                    }
                }
          ]
        },
        android: {
          "version":0,
          "isLockScreen":false,
          "type":1,
          "textAlignment":1,
          "isGif": true,
          "sizes":[
                {
                    "size":1,
                    "name": "Time_Android_Small",
                    "padding":16,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "radius": 28,
                    "time":{
                        "font":"AvenirNext-Bold",
                        "textSize":28,
                        "textHeight":38,
                        "textColor":"#000000",
                        "alpha":1.0
                    },
                    "AmAndPm": {
                      show: true,
                    }
                },
                {
                    "size":2,
                    "name": "Time_Android_Medium",
                    "padding":16,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "radius": 28,
                    "time":{
                        "font":"AvenirNext-Bold",
                        "textSize":32,
                        "textHeight":44,
                        "textColor":"#000000",
                        "alpha":1.0
                    },
                    "AmAndPm": {
                      show: true,
                    }
                },
                {
                    "size":3,
                    "name": "Time_Android_Large",
                    "source": "",
                    "crop_props": defaultCropProps,
                    "radius": 28,
                    "padding":16,
                    "time":{
                        "font":"AvenirNext-Bold",
                        "textSize":54,
                        "textHeight":74,
                        "textColor":"#000000",
                        "alpha":1.0
                    },
                    "AmAndPm": {
                      show: true,
                    }
                }
          ]
        }
    },
    Time_LayoutType_1: {
        ios: {
          "version":0,
          "isLockScreen":false,
          "type":1,
          "isGif": true,
          "sizes":[
                {
                    "size":1,
                    "layoutType": 1,
                    "name": "Time_IOS_Small",
                    "radius": 28,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "padding":16,
                    "time":{
                        "textAlignment":3,
                        "font":"AvenirNext-Heavy",
                        "textSize":43,
                        "textHeight":59,
                        "textColor":"#8C511B",
                        "alpha":1.0
                    },
                    "day" :{
                        "font":"Helvetica Neue-Bold",
                        "textSize":17,
                        "textHeight":21,
                        "textColor":"#8C511B",
                        "alpha":1.0,
                        "topSpacing":8,
                        "bottomSpacing":8
                    },
                    "date":{
                        "font":"PingFangSC-Semibold",
                        "textSize":11,
                        "textHeight":15,
                        "textColor":"#8C511B",
                        "alpha":1.0
                    }
                },
                {
                    "size":2,
                    "layoutType": 1,
                    "name": "Time_IOS_Medium",
                    "radius": 28,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "padding":16,
                    "time":{
                        "textAlignment":3,
                        "font":"AvenirNext-HeavyItalic",
                        "textSize":53,
                        "textHeight":72,
                        "textColor":"#8C511B",
                        "alpha":1.0
                    },
                    "day" :{
                        "font":"PingFangSC-Semibold",
                        "textSize":20,
                        "textHeight":28,
                        "textColor":"#8C511B",
                        "alpha":1.0,
                        "topSpacing":0,
                        "bottomSpacing":5
                    },
                    "date":{
                        "font":"PingFangSC-Semibold",
                        "textSize":13,
                        "textHeight":18,
                        "textColor":"#8C511B",
                        "alpha":1.0
                    }
                },
                {
                    "size":3,
                    "layoutType": 1,
                    "name": "Time_IOS_Large",
                    "radius": 28,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "padding":16,
                    "time":{
                        "textAlignment":3,
                        "font":"AvenirNext-HeavyItalic",
                        "textSize":110,
                        "textHeight":150,
                        "textColor":"#8C511B",
                        "alpha":1.0
                    },
                    "day" :{
                        "font":"PingFangSC-Semibold",
                        "textSize":33,
                        "textHeight":46,
                        "textColor":"#8C511B",
                        "alpha":1.0,
                         "topSpacing":18,
                        "bottomSpacing":10
                    },
                    "date":{
                        "font":"PingFangSC-Semibold",
                        "textSize":22,
                        "textHeight":31,
                        "textColor":"#8C511B",
                        "alpha":1.0
                    }
                },
          ]
        },
        android: {
            "version":0,
            "isLockScreen":false,
            "type":1,
            "isGif": true,
            "sizes":[
                  {
                      "size":1,
                      "layoutType": 1,
                      "name": "Time_Android_Small",
                      "radius": 28,
                      "source": "",
                      "crop_props": defaultCropProps,
                      "padding":16,
                      "time":{
                          "textAlignment":3,
                          "font":"AvenirNext-Heavy",
                          "textSize":43,
                          "textHeight": 59,
                          "textColor":"#8C511B",
                          "alpha":1.0
                      },
                      "day" :{
                          "font":"Helvetica Neue-Bold",
                          "textSize":17,
                          "textHeight":21,
                          "textColor":"#8C511B",
                          "alpha":1.0,
                          "topSpacing":8,
                          "bottomSpacing":8
                      },
                      "date":{
                          "font":"PingFangSC-Semibold",
                          "textSize":11,
                          "textHeight":15,
                          "textColor":"#8C511B",
                          "alpha":1.0
                      }
                  },
                  {
                      "size":2,
                      "layoutType": 1,
                      "name": "Time_Android_Medium",
                      "radius": 28,
                      "source": "",
                      "crop_props": defaultCropProps,
                      "padding":16,
                      "time":{
                          "textAlignment":3,
                          "font":"AvenirNext-HeavyItalic",
                          "textSize":53,
                          "textHeight":72,
                          "textColor":"#8C511B",
                          "alpha":1.0
                      },
                      "day" :{
                          "font":"PingFangSC-Semibold",
                          "textSize":20,
                          "textHeight":28,
                          "textColor":"#8C511B",
                          "alpha":1.0,
                          "topSpacing":0,
                          "bottomSpacing":5
                      },
                      "date":{
                          "font":"PingFangSC-Semibold",
                          "textSize":13,
                          "textHeight":18,
                          "textColor":"#8C511B",
                          "alpha":1.0
                      }
                  },
                  {
                      "size":3,
                      "layoutType": 1,
                      "name": "Time_Android_Large",
                      "radius": 28,
                      "source": "",
                      "crop_props": defaultCropProps,
                      "padding":16,
                      "time":{
                          "textAlignment":3,
                          "font":"AvenirNext-HeavyItalic",
                          "textSize":110,
                          "textHeight": 150,
                          "textColor":"#8C511B",
                          "alpha":1.0
                      },
                      "day" :{
                          "font":"PingFangSC-Semibold",
                          "textSize":33,
                          "textHeight":46,
                          "textColor":"#8C511B",
                          "alpha":1.0,
                           "topSpacing":18,
                          "bottomSpacing":10
                      },
                      "date":{
                          "font":"PingFangSC-Semibold",
                          "textSize":22,
                          "textHeight":31,
                          "textColor":"#8C511B",
                          "alpha":1.0
                      }
                  },
            ]
          },
    },
    Time_LayoutType_2: {
        ios: {
          "version":0,
          "isLockScreen":false,
          "type":1,
          "textAlignment":3,
          "isGif": true,
          "sizes":[
                {
                    "size":1,
                    "layoutType": 2,
                    "name": "Time_IOS_Small",
                    "radius": 28,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "padding":16,
                    "battery": {
                        "backgroundColor": "#252020",
                        "textColor":"#252020",
                    },
                    "time":{
                        "font":"AvenirNext-Heavy",
                        "textSize":43,
                        "textHeight":59,
                        "textColor":"#8C511B",
                        "alpha":1.0
                    },
                    "day" :{
                        "font":"Helvetica Neue-Bold",
                        "textSize":17,
                        "textHeight":21,
                        "textColor":"#8C511B",
                        "alpha":1.0,
                        "topSpacing":8,
                        "bottomSpacing":8
                    },
                    "date":{
                        "font":"PingFangSC-Semibold",
                        "textSize":11,
                        "textHeight":15,
                        "textColor":"#8C511B",
                        "alpha":1.0
                    }
                },
                {
                    "size":2,
                    "layoutType": 2,
                    "name": "Time_IOS_Medium",
                    "radius": 28,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "padding":16,
                    "battery": {
                        "backgroundColor": "#252020",
                        "textColor":"#252020",
                    },
                    "time":{
                        "font":"AvenirNext-HeavyItalic",
                        "textSize":53,
                        "textHeight": 72,
                        "textColor":"#8C511B",
                        "alpha":1.0
                    },
                    "day" :{
                        "font":"PingFangSC-Semibold",
                        "textSize":20,
                        "textHeight":28,
                        "textColor":"#8C511B",
                        "alpha":1.0,
                        "topSpacing":0,
                        "bottomSpacing":5
                    },
                    "date":{
                        "font":"PingFangSC-Semibold",
                        "textSize":13,
                        "textHeight":18,
                        "textColor":"#8C511B",
                        "alpha":1.0
                    }
                },
                {
                    "size":3,
                    "layoutType": 2,
                    "name": "Time_IOS_Large",
                    "radius": 28,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "padding":16,
                    "battery": {
                        "backgroundColor": "#252020",
                        "textColor":"#252020",
                    },
                    "time":{
                        "font":"AvenirNext-HeavyItalic",
                        "textSize":110,
                        "textHeight": 150,
                        "textColor":"#8C511B",
                        "alpha":1.0
                    },
                    "day" :{
                        "font":"PingFangSC-Semibold",
                        "textSize":33,
                        "textHeight":46,
                        "textColor":"#8C511B",
                        "alpha":1.0,
                         "topSpacing":18,
                        "bottomSpacing":10
                    },
                    "date":{
                        "font":"PingFangSC-Semibold",
                        "textSize":22,
                        "textHeight":31,
                        "textColor":"#8C511B",
                        "alpha":1.0
                    }
                },
          ]
        },
        android: {
            "version":0,
            "isLockScreen":false,
            "type":1,
            "textAlignment":3,
            "isGif": true,
            "sizes":[
                  {
                      "size":1,
                      "layoutType": 2,
                      "name": "Time_Android_Small",
                      "radius": 28,
                      "source": "",
                      "crop_props": defaultCropProps,
                      "padding":16,
                      "battery": {
                            "backgroundColor": "#252020",
                            "textColor":"#252020",
                        },
                      "time":{
                          "font":"AvenirNext-Heavy",
                          "textSize":43,
                          "textHeight": 59,
                          "textColor":"#8C511B",
                          "alpha":1.0
                      },
                      "day" :{
                          "font":"Helvetica Neue-Bold",
                          "textSize":17,
                          "textHeight":21,
                          "textColor":"#8C511B",
                          "alpha":1.0,
                          "topSpacing":8,
                          "bottomSpacing":8
                      },
                      "date":{
                          "font":"PingFangSC-Semibold",
                          "textSize":11,
                          "textHeight":15,
                          "textColor":"#8C511B",
                          "alpha":1.0
                      }
                  },
                  {
                      "size":2,
                      "layoutType": 2,
                      "name": "Time_Android_Medium",
                      "radius": 28,
                      "source": "",
                      "crop_props": defaultCropProps,
                      "padding":16,
                      "battery": {
                        "backgroundColor": "#252020",
                        "textColor":"#252020",
                    },
                      "time":{
                          "font":"AvenirNext-HeavyItalic",
                          "textSize":53,
                          "textHeight":72,
                          "textColor":"#8C511B",
                          "alpha":1.0
                      },
                      "day" :{
                          "font":"PingFangSC-Semibold",
                          "textSize":20,
                          "textHeight":28,
                          "textColor":"#8C511B",
                          "alpha":1.0,
                          "topSpacing":0,
                          "bottomSpacing":5
                      },
                      "date":{
                          "font":"PingFangSC-Semibold",
                          "textSize":13,
                          "textHeight":18,
                          "textColor":"#8C511B",
                          "alpha":1.0
                      }
                  },
                  {
                      "size":3,
                      "layoutType": 2,
                      "name": "Time_Android_Large",
                      "radius": 28,
                      "source": "",
                      "crop_props": defaultCropProps,
                      "padding":16,
                      "battery": {
                        "backgroundColor": "#252020",
                        "textColor":"#252020",
                    },
                      "time":{
                          "font":"AvenirNext-HeavyItalic",
                          "textSize":110,
                          "textHeight": 150,
                          "textColor":"#8C511B",
                          "alpha":1.0
                      },
                      "day" :{
                          "font":"PingFangSC-Semibold",
                          "textSize":33,
                          "textHeight":46,
                          "textColor":"#8C511B",
                          "alpha":1.0,
                           "topSpacing":18,
                          "bottomSpacing":10
                      },
                      "date":{
                          "font":"PingFangSC-Semibold",
                          "textSize":22,
                          "textHeight":31,
                          "textColor":"#8C511B",
                          "alpha":1.0
                      }
                  },
            ]
          },
    },
    Time_LayoutType_3: {
        ios: {
          "version":0,
          "isLockScreen":false,
          "type":1,
          "textAlignment":1,
          "isGif": true,
          "sizes":[
                {
                    "size":1,
                    "name": "Time_IOS_Small",
                    "radius": 28,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "padding":16,
                    "layoutType": 3,
                    "time":{
                        "font":"AvenirNext-HeavyItalic",
                        "textSize":28,
                        "textHeight":38,
                        "textColor":"#000000",
                        "alpha":1.0,
                        "backgroundColor": "#FFFFFF"
                    },
                },
                {
                    "size":2,
                    "name": "Time_IOS_Medium",
                    "padding":16,
                    "radius": 28,
                    "layoutType": 3,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "time":{
                        "font":"AvenirNext-HeavyItalic",
                        "textSize":46,
                        "textHeight":63,
                        "textColor":"#000000",
                        "alpha": 1,
                        "backgroundColor": "#FFFFFF"
                    },
                },
                {
                    "size":3,
                    "name": "Time_IOS_Large",
                    "padding":16,
                    "radius": 28,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "layoutType": 3,
                    "time":{
                        "font":"AvenirNext-HeavyItalic",
                        "textSize":80,
                        "textHeight":109,
                        "textColor":"#000000",
                        "alpha": 1,
                        "backgroundColor": "#FFFFFF"
                    },
                }
          ]
        },
        android: {
          "version":0,
          "isLockScreen":false,
          "type":1,
          "textAlignment":1,
          "isGif": true,
          "sizes":[
                {
                    "size":1,
                    "name": "Time_Android_Small",
                    "source": "",
                    "crop_props": defaultCropProps,
                    "radius": 28,
                    "padding": 16,
                    "layoutType": 3,
                    "time":{
                        "font":"AvenirNext-HeavyItalic",
                        "textSize":28,
                        "textHeight":38,
                        "textColor":"#000000",
                        "alpha":1.0,
                        "backgroundColor": "#FFFFFF"
                    },
                },
                {
                    "size":2,
                    "name": "Time_Android_Medium",
                    "padding":16,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "radius": 28,
                    "layoutType": 3,
                    "time":{
                        "font":"AvenirNext-HeavyItalic",
                        "textSize":46,
                        "textHeight":63,
                        "textColor":"#000000",
                        "alpha": 1,
                        "backgroundColor": "#FFFFFF"
                    },
                },
                {
                    "size":3,
                    "name": "Time_Android_Large",
                    "padding":16,
                    "source": "",
                    "crop_props": defaultCropProps,
                    "radius": 28,
                    "layoutType": 3,
                    "time":{
                        "font":"AvenirNext-HeavyItalic",
                        "textSize": 80,
                        "textHeight": 109,
                        "textColor":"#000000",
                        "alpha":1.0,
                        "backgroundColor": "#FFFFFF"
                    },
                }
          ]
        }
    },
    Time_LayoutType_4: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":1,
            "sizes":[
             {
                 "size":1,
                 "layoutType": 4,
                 "name":"Time_IOS_Small",
                 "radius": 28,
                  "source": "",
                "crop_props": defaultCropProps,
                 "time":{
                       "font":"AvenirNext-DemiBold",
                       "textSize":21,
                       "textHeight":29,
                       "textColor":"#000000",
                       "alpha":1.0,
                       "textAlignment": 1
                 },
                 "firstImageAnimation": {
                     "animationType": 3,
                     "animationCategory": 0,
                     "padding": 4,
                     "crossPadding": 3,
                     "duration": 2,
                     "distance": 10,
                     "imageHeight": 136,
                     "imageWidth": 149,
                     "source": "",
                     "crop_props": defaultCropProps,
                 },
                 "secondImageAnimation": {
                     "animationType": 2,
                     "animationCategory": 0,
                     "padding": 18,
                     "crossPadding": 33,
                     "duration": 2,
                     "distance": 10,
                     "imageHeight": 89,
                     "imageWidth": 79,
                     "source": "",
                     "crop_props": defaultCropProps,
                 }
             }, 
             {
                 "size":2,
                 "layoutType": 4,
                 "name":"Time_IOS_Medium",
                 "radius": 28,
                 "source": "",
               "crop_props": defaultCropProps,
                 "time":{
                       "font":"AvenirNext-DemiBold",
                       "textSize":48,
                       "textHeight":66,
                       "textColor":"#000000",
                       "alpha":1.0,
                       "textAlignment": 3
                 },
                 "firstImageAnimation": {
                     "animationType": 3,
                     "animationCategory": 0,
                     "padding": 0,
                     "crossPadding": 0,
                     "duration": 2,
                     "distance": 15,
                     "imageHeight": 155,
                     "imageWidth": 170,
                     "source": "",
                     "crop_props": defaultCropProps,
                 },
                 "secondImageAnimation": {
                     "animationType": 2,
                     "animationCategory": 0,
                     "padding": 30,
                     "crossPadding": 28,
                     "duration": 2,
                     "distance": 10,
                     "imageHeight": 88,
                     "imageWidth": 66,
                     "source": "",
                     "crop_props": defaultCropProps,
                 }
             }, 
             {
                 "size":3,
                 "layoutType": 4,
                 "name":"Time_IOS_Large",
                 "radius": 28,
                 "source": "",
                 "crop_props": defaultCropProps,
                 "time":{
                       "font":"AvenirNext-DemiBold",
                       "textSize":60,
                       "textHeight":82,
                       "textColor":"#000000",
                       "alpha":1.0,
                       "textAlignment": 2
                 },
                 "firstImageAnimation": {
                     "animationType": 3,
                     "animationCategory": 0,
                     "padding": 2,
                     "crossPadding": 22,
                     "duration": 6,
                     "distance": 19,
                     "imageHeight": 300,
                     "imageWidth": 300,
                     "source": "",
                     "crop_props": defaultCropProps,
                 },
                 "secondImageAnimation": {
                     "animationType": 2,
                     "animationCategory": 0,
                     "padding": 8,
                     "crossPadding": 67,
                     "duration": 2,
                     "distance": 38,
                     "imageHeight": 200,
                     "imageWidth": 180,
                     "source": "",
                     "crop_props": defaultCropProps,
                 }
             }
            ]
         },
         android: {
            "version":0,
            "isLockScreen":false,
            "isGif": true,
            "type":1,
            "sizes":[
             {
                 "size":1,
                 "layoutType": 4,
                 "name":"Time_Android_Small",
                 "radius": 28,
                  "source": "",
                "crop_props": defaultCropProps,
                "textAlignment": 1,
                 "time":{
                       "font":"AvenirNext-DemiBold",
                       "textSize":21,
                       "textHeight":29,
                       "textColor":"#000000",
                       "alpha":1.0,
                 },
             },
             {
                 "size":2,
                 "layoutType": 4,
                 "name":"Time_Android_Medium",
                 "radius": 28,
                 "source": "",
               "crop_props": defaultCropProps,
               "textAlignment": 3,
                 "time":{
                       "font":"AvenirNext-DemiBold",
                       "textSize":48,
                       "textHeight":66,
                       "textColor":"#000000",
                       "alpha":1.0,
                 },
             }, 
             {
                 "size":3,
                 "layoutType": 4,
                 "name":"Time_Android_Large",
                 "radius": 28,
                 "source": "",
                 "crop_props": defaultCropProps,
                 "textAlignment": 2,
                 "time":{
                       "font":"AvenirNext-DemiBold",
                       "textSize":60,
                       "textHeight":82,
                       "textColor":"#000000",
                       "alpha":1.0,
                 },
             }
            ]
         }
    },
    Time_LayoutType_5: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":1,
            "sizes":[
             {
                 "size":1,
                 "layoutType": 5,
                 "name":"Time_IOS_Small",
                 "radius": 28,
                  "source": "",
                "crop_props": defaultCropProps,
                 "time":{
                       "font": "AvenirNext-BoldItalic",
                       "textSize":11,
                       "textHeight":15,
                       "textColor":"#000000",
                       "alpha":1.0,
                 },
                 "firstImageAnimation": {
                    "animationCategory": 1,
                    "animationType": 0,
                    "padding": 0,
                    "crossPadding": -1,
                    "duration": 3,
                    "distance": 10,
                    "imageHeight": 112,
                    "imageWidth": 112,
                    "source": "",
                    "crop_props": defaultCropProps,
                },
                "secondImageAnimation": {
                    "animationCategory": 2,
                    "animationType": 0,
                    "padding": 26,
                    "crossPadding": -1,
                    "duration": 2,
                    "distance": 10,
                    "imageHeight": 60,
                    "imageWidth": 60,
                    "source": "",
                    "crop_props": defaultCropProps,
                },
                 "other": {
                    "backgroundColor": "#B4B4B4",
                    "alpha": 1
                },
                "month":{
                   "font": "AvenirNext-BoldItalic",
                   "textSize": 11,
                   "textHeight":15,
                   "textColor": "#000000",
                   "alpha": 1
                },
                "calendar": {
                    "font":"AvenirNext-BoldItalic",
                    "textColor": "#333333"
                }
             }, 
             {
                 "size":2,
                 "layoutType": 5,
                 "name":"Time_IOS_Medium",
                 "radius": 28,
                 "source": "",
               "crop_props": defaultCropProps,
                 "time":{
                       "font": "AvenirNext-BoldItalic",
                       "textSize":48,
                       "textHeight":66,
                       "textColor":"#000000",
                       "alpha":1.0,
                 },
                 "firstImageAnimation": {
                    "animationCategory": 1,
                    "animationType": 3,
                    "padding": 16,
                    "crossPadding": -1,
                    "duration": 4,
                    "distance": 15,
                    "imageHeight": 122,
                    "imageWidth": 122,
                    "source": "",
                    "crop_props": defaultCropProps,
                },
                 "secondImageAnimation": {
                    "animationCategory": 1,
                    "animationType": 3,
                    "padding": 50,
                    "crossPadding": -1,
                    "duration": -5,
                    "distance": 10,
                    "imageHeight": 50,
                    "imageWidth": 50,
                    "source": "",
                    "crop_props": defaultCropProps,
                },
                 "other": {
                    "backgroundColor": "#B4B4B4",
                    "alpha": 1
                },
                "month":{
                   "font": "AvenirNext-BoldItalic",
                   "textSize": 11,
                   "textHeight":15,
                   "textColor": "#000000",
                   "alpha": 1
                },
                "calendar": {
                    "font":"AvenirNext-BoldItalic",
                    "textColor": "#333333"
                }
             }, 
             {
                 "size":3,
                 "layoutType": 5,
                 "name":"Time_IOS_Large",
                 "radius": 28,
                 "source": "",
                 "crop_props": defaultCropProps,
                 "time":{
                       "font": "AvenirNext-BoldItalic",
                       "textSize":60,
                       "textHeight":82,
                       "textColor":"#000000",
                       "alpha":1.0,
                 },
                 "firstImageAnimation": {
                    "animationCategory": 1,
                    "animationType": 0,
                    "padding": 26,
                    "crossPadding": 18,
                    "duration": 4,
                    "distance": 19,
                    "imageHeight": 198,
                    "imageWidth": 198,
                    "source": "",
                    "crop_props": defaultCropProps,
                },
                "secondImageAnimation": {
                    "animationCategory": 2,
                    "animationType": 0,
                    "padding": 60,
                    "crossPadding": 63,
                    "duration": 4,
                    "distance": 38,
                    "imageHeight": 108,
                    "imageWidth": 108,
                    "source": "",
                    "crop_props": defaultCropProps,
                },

                 "other": {
                    "backgroundColor": "#B4B4B4",
                    "alpha": 1
                },
                "month":{
                   "font": "AvenirNext-BoldItalic",
                   "textSize": 11,
                   "textHeight":15,
                   "textColor": "#000000",
                   "alpha": 1
                },
                "calendar": {
                    "font":"AvenirNext-BoldItalic",
                    "textColor": "#333333"
                }
             }
            ]
         },
         android: {
            "version":0,
            "isLockScreen":false,
            "isGif": true,
            "type":1,
            "sizes":[
             {
                 "size":1,
                 "layoutType": 5,
                 "name":"Time_Android_Small",
                 "radius": 28,
                  "source": "",
                "crop_props": defaultCropProps,
                 "time":{
                       "font": "AvenirNext-BoldItalic",
                       "textSize":11,
                       "textHeight":15,
                       "textColor":"#000000",
                       "alpha":1.0,
                 },
                 "other": {
                    "backgroundColor": "#B4B4B4",
                    "alpha": 1
                },
                "month":{
                   "font": "AvenirNext-BoldItalic",
                   "textSize": 11,
                   "textHeight":15,
                   "textColor": "#000000",
                   "alpha": 1
                },
                "calendar": {
                    "font":"AvenirNext-BoldItalic",
                    "textColor": "#333333"
                }
             },
             {
                 "size":2,
                 "layoutType": 5,
                 "name":"Time_Android_Medium",
                 "radius": 28,
                 "source": "",
               "crop_props": defaultCropProps,
                 "time":{
                       "font": "AvenirNext-BoldItalic",
                       "textSize":48,
                       "textHeight":66,
                       "textColor":"#000000",
                       "alpha":1.0,
                 },
                 "other": {
                    "backgroundColor": "#B4B4B4",
                    "alpha": 1
                },
                "month":{
                   "font": "AvenirNext-BoldItalic",
                   "textSize": 11,
                   "textHeight":15,
                   "textColor": "#000000",
                   "alpha": 1
                },
                "calendar": {
                    "font":"AvenirNext-BoldItalic",
                    "textColor": "#333333"
                }
             }, 
             {
                 "size":3,
                 "layoutType": 5,
                 "name":"Time_Android_Large",
                 "radius": 28,
                 "source": "",
                 "crop_props": defaultCropProps,
                 "time":{
                       "font":"AvenirNext-DemiBold",
                       "textSize":60,
                       "textHeight":82,
                       "textColor":"#ff413d",
                       "alpha":1.0,
                 },
                 "other": {
                    "backgroundColor": "#B4B4B4",
                    "alpha": 1
                },
                "month":{
                   "font": "AvenirNext-BoldItalic",
                   "textSize": 11,
                   "textHeight":15,
                   "textColor": "#000000",
                   "alpha": 1
                },
                "calendar": {
                    "font":"AvenirNext-BoldItalic",
                    "textColor": "#333333"
                }
             }
            ]
         }
    },
    Time_LayoutType_6: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":1,
            "sizes":[
             {
                 "size":1,
                 "layoutType": 6,
                 "name":"Time_IOS_Small",
                 "radius": 28,
                  "source": "",
                "crop_props": defaultCropProps,
                 "time":{
                       "font":"AvenirNext-DemiBold",
                       "textSize":21,
                       "textHeight":29,
                       "textColor":"#ff413d",
                       "alpha":1.0,
                 },
                 "firstImageAnimation": {
                    "animationCategory": 1,
                    "animationType": 0,
                    "padding": 0,
                    "crossPadding": -1,
                    "duration": 3,
                    "distance": 10,
                    "imageHeight": 112,
                    "imageWidth": 112,
                    "source": "",
                    "crop_props": defaultCropProps,
                },
                "secondImageAnimation": {
                    "animationCategory": 2,
                    "animationType": 0,
                    "padding": 26,
                    "crossPadding": -1,
                    "duration": 2,
                    "distance": 10,
                    "imageHeight": 60,
                    "imageWidth": 60,
                    "source": "",
                    "crop_props": defaultCropProps,
                },
                 "other": {
                    "backgroundColor": "#B4B4B4",
                    "alpha": 1
                },
                "month":{
                   "font": "AvenirNext-BoldItalic",
                   "textSize": 11,
                   "textHeight":15,
                   "textColor": "#000000",
                   "alpha": 1
                },
             }, 
             {
                 "size":2,
                 "layoutType": 6,
                 "name":"Time_IOS_Medium",
                 "radius": 28,
                 "source": "",
               "crop_props": defaultCropProps,
                 "time":{
                       "font":"AvenirNext-DemiBold",
                       "textSize":48,
                       "textHeight":66,
                       "textColor":"#ff413d",
                       "alpha":1.0,
                 },
                 "firstImageAnimation": {
                    "animationCategory": 1,
                    "animationType": 3,
                    "padding": 16,
                    "crossPadding": -1,
                    "duration": 4,
                    "distance": 15,
                    "imageHeight": 122,
                    "imageWidth": 122,
                    "source": "",
                    "crop_props": defaultCropProps,
                },
                 "secondImageAnimation": {
                    "animationCategory": 1,
                    "animationType": 3,
                    "padding": 50,
                    "crossPadding": -1,
                    "duration": -5,
                    "distance": 10,
                    "imageHeight": 50,
                    "imageWidth": 50,
                    "source": "",
                    "crop_props": defaultCropProps,
                },
                 "other": {
                    "backgroundColor": "#B4B4B4",
                    "alpha": 1
                },
                "month":{
                   "font": "AvenirNext-BoldItalic",
                   "textSize": 11,
                   "textHeight":15,
                   "textColor": "#000000",
                   "alpha": 1
                },
             }, 
             {
                 "size":3,
                 "layoutType": 6,
                 "name":"Time_IOS_Large",
                 "radius": 28,
                 "source": "",
                 "crop_props": defaultCropProps,
                 "time":{
                       "font":"AvenirNext-DemiBold",
                       "textSize":60,
                       "textHeight":82,
                       "textColor":"#ff413d",
                       "alpha":1.0,
                 },
                 "firstImageAnimation": {
                    "animationCategory": 1,
                    "animationType": 0,
                    "padding": 26,
                    "crossPadding": 18,
                    "duration": 4,
                    "distance": 19,
                    "imageHeight": 198,
                    "imageWidth": 198,
                    "source": "",
                    "crop_props": defaultCropProps,
                },
                "secondImageAnimation": {
                    "animationCategory": 2,
                    "animationType": 0,
                    "padding": 60,
                    "crossPadding": 63,
                    "duration": 4,
                    "distance": 38,
                    "imageHeight": 108,
                    "imageWidth": 108,
                    "source": "",
                    "crop_props": defaultCropProps,
                },

                 "other": {
                    "backgroundColor": "#B4B4B4",
                    "alpha": 1
                },
                "month":{
                   "font": "AvenirNext-BoldItalic",
                   "textSize": 11,
                   "textHeight":15,
                   "textColor": "#000000",
                   "alpha": 1
                },
             }
            ]
         },
         android: {
            "version":0,
            "isLockScreen":false,
            "isGif": true,
            "type":1,
            "sizes":[
             {
                 "size":1,
                 "layoutType": 6,
                 "name":"Time_Android_Small",
                 "radius": 28,
                  "source": "",
                "crop_props": defaultCropProps,
                 "time":{
                       "font":"AvenirNext-DemiBold",
                       "textSize":21,
                       "textHeight":29,
                       "textColor":"#ff413d",
                       "alpha":1.0,
                 },
                 "other": {
                    "backgroundColor": "#B4B4B4",
                    "alpha": 1
                },
                "month":{
                   "font": "AvenirNext-BoldItalic",
                   "textSize": 11,
                   "textHeight":15,
                   "textColor": "#000000",
                   "alpha": 1
                },
             },
             {
                 "size":2,
                 "layoutType": 6,
                 "name":"Time_Android_Medium",
                 "radius": 28,
                 "source": "",
               "crop_props": defaultCropProps,
                 "time":{
                       "font":"AvenirNext-DemiBold",
                       "textSize":48,
                       "textHeight":66,
                       "textColor":"#ff413d",
                       "alpha":1.0,
                 },
                 "other": {
                    "backgroundColor": "#B4B4B4",
                    "alpha": 1
                },
                "month":{
                   "font": "AvenirNext-BoldItalic",
                   "textSize": 11,
                   "textHeight":15,
                   "textColor": "#000000",
                   "alpha": 1
                },
             }, 
             {
                 "size":3,
                 "layoutType": 6,
                 "name":"Time_Android_Large",
                 "radius": 28,
                 "source": "",
                 "crop_props": defaultCropProps,
                 "time":{
                       "font":"AvenirNext-DemiBold",
                       "textSize":60,
                       "textHeight":82,
                       "textColor":"#ff413d",
                       "alpha":1.0,
                 },
                 "other": {
                    "backgroundColor": "#B4B4B4",
                    "alpha": 1
                },
                "month":{
                   "font": "AvenirNext-BoldItalic",
                   "textSize": 11,
                   "textHeight":15,
                   "textColor": "#000000",
                   "alpha": 1
                },
             }
            ]
         }
    },
    Calendar_LayoutType_0: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":2,
            "sizes":[
               {
                  "size":1,
                  "name":"Calendar_IOS_Small",
                  "source": '',
                  "crop_props": defaultCropProps,
                  "radius": 28,
                  "month":{
                            "textAlignment":3,
                            "font":"Helvetica",
                            "textSize":10,
                            "textColor":"#000000"
                },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":9,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               },
               {
                  "size":2,
                  "name":"Calendar_IOS_Medium",
                  "source": '',
                  "crop_props": defaultCropProps,
                  "radius": 28,
                  "month":{
                            "textAlignment":2,
                            "font":"Helvetica",
                            "textSize":13,
                            "textColor":"#000000"
                         },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":13,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               },
               {
                  "size":3,
                  "name":"Calendar_IOS_Large",
                  "source": '',
                  "crop_props": defaultCropProps,
                  "radius": 28,
                  "month":{
                            "textAlignment":3,
                            "font":"Helvetica",
                            "textSize":30,
                            "textColor":"#000000",
                         },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":16,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               }
            ]
         },
         android: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":2,
            "sizes":[
               {
                  "size":1,
                  "name":"Calendar_Android_Small",
                  "source": '',
                  "crop_props": defaultCropProps,
                  "radius": 28,
                  "month":{
                            "textAlignment":3,
                            "font":"Helvetica",
                            "textSize":10,
                            "textColor":"#000000"
                },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":9,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               },
               {
                  "size":2,
                  "name":"Calendar_Android_Medium",
                  "source": '',
                  "crop_props": defaultCropProps,
                  "radius": 28,
                  "month":{
                            "textAlignment":2,
                            "font":"Helvetica",
                            "textSize":13,
                            "textColor":"#000000"
                         },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":13,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               },
               {
                  "size":3,
                  "name":"Calendar_Android_Large",
                  "source": '',
                  "crop_props": defaultCropProps,
                  "radius": 28,
                  "month":{
                            "textAlignment":3,
                            "font":"Helvetica",
                            "textSize":30,
                            "textColor":"#000000"
                         },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":16,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               }
            ]
         },
    },
    Calendar_LayoutType_0_1: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":2,
            "sizes":[
               {
                  "size":1,
                  "name":"Calendar_IOS_Small",
                  "source": '',
                  "crop_props": defaultCropProps,
                  "radius": 28,
                  "month":{
                            "textAlignment":3,
                            "font":"Helvetica",
                            "textSize":10,
                            "textColor":"#000000"
                },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":9,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               },
               {
                  "size":2,
                  "name":"Calendar_IOS_Medium",
                  "source": '',
                  "crop_props": defaultCropProps,
                  "radius": 28,
                  "month":{
                            "textAlignment":2,
                            "font":"Helvetica",
                            "textSize":13,
                            "textColor":"#000000"
                         },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":13,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         },
                         "date":{
                            "textAlignment":1,
                            "font":"Helvetica-Bold",
                            "textSize":57,
                            "textColor":"#F085AA"
                         },
               },
               {
                  "size":3,
                  "name":"Calendar_IOS_Large",
                  "source": '',
                  "crop_props": defaultCropProps,
                  "radius": 28,
                  "month":{
                            "textAlignment":3,
                            "font":"Helvetica",
                            "textSize":30,
                            "textColor":"#000000"
                         },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":16,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               }
            ]
         },
         android: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":2,
            "sizes":[
               {
                  "size":1,
                  "name":"Calendar_Android_Small",
                  "source": '',
                  "crop_props": defaultCropProps,
                  "radius": 28,
                  "month":{
                            "textAlignment":3,
                            "font":"Helvetica",
                            "textSize":10,
                            "textColor":"#000000"
                },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":9,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               },
               {
                  "size":2,
                  "name":"Calendar_Android_Medium",
                  "source": '',
                  "crop_props": defaultCropProps,
                  "radius": 28,
                  "date":{
                    "textAlignment":1,
                    "font":"Helvetica-Bold",
                    "textSize":57,
                    "textColor":"#F085AA"
                 },
                  "month":{
                            "textAlignment":2,
                            "font":"Helvetica",
                            "textSize":13,
                            "textColor":"#000000"
                         },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":13,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               },
               {
                  "size":3,
                  "name":"Calendar_Android_Large",
                  "source": '',
                  "crop_props": defaultCropProps,
                  "radius": 28,
                  "month":{
                            "textAlignment":3,
                            "font":"Helvetica",
                            "textSize":30,
                            "textColor":"#000000"
                         },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":16,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               }
            ]
         },
    },
    Calendar_LayoutType_1: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":2,
            "sizes":[
               {
                  "size":1,
                  "name":"Calendar_IOS_Small",
                  "layoutType": 1,
                  "source": '',
                  "crop_props": defaultCropProps,
                  "radius": 28,
                  "month":{
                            "textAlignment":2,
                            "font":"Helvetica",
                            "textSize":10,
                            "textColor":"#000000",
                            "alpha": 0.3,
                },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":9,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               },
               {
                  "size":2,
                  "name":"Calendar_IOS_Medium",
                  "layoutType": 1,
                  "source": '',
                  "crop_props": defaultCropProps,
                  "radius": 28,
                  "month":{
                            "textAlignment":2,
                            "font":"Helvetica",
                            "textSize":13,
                            "textColor":"#000000",
                            "alpha": 0.3,
                         },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":13,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               },
               {
                  "size":3,
                  "name":"Calendar_IOS_Large",
                  "source": '',
                  "crop_props": defaultCropProps,
                  "radius": 28,
                  "layoutType": 1,
                  "month":{
                            "textAlignment":2,
                            "font":"Helvetica",
                            "textSize":30,
                            "textColor":"#000000",
                            "alpha": 0.3,
                         },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":16,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               }
            ]
         },
         android: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":2,
            "sizes":[
               {
                  "size":1,
                  "name":"Calendar_Android_Small",
                  "source": '',
                  "crop_props": defaultCropProps,
                  "layoutType": 1,
                  "radius": 28,
                  "month":{
                            "textAlignment":2,
                            "font":"Helvetica",
                            "textSize":10,
                            "textColor":"#000000",
                            "alpha": 0.3,
                },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":9,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               },
               {
                  "size":2,
                  "name":"Calendar_Android_Medium",
                  "layoutType": 1,
                  "source": '',
                  "crop_props": defaultCropProps,
                  "radius": 28,
                  "month":{
                            "textAlignment":2,
                            "font":"Helvetica",
                            "textSize":13,
                            "textColor":"#000000",
                            "alpha": 0.3,
                         },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":13,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               },
               {
                  "size":3,
                  "name":"Calendar_Android_Large",
                  "source": '',
                  "crop_props": defaultCropProps,
                  "layoutType": 1,
                  "radius": 28,
                  "month":{
                            "textAlignment":2,
                            "font":"Helvetica",
                            "textSize":30,
                            "textColor":"#000000",
                            "alpha": 0.3,
                         },
                  "calendar":{
                            "font":"Helvetica",
                            "textSize":16,
                            "textColor_past":"#6D6C6A",
                            "textColor_future":"#000000",
                            "textColor_now":"#000000",
                            "bgColor_now":"#979797",
                            "textColor_capital_day": "#000000",
                         }
               }
            ]
         },
    },
    Calendar_LayoutType_2: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":2,
            "sizes":[
             {
                 "size":1,
                 "layoutType": 2,
                 "name":"Calendar_IOS_Small",
                 "source": '',
                 "crop_props": defaultCropProps,
                 "radius": 28,
                 "month":{
                     "font": "AvenirNext-DemiBold",
                     "textSize": 16,
                     "textHeight": 22,
                     "textColor": "#000000",
                     "alpha": 1,
                 },
                 "firstImageAnimation": {
                     "animationCategory": 0,
                     "animationType": 0,
                     "padding": 48,
                     "crossPadding": -1,
                     "duration": 2,
                     "distance": 6,
                     "imageHeight": 76,
                     "imageWidth": 52,
                     "source": '',
                     "crop_props": defaultCropProps,
                 },
                 "secondImageAnimation": {
                     "animationCategory": 1,
                     "animationType": 0,
                     "padding": 10,
                     "crossPadding": -1,
                     "duration": 5,
                     "distance": 10,
                     "imageHeight": 144,
                     "imageWidth": 144,
                     "source": '',
                     "crop_props": defaultCropProps,
                 },
                 "other": {
                     "backgroundColor": "#B4B4B4",
                     "alpha": 1
                 },
                 "day":{
                    "font": "AvenirNext-BoldItalic",
                    "textSize": 30,
                    "textHeight": 41
                 }
             },
             {
                 "size":2,
                 "layoutType": 2,
                 "name":"Calendar_IOS_Medium",
                 "source": '',
                 "crop_props": defaultCropProps,
                 "radius": 28,
                 "firstImageAnimation": {
                     "animationCategory": 1,
                     "animationType": 0,
                     "padding": 16,
                     "crossPadding": 34,
                     "duration": 5,
                     "distance": 15,
                     "imageHeight": 42,
                     "imageWidth": 39,
                     "source": '',
                     "crop_props": defaultCropProps,
                 },
                 "secondImageAnimation": {
                     "animationCategory": 1,
                     "animationType": 0,
                     "padding": 100,
                     "crossPadding": 144,
                     "duration": -5,
                     "distance": 10,
                     "imageHeight": 21,
                     "imageWidth": 21,
                     "source": '',
                     "crop_props": defaultCropProps,
                 },
                 "other": {
                     "backgroundColor": "#87CEEB",
                     "alpha":1
                 },
                 "calendar": {
                     "font":"AvenirNext-BoldItalic",
                     "textColor_capital_day": "#333333",
                     "textColor_past": "#333333",
                     "textColor_future": "#333333",
                     "bgColor_now": "#333333",
                     "textSize": 10,
                     "textColor_now":"#000000",
                 }
             },
             {
                 "size":3,
                 "layoutType": 2,
                 "name":"Calendar_IOS_Large",
                 "source": '',
                 "crop_props": defaultCropProps,
                 "radius": 28,
                 "month":{
                    "font": "AvenirNext-BoldItalic",
                    "textSize": 72,
                    "textHeight": 98,
                    "alpha": 1,
                    "textColor": '#000000'
                 },
                 "firstImageAnimation": {
                     "animationCategory": 1,
                     "animationType": 0,
                     "padding": 16,
                     "crossPadding": 28,
                     "duration": 5,
                     "distance": 19,
                     "imageHeight": 42,
                     "imageWidth": 39,
                     "source": '',
                     "crop_props": defaultCropProps,
                 },
                 "secondImageAnimation": {
                     "animationCategory": 1,
                     "animationType": 0,
                     "padding": 60,
                     "crossPadding": 160,
                     "duration": -6,
                     "distance": 38,
                     "imageHeight": 29,
                     "imageWidth": 28,
                     "source": '',
                     "crop_props": defaultCropProps,
                 },
                 "other": {
                     "backgroundColor": "#B4B4B4",
                     "alpha": 1
                 },
                 "year": {
                     "font": "AvenirNext-BoldItalic",
                     "textSize": 28,
                     "textHeight": 38,
                     "textColor": "#000000",
                     "alpha": 1,
                 },
                 "calendar": {
                     "font":"AvenirNext-BoldItalic",
                     "textColor_capital_day": "#333333",
                     "textColor_past": "#333333",
                     "textColor_future": "#333333",
                     "bgColor_now": "#333333",
                     "textSize": 16,
                     "textColor_now":"#000000",
                 }
             }
            ]
         },
         android: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":2,
            "sizes":[
             {
                 "size":1,
                 "layoutType": 2,
                 "name":"Calendar_Android_Small",
                 "source": '',
                 "crop_props": defaultCropProps,
                 "radius": 28,
                 "month":{
                     "font": "AvenirNext-DemiBold",
                     "textSize": 16,
                     "textHeight": 22,
                     "textColor": "#000000",
                     "alpha": 1,
                 },
                 "other": {
                     "backgroundColor": "#B4B4B4",
                     "alpha": 1
                 },
                 "day":{
                    "font": "AvenirNext-BoldItalic",
                    "textSize": 30,
                    "textHeight": 41
                 }
             },
             {
                 "size":2,
                 "layoutType": 2,
                "name":"Calendar_Android_Medium",
                 "source": '',
                 "crop_props": defaultCropProps,
                 "radius": 28,
                 "other": {
                     "backgroundColor": "#87CEEB",
                     "alpha":1
                 },
                 "calendar": {
                     "font":"AvenirNext-BoldItalic",
                     "textColor_capital_day": "#333333",
                     "textColor_past": "#333333",
                     "textColor_future": "#333333",
                     "bgColor_now": "#333333",
                     "textSize": 10,
                     "textColor_now":"#000000",
                 }
             },
             {
                 "size":3,
                 "layoutType": 2,
                 "name":"Calendar_Android_Large",
                 "source": '',
                 "crop_props": defaultCropProps,
                 "radius": 28,
                 "month":{
                    "font": "AvenirNext-BoldItalic",
                    "textSize": 72,
                    "textHeight": 98,
                    "alpha": 1,
                    "textColor": '#000000'
                 },
                 "other": {
                     "backgroundColor": "#B4B4B4",
                     "alpha": 1
                 },
                 "year": {
                     "font": "AvenirNext-BoldItalic",
                     "textSize": 28,
                     "textHeight": 38,
                     "textColor": "#000000",
                     "alpha": 1,
                 },
                 "calendar": {
                     "font":"AvenirNext-BoldItalic",
                     "textColor_capital_day": "#333333",
                     "textColor_past": "#333333",
                     "textColor_future": "#333333",
                     "bgColor_now": "#333333",
                     "textSize": 16,
                     "textColor_now":"#000000",
                 }
             }
            ]
         } 
    },
    PureImage_LayoutType_0: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type": 8,
            "sizes":[
               {
                  "size":1,
                  "name":"PureImage_IOS_Small",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                },
                {
                "size":2,
                "name":"PureImage_IOS_Medium",
                radius: 28,
                "source": "",
                "crop_props": defaultCropProps,
                },
                {
                "size":3,
                "name":"PureImage_IOS_Large",
                radius: 28,
                "source": "",
                "crop_props": defaultCropProps,
                }
            ]
        },
        android: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type": 8,
            "sizes":[
               {
                  "size":1,
                  "name":"PureImage_Android_Small",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                },
                {
                "size":2,
                "name":"PureImage_Android_Medium",
                radius: 28,
                "source": "",
                "crop_props": defaultCropProps,
                },
                {
                "size":3,
                "name":"PureImage_Android_Large",
                radius: 28,
                "source": "",
                "crop_props": defaultCropProps,
                }
            ]
        }
    },
    Quotation_LayoutType_0: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":6,
            "sizes":[
               {
                  "size":1,
                  "name":"Quotation_IOS_Small",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "quote":{
                            "content":"The\nunexpected\nencounter of a\nhit is a\nsurprise in\nyour efforts .",
                            "textAlignment":1,
                            "font":"AvenirNext-HeavyItalic",
                            "textSize":16,
                            "textColor":"#000000"
                  }
               },
               {
                  "size":2,
                  "name":"Quotation_IOS_Medium",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "quote":{
                            "content":"The unexpected\nencounter of a hit is a\nsurprise in your\nefforts .",
                            "textAlignment":1,
                            "font":"AvenirNext-HeavyItalic",
                            "textSize":24,
                            "textColor":"#000000"
                  }
               },
               {
                  "size":3,
                  "name":"Quotation_IOS_Large",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "quote":{
                            "content":"The\nunexpected\nencounter of a\nhit is a surprise\nin your\nefforts .",
                            "textAlignment":1,
                            "font":"AvenirNext-HeavyItalic",
                            "textSize":36,
                            "textColor":"#000000"
                  }
               }
            ]
         },
         android: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":6,
            "sizes":[
               {
                  "size":1,
                  "name":"Quotation_Android_Small",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "quote":{
                            "content":"The\nunexpected\nencounter of a\nhit is a\nsurprise in\nyour efforts .",
                            "textAlignment":1,
                            "font":"AvenirNext-HeavyItalic",
                            "textSize":16,
                            "textColor":"#000000"
                  }
               },
               {
                  "size":2,
                  "name":"Quotation_Android_Medium",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "quote":{
                            "content":"The unexpected\nencounter of a hit is a\nsurprise in your\nefforts .",
                            "textAlignment":1,
                            "font":"AvenirNext-HeavyItalic",
                            "textSize":24,
                            "textColor":"#000000"
                  }
               },
               {
                  "size":3,
                  "name":"Quotation_Android_Large",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "quote":{
                            "content":"The\nunexpected\nencounter of a\nhit is a surprise\nin your\nefforts .",
                            "textAlignment":1,
                            "font":"AvenirNext-HeavyItalic",
                            "textSize":36,
                            "textColor":"#000000"
                  }
               }
            ]
         }
    },
    Battery_LayoutType_0: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":5,
            radius: 28,
            "sizes":[
               {
                 "size":1,
                 "layoutType":0,
                "name":"Battery_IOS_Small",
                 "textAlignment":1,
                 radius: 28,
                 "batteryPlayOrder": 'asc',
                 "battery": {
                    "font":"Cochin-Bold",
                    "textSize":20,
                    "textColor":"#000000",
                    "alpha":1.0,
                    "textHeight": 24,
                    "padding": 0,
                    "intCommonField": 0,
                 },
                "battery_20": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_40": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_60": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_80": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_100": {
                   "source": "",
                   "crop_props": defaultCropProps,
                }
               },
               {
                 "size":2,
                 "layoutType":0,
                "name":"Battery_IOS_Medium",
                 "textAlignment":3,
                 "batteryPlayOrder": 'asc',
                 radius: 28,
                 "battery": {
                    "font":"Cochin-Bold",
                    "textSize":40,
                    "textColor":"#000000",
                    "alpha":1.0,
                    "textHeight": 48,
                    "padding": 0,
                    "intCommonField": 0,
                },
                "battery_20": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_40": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_60": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_80": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_100": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
               },
               {
                 "size":3,
                 "layoutType":0,
                "name":"Battery_IOS_Large",
                 "textAlignment":3,
                 radius: 28,
                 "batteryPlayOrder": 'asc',
                 "battery": {
                    "font":"Cochin-Bold",
                    "textSize":20,
                    "textColor":"#000000",
                    "alpha":1.0,
                    "textHeight": 24,
                    "padding": 0,
                    "intCommonField": 0,
                },
                "battery_20": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_40": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_60": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_80": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_100": {
                   "source": "",
                   "crop_props": defaultCropProps,
                }
               }
            ],
            "extraLargeWidget": {
              "version": 0,
              "type": 2,
              "layoutType": 0,
              "isGif": false,
              "radius": 28,
              "batteryPlayOrder": 'asc',
              "battery": {
                "font": "HFBonBon",
                "textSize": 40,
                "textColor": "#000000",
                "alpha": 1.0,
                "textHeight": 36,
                "centerX": "w60.12",
                "centerY": "h88.76"
              },
              elw_battery_clock_bg: {
                "source": "",
              },
              elw_battery_clock_dot_clock: {
                "source": "",
              },
              elw_battery_clock_hour_clock: {
                "source": "",
              },
              elw_battery_clock_minute_clock: {
                "source": "",
              },
              elw_extra_bg_battery_20: {
                "source": "",
              },
              elw_extra_bg_battery_40: {
                "source": "",
              },
              elw_extra_bg_battery_60: {
                "source": "",
              },
              elw_extra_bg_battery_80: {
                "source": "",
              },
              elw_extra_bg_battery_100: {
                "source": "",
              },
            }
        },
        android: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":5,
            "sizes":[
               {
                 "size":1,
                 "layoutType":0,
                "name":"Battery_Android_Small",
                 "textAlignment":1,
                 radius: 28,
                 "batteryPlayOrder": 'asc',
                 "battery": {
                    "font":"Cochin-Bold",
                    "textSize":20,
                    "textColor":"#000000",
                    "alpha":1.0,
                    "textHeight": 24,
                    "padding": 0,
                    "intCommonField": 0,
                },
                "battery_20": {
                    "source": "",
                    "crop_props": defaultCropProps,
                 },
                 "battery_40": {
                    "source": "",
                    "crop_props": defaultCropProps,
                 },
                 "battery_60": {
                    "source": "",
                    "crop_props": defaultCropProps,
                 },
                 "battery_80": {
                    "source": "",
                    "crop_props": defaultCropProps,
                 },
                 "battery_100": {
                    "source": "",
                    "crop_props": defaultCropProps,
                 },
               },
               {
                 "size":2,
                 "layoutType":0,
                "name":"Battery_Android_Medium",
                 "textAlignment":3,
                 radius: 28,
                 "batteryPlayOrder": 'asc',
                 "battery": {
                    "font":"Cochin-Bold",
                    "textSize":40,
                    "textColor":"#000000",
                    "alpha":1.0,
                    "textHeight": 48,
                    "padding": 0,
                    "intCommonField": 0,
                },
                "battery_20": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_40": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_60": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_80": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_100": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
               },
               {
                 "size":3,
                 "layoutType":0,
                "name":"Battery_Android_Large",
                 "textAlignment":3,
                 radius: 28,
                 "batteryPlayOrder": 'asc',
                 "battery": {
                    "font":"Cochin-Bold",
                    "textSize":20,
                    "textColor":"#000000",
                    "alpha":1.0,
                    "textHeight": 24,
                    "padding": 0,
                    "intCommonField": 0,
                },
                "battery_20": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_40": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_60": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_80": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
                "battery_100": {
                   "source": "",
                   "crop_props": defaultCropProps,
                },
               }
            ],
            "extraLargeWidget": {
              "version": 0,
              "type": 2,
              "layoutType": 0,
              "isGif": false,
              "radius": 28,
              "batteryPlayOrder": 'asc',
              "battery": {
                "font": "HFBonBon",
                "textSize": 40,
                "textColor": "#000000",
                "alpha": 1.0,
                "textHeight": 36,
                "centerX": "w60.12",
                "centerY": "h88.76"
              },
              elw_battery_clock_bg: {
                "source": "",
              },
              elw_battery_clock_dot_clock: {
                "source": "",
              },
              elw_battery_clock_hour_clock: {
                "source": "",
              },
              elw_battery_clock_minute_clock: {
                "source": "",
              },
              elw_extra_bg_battery_20: {
                "source": "",
              },
              elw_extra_bg_battery_40: {
                "source": "",
              },
              elw_extra_bg_battery_60: {
                "source": "",
              },
              elw_extra_bg_battery_80: {
                "source": "",
              },
              elw_extra_bg_battery_100: {
                "source": "",
              },
            }
        }
    },
    Battery_LayoutType_1: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": true,
            "type":5,
            radius: 28,
            "sizes":[
               {
                 "size":1,
                 "layoutType":1,
                "name":"Battery_IOS_Small",
                 "textAlignment":2,
                 radius: 28,
                 "source": "",
                 "crop_props": defaultCropProps,
                 "battery": {
                    "font":"Cochin-Bold",
                    "textSize":20,
                    "textColor":"#000000",
                    "alpha":1.0,
                    "textHeight": 24
                 },
               },
               {
                 "size":2,
                 "layoutType":1,
                "name":"Battery_IOS_Medium",
                 "textAlignment":2,
                 radius: 28,
                 "source": "",
                 "crop_props": defaultCropProps,
                 "battery": {
                    "font":"Cochin-Bold",
                    "textSize":40,
                    "textColor":"#000000",
                    "alpha":1.0,
                    "textHeight": 48
                },
               },
               {
                 "size":3,
                 "layoutType":1,
                "name":"Battery_IOS_Large",
                 "textAlignment":2,
                 "source": "",
                 "crop_props": defaultCropProps,
                 radius: 28,
                 "battery": {
                    "font":"Cochin-Bold",
                    "textSize":20,
                    "textColor":"#000000",
                    "alpha":1.0,
                    "textHeight": 24
                },
               }
            ],
            extraLargeWidget: {
              "version": 0,
              "type": 2,
              "layoutType": 1,
              "isGif": true,
              "radius": 28,
              "elwExtraBgIcon": {
                "source": "",
              },
              "date": {
                "font": "AvenirNext-Bold",
                "textSize": 10,
                "textColor": "#FFFFFF",
                "alpha": 1,
                "textHeight": 14
              },
              "time": {
                "font": "AvenirNext-Bold",
                "textSize": 52,
                "textColor": "#FFFFFF",
                "alpha": 1,
                "textHeight": 80
              },
              "battery": {
                "font": "AvenirNext-Bold",
                "textSize": 48,
                "textColor": "#000000",
                "alpha": 1,
                "textHeight": 66,
                "centerX": "w31.35",
                "centerY": "h62.67"
              }
            },
        },
        android: {
            "version":0,
            "isLockScreen":false,
            "isGif": true,
            "type":5,
            "sizes":[
               {
                 "size":1,
                 "layoutType":1,
                "name":"Battery_Android_Small",
                 "textAlignment":2,
                 "source": "",
                 "crop_props": defaultCropProps,
                 radius: 28,
                 "battery": {
                    "font":"Cochin-Bold",
                    "textSize":20,
                    "textColor":"#000000",
                    "alpha":1.0,
                    "textHeight": 24
                },
               },
               {
                 "size":2,
                 "layoutType":1,
                "name":"Battery_Android_Medium",
                 "textAlignment":2,
                 "source": "",
                 "crop_props": defaultCropProps,
                 radius: 28,
                 "battery": {
                    "font":"Cochin-Bold",
                    "textSize":40,
                    "textColor":"#000000",
                    "alpha":1.0,
                    "textHeight": 48
                },
               },
               {
                 "size":3,
                 "layoutType":1,
                "name":"Battery_Android_Large",
                 "textAlignment":2,
                 "source": "",
                 "crop_props": defaultCropProps,
                 radius: 28,
                 "battery": {
                    "font":"Cochin-Bold",
                    "textSize":20,
                    "textColor":"#000000",
                    "alpha":1.0,
                    "textHeight": 24
                },
               }
            ],
            extraLargeWidget: {
              "version": 0,
              "type": 2,
              "layoutType": 1,
              "isGif": true,
              "radius": 28,
              "elwExtraBgIcon": {
                "source": "",
              },
              "date": {
                "font": "AvenirNext-Bold",
                "textSize": 10,
                "textColor": "#FFFFFF",
                "alpha": 1,
                "textHeight": 14
              },
              "time": {
                "font": "AvenirNext-Bold",
                "textSize": 52,
                "textColor": "#FFFFFF",
                "alpha": 1,
                "textHeight": 80
              },
              "battery": {
                "font": "AvenirNext-Bold",
                "textSize": 48,
                "textColor": "#000000",
                "alpha": 1,
                "textHeight": 66,
                "centerX": "w31.35",
                "centerY": "h62.67"
              }
            },
        }
    },
    Battery_LayoutType_2: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":5,
            "sizes":[
             {
                 "size":1,
                 "layoutType": 2,
                "name":"Battery_IOS_Small",
                 radius: 28,
                 "source": "",
                 "crop_props": defaultCropProps,
                 "battery": {
                     "font":"AvenirNext-Bold",
                     "textSize":14,
                     "textColor":"#efa8ff",
                     "alpha":1.0,
                     "textHeight": 19
                  },
                 "firstImageAnimation": {
                     "animationCategory": 1,
                     "animationType": 0,
                     "padding": 0,
                     "crossPadding": -1,
                     "duration": 5,
                     "distance": 0,
                     "imageHeight": 155,
                     "imageWidth": 155,
                     "source": "",
                     "crop_props": defaultCropProps,
                 },
                 "secondImageAnimation": {
                     "animationCategory": 1,
                     "animationType": 0,
                     "padding": 0,
                     "crossPadding": -1,
                     "duration": -5,
                     "distance": 0,
                     "imageHeight": 155,
                     "imageWidth": 155,
                     "source": "",
                     "crop_props": defaultCropProps,
                 },
                 "thirdImageAnimation": {
                     "animationCategory": 2,
                     "animationType": 2,
                     "padding": 57,
                     "crossPadding": -1,
                     "duration": 2,
                     "distance": 0,
                     "imageHeight": 41,
                     "imageWidth": 42,
                     "source": "",
                     "crop_props": defaultCropProps,
                 },
                 "fourthImageAnimation": {
                     "animationCategory": 2,
                     "animationType": 0,
                     "padding": 54,
                     "crossPadding": -1,
                     "duration": 2,
                     "distance": 10,
                     "imageHeight": 39,
                     "imageWidth": 20,
                     "source": "",
                     "crop_props": defaultCropProps,
                 },
                 "title": {
                     "content": "(✪ω✪)",
                     "font": "AvenirNext-Bold",
                     "textSize": 8,
                     "textHeight": 11,
                     "textColor": "#efa8ff",
                     "alpha":1.0
                 }
             },
             {
                 "size":2,
                 "layoutType": 2,
                "name":"Battery_IOS_Medium",
                 radius: 28,
                 "source": "",
                 "crop_props": defaultCropProps,
                 "battery": {
                     "font":"AvenirNext-Bold",
                     "textSize":40,
                     "textColor":"#efa8ff",
                     "alpha":1.0,
                     "textHeight": 55
                  },
                 "firstImageAnimation": {
                     "animationCategory": 1,
                     "animationType": 2,
                     "padding": 30,
                     "crossPadding": 15,
                     "duration": 5,
                     "distance": 0,
                     "imageHeight": 155,
                     "imageWidth": 148,
                     "source": "",
                     "crop_props": defaultCropProps,
                 },
                 "secondImageAnimation": {
                     "animationCategory": 1,
                     "animationType": 2,
                     "padding": 30,
                     "crossPadding": 15,
                     "duration": -5,
                     "distance": 0,
                     "imageHeight": 155,
                     "imageWidth": 148,
                     "source": "",
                     "crop_props": defaultCropProps,
                 },
                 "thirdImageAnimation": {
                     "animationCategory": 2,
                     "animationType": 2,
                     "padding": 72,
                     "crossPadding": 50,
                     "duration": 2,
                     "distance": 0,
                     "imageHeight": 62,
                     "imageWidth": 62,
                     "source": "",
                     "crop_props": defaultCropProps,
                 },
                 "fourthImageAnimation": {
                     "animationCategory": 2,
                     "animationType": 2,
                     "padding": 88,
                     "crossPadding": 54,
                     "duration": 3,
                     "distance": 0,
                     "imageHeight": 60,
                     "imageWidth": 30,
                     "source": "",
                     "crop_props": defaultCropProps,
                 },
                 "title": {
                     "content": "(✪ω✪)",
                     "font": "AvenirNext-Bold",
                     "textSize": 15,
                     "textHeight": 20,
                     "textColor": "#efa8ff",
                     "alpha":1.0
                 }
             },
             {
                 "size":3,
                 "layoutType": 2,
                "name":"Battery_IOS_Large",
                 radius: 28,
                 "source": "",
                 "crop_props": defaultCropProps,
                 "battery": {
                     "font":"AvenirNext-Bold",
                     "textSize":24,
                     "textColor":"#efa8ff",
                     "alpha":1.0,
                     "textHeight": 33
                  },
                 "firstImageAnimation": {
                     "animationCategory": 1,
                     "animationType": 0,
                     "padding": 0,
                     "crossPadding": -1,
                     "duration": 5,
                     "distance": 0,
                     "imageHeight": 345,
                     "imageWidth": 329,
                     "source": "",
                     "crop_props": defaultCropProps,
                 },
                 "secondImageAnimation": {
                     "animationCategory": 1,
                     "animationType": 0,
                     "padding": 0,
                     "crossPadding": -1,
                     "duration": -5,
                     "distance": 0,
                     "imageHeight": 345,
                     "imageWidth": 329,
                     "source": "",
                     "crop_props": defaultCropProps,
                 },
                 "thirdImageAnimation": {
                     "animationCategory": 2,
                     "animationType": 2,
                     "padding": 114,
                     "crossPadding": -1,
                     "duration": 3,
                     "distance": 0,
                     "imageHeight": 113,
                     "imageWidth": 114,
                     "source": "",
                     "crop_props": defaultCropProps,
                 },
                 "fourthImageAnimation": {
                     "animationCategory": 2,
                     "animationType": 0,
                     "padding": 119,
                     "crossPadding": -1,
                     "duration": 2,
                     "distance": 0,
                     "imageHeight": 107,
                     "imageWidth": 54,
                     "source": "",
                     "crop_props": defaultCropProps,
                 },
                 "title": {
                     "content": "(✪ω✪)",
                     "font": "AvenirNext-Bold",
                     "textSize": 15,
                     "textHeight": 20,
                     "textColor": "#efa8ff",
                     "alpha":1.0
                 }
             }
            ]
         },
        android: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":5,
            "sizes":[
             {
                 "size":1,
                 "layoutType": 2,
                "name":"Battery_Android_Small",
                 radius: 28,
                 "source": "",
                 "charge_source": "",
                 "crop_props": defaultCropProps,
                 "battery": {
                     "font":"AvenirNext-Bold",
                     "textSize":14,
                     "textColor":"#efa8ff",
                     "alpha":1.0,
                     "textHeight": 19
                  },
                 "title": {
                     "content": "(✪ω✪)",
                     "font": "AvenirNext-Bold",
                     "textSize": 8,
                     "textHeight": 11,
                     "textColor": "#efa8ff",
                     "alpha":1.0
                 }
             },
             {
                 "size":2,
                 "layoutType": 2,
                "name":"Battery_Android_Medium",
                 radius: 28,
                 "source": "",
                 "charge_source": "",
                 "crop_props": defaultCropProps,
                 "battery": {
                     "font":"AvenirNext-Bold",
                     "textSize":40,
                     "textColor":"#efa8ff",
                     "alpha":1.0,
                     "textHeight": 55
                  },
                 "title": {
                     "content": "(✪ω✪)",
                     "font": "AvenirNext-Bold",
                     "textSize": 15,
                     "textHeight": 20,
                     "textColor": "#efa8ff",
                     "alpha":1.0
                 }
             },
             {
                 "size":3,
                 "layoutType": 2,
                "name":"Battery_Android_Large",
                 radius: 28,
                 "source": "",
                 "charge_source": "",
                 "crop_props": defaultCropProps,
                 "battery": {
                     "font":"AvenirNext-Bold",
                     "textSize":24,
                     "textColor":"#efa8ff",
                     "alpha":1.0,
                     "textHeight": 33
                  },
                 "title": {
                     "content": "(✪ω✪)",
                     "font": "AvenirNext-Bold",
                     "textSize": 15,
                     "textHeight": 20,
                     "textColor": "#efa8ff",
                     "alpha":1.0
                 }
             }
            ]
         } 
    },
    CountDown_LayoutType_0: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":9,
            "sizes":[
               {
                 "size": 1,
                 "layoutType": 0,
                 "name": "CountDown_IOS_Small",
                 "festivalName":"Halloween",
                 "source": "",
                 radius: 28,
                 "crop_props": defaultCropProps,
                 "remainDays": {
                     "font":"HelveticaNeue-Bold",
                     "textSize":66,
                     "textHeight":81,
                     "textColor": "#BD1E2C"
                 },
                 "days": {
                     "font":"HelveticaNeue-Bold",
                     "textSize":14,
                     "textHeight":17,
                     "textColor": "#BD1E2C"
                 },
                 "title": {
                     "content":"Halloween",
                     "font":"HelveticaNeue-Bold",
                     "textSize":16,
                     "textHeight":20,
                     "textColor": "#BD1E2C"
                 }
              },
               {
                 "size": 2,
                 "layoutType": 0,
                 "name": "CountDown_IOS_Medium",
                 "festivalName":"Halloween",
                 "source": "",
                    radius: 28,
                    "crop_props": defaultCropProps,
                 "remainDays": {
                     "font":"HelveticaNeue-Bold",
                     "textSize":46,
                     "textHeight":56,
                     "textColor": "#BD1E2C"
                 },
                 "days": {
                     "font":"HelveticaNeue-Bold",
                     "textSize":14,
                     "textHeight":17,
                     "textColor": "#BD1E2C"
                 },
                 "title": {
                     "content":"Halloween",
                     "font":"HelveticaNeue-Bold",
                     "textSize":24,
                     "textHeight":29,
                     "textColor": "#BD1E2C"
                 }
              },
               {
                "size": 3,
                "layoutType": 0,
                "name": "CountDown_IOS_Large",
                "festivalName":"Halloween",
                "source": "",
                radius: 28,
                "crop_props": defaultCropProps,
                "remainDays": {
                     "font":"HelveticaNeue-Bold",
                     "textSize":55,
                     "textHeight":67,
                     "textColor": "#BD1E2C"
                 },
                 "days": {
                     "font":"HelveticaNeue-Bold",
                     "textSize":12,
                     "textHeight":15,
                     "textColor": "#BD1E2C"
                 },
                 "title": {
                     "content":"Halloween",
                     "font":"HelveticaNeue-Bold",
                     "textSize":34,
                     "textHeight":42,
                     "textColor": "#BD1E2C"
                 }
              }
            ]
         },
         android: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":9,
            "sizes":[
               {
                 "size": 1,
                 "layoutType": 0,
                 "name": "CountDown_Android_Small",
                 "festivalName":"Halloween",
                 "source": "",
                 radius: 28,
                 "crop_props": defaultCropProps,
                 "remainDays": {
                     "font":"HelveticaNeue-Bold",
                     "textSize":66,
                     "textHeight":81,
                     "textColor": "#BD1E2C"
                 },
                 "days": {
                     "font":"HelveticaNeue-Bold",
                     "textSize":14,
                     "textHeight":17,
                     "textColor": "#BD1E2C"
                 },
                 "title": {
                     "content":"Halloween",
                     "font":"HelveticaNeue-Bold",
                     "textSize":16,
                     "textHeight":20,
                     "textColor": "#BD1E2C"
                 }
              },
               {
                 "size": 2,
                 "layoutType": 0,
                 "name": "CountDown_Android_Medium",
                 "festivalName":"Halloween",
                 "source": "",
                    radius: 28,
                    "crop_props": defaultCropProps,
                 "remainDays": {
                     "font":"HelveticaNeue-Bold",
                     "textSize":46,
                     "textHeight":56,
                     "textColor": "#BD1E2C"
                 },
                 "days": {
                     "font":"HelveticaNeue-Bold",
                     "textSize":14,
                     "textHeight":17,
                     "textColor": "#BD1E2C"
                 },
                 "title": {
                     "content":"Halloween",
                     "font":"HelveticaNeue-Bold",
                     "textSize":24,
                     "textHeight":29,
                     "textColor": "#BD1E2C"
                 }
              },
               {
                "size": 3,
                "layoutType": 0,
                "name": "CountDown_Android_Large",
                "festivalName":"Halloween",
                "source": "",
                radius: 28,
                "crop_props": defaultCropProps,
                "remainDays": {
                     "font":"HelveticaNeue-Bold",
                     "textSize":55,
                     "textHeight":67,
                     "textColor": "#BD1E2C"
                 },
                 "days": {
                     "font":"HelveticaNeue-Bold",
                     "textSize":12,
                     "textHeight":15,
                     "textColor": "#BD1E2C"
                 },
                 "title": {
                     "content":"Halloween",
                     "font":"HelveticaNeue-Bold",
                     "textSize":34,
                     "textHeight":42,
                     "textColor": "#BD1E2C"
                 }
              }
            ]
         }
    },
    Launcher_LayoutType_0: {
        common: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":14,
            "sizes":[
               {
                  "size":1,
                  "layoutType":0,
                  "name":"Launcher_Common_Small",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "title": {
                        "font":"HelveticaNeue",
                        "textSize":24,
                         "textColor":"#000000",
                         content: 'App Name'
                        },
                  "appLinks": [""],
                  "appLinksSource": Array.from({ length: 1 }, () => ({ source: '', "crop_props": DEFAULT_CROP_PROPS, }))
               },
               {
                  "size":2,
                  "layoutType":0,
                  "name":"Launcher_Common_Medium",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":["","","","","","","","","","","","",""],
                  "appLinksSource": Array.from({ length: 13 }, () => ({ source: '', "crop_props": DEFAULT_CROP_PROPS, }))
               },
               {
                  "size":3,
                  "layoutType":0,
                  "name":"Launcher_Common_Large",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":["","","","","","","","","","","","","","","","","","",""],
                  "appLinksSource": Array.from({ length: 19 }, () => ({ source: '', "crop_props": DEFAULT_CROP_PROPS, }))
               }
            ],
            "extraLargeWidget": {
              "version": 0,
              "type": 1,
              "layoutType": 0,
              radius: 28,
              "crop_props": defaultCropProps,
              "isGif": false,
              "supportsTransparency": true,
              "elwExtraBgIcon": {
                source: '',
              },
              "appLinks": Array.from({ length: 13 }, () => ''),
              "appLinksSource": Array.from({ length: 13 }, () => ({ source: '', "crop_props": DEFAULT_CROP_PROPS, }))
            }
        },
    },
    Launcher_LayoutType_1: {
        common: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":14,
            "sizes":[
               {
                  "size":1,
                  "layoutType":1,
                  "name":"Launcher_Common_Small",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "title": {
                        "font":"HelveticaNeue",
                        "textSize":24,
                         "textColor":"#000000",
                         "content": 'App Name',
                        },
                  "appLinks":[""],
                  "appLinksSource": Array.from({ length: 1 }, () => ({ source: '', "crop_props": DEFAULT_CROP_PROPS, }))
               },
               {
                  "size":2,
                  "layoutType":1,
                  "name":"Launcher_Common_Medium",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":["","","","","",""],
                  "appLinksSource": Array.from({ length: 6 }, () => ({ source: '', "crop_props": DEFAULT_CROP_PROPS, }))
               },
               {
                  "size":3,
                  "layoutType":1,
                  "name":"Launcher_Common_Large",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":["","","","","","","","",""],
                  "appLinksSource": Array.from({ length: 9 }, () => ({ source: '', "crop_props": DEFAULT_CROP_PROPS, }))
               }
            ],
            "extraLargeWidget": {
              "version": 0,
              "type": 1,
              "layoutType": 1,
              "isGif": false,
              "supportsTransparency": true,
              "elwExtraBgIcon": {
                source: '',
              },
              radius: 28,
              "crop_props": defaultCropProps,
              "appLinks": Array.from({ length: 12 }, () => ''),
              "appLinksSource": Array.from({ length: 12 }, () => ({ source: '', "crop_props": DEFAULT_CROP_PROPS, }))
            }
        }
    },
    Launcher_LayoutType_5: {
        common: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":14,
            "sizes":[
               {
                  "size":1,
                  "layoutType":5,
                  "name":"Launcher_Common_Small",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "title": {
                        "font":"HelveticaNeue",
                        "textSize":24,
                         "textColor":"#FFFFFF"
                        },
                  "appLinks":[""],
                //   "appLinksSource": Array.from({ length: 1 }, () => ({ source: '', "crop_props": DEFAULT_CROP_PROPS, }))
               },
               {
                  "size":2,
                  "layoutType":5,
                  "name":"Launcher_Common_Medium",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":["","","",""],
                //   "appLinksSource": Array.from({ length: 4 }, () => ({ source: '', "crop_props": DEFAULT_CROP_PROPS, }))
               },
               {
                  "size":3,
                  "layoutType":5,
                  "name":"Launcher_Common_Large",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":["","",""],
                //   "appLinksSource": Array.from({ length: 3 }, () => ({ source: '', "crop_props": DEFAULT_CROP_PROPS, }))
               }
            ],
            "extraLargeWidget": {
              "version": 0,
              "type": 1,
              "layoutType": 5,
              "isGif": false,
              "supportsTransparency": true,
              "elwExtraBgIcon": {
                source: '',
              },
              radius: 28,
              "crop_props": defaultCropProps,
              "appLinks": Array.from({ length: 10 }, () => ''),
              "appLinksSource": Array.from({ length: 10 }, () => ({ source: '', "crop_props": DEFAULT_CROP_PROPS, }))
            }
        }
    },
    Launcher_LayoutType_6: {
        common: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":14,
            "sizes":[
               {
                  "size":1,
                  "layoutType":6,
                  "name":"Launcher_Common_Small",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":[""],
               },
               {
                  "size":2,
                  "layoutType":6,
                  "name":"Launcher_Common_Medium",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":["",""],
               },
               {
                  "size":3,
                  "layoutType":6,
                  "name":"Launcher_Common_Large",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":["","","","",""],
               }
            ],
            "extraLargeWidget": {
              "version": 0,
              "type": 1,
              "layoutType": 6,
              "isGif": false,
              "supportsTransparency": true,
              "elwExtraBgIcon": {
                source: '',
              },
              radius: 28,
              "crop_props": defaultCropProps,
              "appLinks": Array.from({ length: 7 }, () => ''),
              "appLinksSource": Array.from({ length: 7 }, () => ({ source: '', "crop_props": DEFAULT_CROP_PROPS, }))
            }
        }
    },
    Launcher_LayoutType_7: {
        common: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":14,
            "sizes":[
               {
                  "size":1,
                  "layoutType":7,
                  "name":"Launcher_Common_Small",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":[""],
               },
               {
                  "size":2,
                  "layoutType":7,
                  "name":"Launcher_Common_Medium",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":["","","",""],
               },
               {
                  "size":3,
                  "layoutType":7,
                  "name":"Launcher_Common_Large",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":["","","",""],
               }
            ],
            "extraLargeWidget": {
              "version": 0,
              "type": 1,
              "layoutType": 7,
              "isGif": false,
              "supportsTransparency": true,
              "elwExtraBgIcon": {
                source: '',
              },
              radius: 28,
              "crop_props": defaultCropProps,
              "appLinks": Array.from({ length: 8 }, () => ''),
              "appLinksSource": Array.from({ length: 8 }, () => ({ source: '', "crop_props": DEFAULT_CROP_PROPS, }))
            }
        }
    },
    Launcher_LayoutType_8: {
        common: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":14,
            "sizes":[
               {
                  "size":1,
                  "layoutType":8,
                  "name":"Launcher_Common_Small",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":[""],
               },
               {
                  "size":2,
                  "layoutType":8,
                  "name":"Launcher_Common_Medium",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":["","","","",""],
               },
               {
                  "size":3,
                  "layoutType":8,
                  "name":"Launcher_Common_Large",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":["","","","","",""],
               }
            ],
            "extraLargeWidget": {
              "version": 0,
              "type": 1,
              "layoutType": 8,
              "isGif": false,
              "supportsTransparency": true,
              "elwExtraBgIcon": {
                source: '',
              },
              radius: 28,
              "crop_props": defaultCropProps,
              "appLinks": Array.from({ length: 8 }, () => ''),
              "appLinksSource": Array.from({ length: 8 }, () => ({ source: '', "crop_props": DEFAULT_CROP_PROPS, }))
            }
        }
    },
    Launcher_LayoutType_9: {
        common: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":14,
            "sizes":[
               {
                  "size":1,
                  "layoutType":9,
                  "name":"Launcher_Common_Small",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":[""],
               },
               {
                  "size":2,
                  "layoutType":9,
                  "name":"Launcher_Common_Medium",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":["","","","","","","",""],
               },
               {
                  "size":3,
                  "layoutType":9,
                  "name":"Launcher_Common_Large",
                  "source": "",
                  radius: 28,
                  "crop_props": defaultCropProps,
                  "appLinks":["","","","","","","","","",""],
               }
            ],
            "extraLargeWidget": {
              "version": 0,
              "type": 1,
              "layoutType": 9,
              "isGif": false,
              "supportsTransparency": true,
              "elwExtraBgIcon": {
                source: '',
              },
              radius: 28,
              "crop_props": defaultCropProps,
              "appLinks": Array.from({ length: 7 }, () => ''),
              "appLinksSource": Array.from({ length: 7 }, () => ({ source: '', "crop_props": DEFAULT_CROP_PROPS, }))
            }
        }
    },
    Dynamic_LayoutType_0: {
        common: {
            "version":0,
            "isLockScreen":false,
            "isGif": true,
            "type":13,
            "sizes":[
                   {
                      "size":1,
                      "name":"Dynamic_Common_Small",
                      "source": "",
                      radius: 28,
                      "crop_props": defaultCropProps,
                    },
                    {
                      "size":2,
                      "name":"Dynamic_Common_Medium",
                      "source": "",
                      radius: 28,
                      "crop_props": defaultCropProps,
                    },
                    {
                      "size":3,
                      "name":"Dynamic_Common_Large",
                      "source": "",
                      radius: 28,
                      "crop_props": defaultCropProps,
                    }
            ]
         }
    },
    Digital_LayoutType_0: {
        "ios": {
          "version": 0,
          "isLockScreen": false,
          "isGif": false,
          "type": 4,
          "sizes": [
            {
              "size": 1,
              "name": "Digital_IOS_Small",
              "source": "",
              radius: 28,
              "crop_props": defaultCropProps,
              "date": {
                "textAlignment": 2,
                "font": "AvenirNext-Medium",
                "textSize": 8,
                "textColor": "#000000"
              },
              "time": {
                "textAlignment": 2,
                "font": "HFDigits",
                "textSize": 40,
                "textColor": "#000000"
              },
              "weekday": {
                "show": true,
                "font": "AvenirNext-Medium",
                "textSize": 8,
                "selectedBgColor": "#000000",
                "selectedTextColor": "#FFFFFF",
                "unSelectedTextColor": "#000000"
              },
              "AmAndPm": {
                "show": true,
                "font": "AvenirNext-Medium",
                "textSize": 10,
                "textColor": "#000000"
              }
            },
            {
              "size": 2,
              "name": "Digital_IOS_Medium",
              "source": "",
              radius: 28,
              "crop_props": defaultCropProps,
              "date": {
                "textAlignment": 1,
                "font": "AvenirNext-Medium",
                "textSize": 10,
                "textColor": "#000000"
              },
              "time": {
                "textAlignment": 2,
                "font": "HFDigits",
                "textSize": 80,
                "textColor": "#000000"
              },
              "weekday": {
                "show": true,
                "font": "AvenirNext-Medium",
                "textSize": 10,
                "selectedBgColor": "#000000",
                "selectedTextColor": "#FFFFFF",
                "unSelectedTextColor": "#000000"
              },
              "AmAndPm": {
                "show": true,
                "font": "AvenirNext-Medium",
                "textSize": 10,
                "textColor": "#000000"
              }
            },
            {
              "size": 3,
              "name": "Digital_IOS_Large",
              "source": "",
              radius: 28,
              "crop_props": defaultCropProps,
              "date": {
                "textAlignment": 2,
                "font": "AvenirNext-Medium",
                "textSize": 14,
                "textColor": "#000000"
              },
              "time": {
                "textAlignment": 2,
                "font": "HFDigits",
                "textSize": 90,
                "textColor": "#000000"
              },
              "weekday": {
                "show": true,
                "font": "AvenirNext-Medium",
                "textSize": 14,
                "selectedBgColor": "#000000",
                "selectedTextColor": "#FFFFFF",
                "unSelectedTextColor": "#000000"
              },
              "AmAndPm": {
                "show": true,
                "font": "AvenirNext-Medium",
                "textSize": 14,
                "textColor": "#000000"
              }
            }
          ]
        },
        "android": {
            "version": 0,
            "isLockScreen": false,
            "isGif": false,
            "type": 4,
            "sizes": [
              {
                "size": 1,
                "name": "Digital_Android_Small",
                "source": "",
                radius: 28,
                "crop_props": defaultCropProps,
                "date": {
                  "textAlignment": 2,
                  "font": "AvenirNext-Medium",
                  "textSize": 8,
                  "textColor": "#000000"
                },
                "time": {
                  "textAlignment": 2,
                  "font": "HFDigits",
                  "textSize": 40,
                  "textColor": "#000000"
                },
                "weekday": {
                  "show": true,
                  "font": "AvenirNext-Medium",
                  "textSize": 8,
                  "selectedBgColor": "#000000",
                  "selectedTextColor": "#FFFFFF",
                  "unSelectedTextColor": "#000000"
                },
                "AmAndPm": {
                  "show": true,
                  "font": "AvenirNext-Medium",
                  "textSize": 10,
                  "textColor": "#000000"
                }
              },
              {
                "size": 2,
                "name": "Digital_Android_Medium",
                "source": "",
                radius: 28,
                "crop_props": defaultCropProps,
                "date": {
                  "textAlignment": 1,
                  "font": "AvenirNext-Medium",
                  "textSize": 10,
                  "textColor": "#000000"
                },
                "time": {
                  "textAlignment": 2,
                  "font": "HFDigits",
                  "textSize": 80,
                  "textColor": "#000000"
                },
                "weekday": {
                  "show": true,
                  "font": "AvenirNext-Medium",
                  "textSize": 10,
                  "selectedBgColor": "#000000",
                  "selectedTextColor": "#FFFFFF",
                  "unSelectedTextColor": "#000000"
                },
                "AmAndPm": {
                  "show": true,
                  "font": "AvenirNext-Medium",
                  "textSize": 10,
                  "textColor": "#000000"
                }
              },
              {
                "size": 3,
                "name": "Digital_Android_Large",
                "source": "",
                radius: 28,
                "crop_props": defaultCropProps,
                "date": {
                  "textAlignment": 2,
                  "font": "AvenirNext-Medium",
                  "textSize": 14,
                  "textColor": "#000000"
                },
                "time": {
                  "textAlignment": 2,
                  "font": "HFDigits",
                  "textSize": 90,
                  "textColor": "#000000"
                },
                "weekday": {
                  "show": true,
                  "font": "AvenirNext-Medium",
                  "textSize": 14,
                  "selectedBgColor": "#000000",
                  "selectedTextColor": "#FFFFFF",
                  "unSelectedTextColor": "#000000"
                },
                "AmAndPm": {
                  "show": true,
                  "font": "AvenirNext-Medium",
                  "textSize": 14,
                  "textColor": "#000000"
                }
              }
            ]
          }
      },
    Weather_LayoutType_0: {
        "ios": {
            "version": 0,
            "isLockScreen": false,
            "isGif": false,
            "type": 12,
            "separateLineColor": "#FFFFFF",
            "separateLineAlpha": 0.3,
            "imageCloud": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageRain": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageSnow": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageSun": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageThunder": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageWind": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "sizes": [
                {
                    "size": 1,
                    "layoutType": 0,
                    "name": "Weather_IOS_Small",
                    "source": "",
                    "crop_props": defaultCropProps,
                    radius: 28,
                    "weatherMain": {
                        "font": "AvenirNext-Medium",
                        "textSize": 40,
                        "textColor": "#000000"
                    },
                    "weatherSub": {
                        "font": "AvenirNext-Medium",
                        "textSize": 10,
                        "textColor": "#000000"
                    },
                },
                {
                    "size": 2,
                    "layoutType": 0,
                    "name": "Weather_IOS_Medium",
                    "source": "",
                    radius: 28,
                    "crop_props": defaultCropProps,
                    "weatherMain": {
                        "font": "AvenirNext-Medium",
                        "textSize": 40,
                        "textColor": "#000000"
                    },
                    "weatherSub": {
                        "font": "AvenirNext-Medium",
                        "textSize": 10,
                        "textColor": "#000000"
                    },
                },
                {
                    "size": 3,
                    "layoutType": 0,
                    "name": "Weather_IOS_Large",
                    "source": "",
                    radius: 28,
                    "crop_props": defaultCropProps,
                    "weatherMain": {
                        "font": "AvenirNext-Medium",
                        "textSize": 40,
                        "textColor": "#000000"
                    },
                    "weatherSub": {
                        "font": "AvenirNext-Medium",
                        "textSize": 10,
                        "textColor": "#000000"
                    },
                }
            ]
        },
        "android": {
            "version": 0,
            "isLockScreen": false,
            "isGif": false,
            "type": 12,
            "separateLineColor": "#FFFFFF",
            "separateLineAlpha": 0.3,
            "imageCloud": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageRain": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageSnow": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageSun": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageThunder": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageWind": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "sizes": [
                {
                    "size": 1,
                    "layoutType": 0,
                    "name": "Weather_Android_Small",
                    "source": "",
                    "crop_props": defaultCropProps,
                    radius: 28,
                    "weatherMain": {
                        "font": "AvenirNext-Medium",
                        "textSize": 40,
                        "textColor": "#000000"
                    },
                    "weatherSub": {
                        "font": "AvenirNext-Medium",
                        "textSize": 10,
                        "textColor": "#000000"
                    },
                },
                {
                    "size": 2,
                    "layoutType": 0,
                    "name": "Weather_Android_Medium",
                    "source": "",
                    radius: 28,
                    "crop_props": defaultCropProps,
                    "weatherMain": {
                        "font": "AvenirNext-Medium",
                        "textSize": 40,
                        "textColor": "#000000"
                    },
                    "weatherSub": {
                        "font": "AvenirNext-Medium",
                        "textSize": 10,
                        "textColor": "#000000"
                    },
                },
                {
                    "size": 3,
                    "layoutType": 0,
                    "name": "Weather_Android_Large",
                    "source": "",
                    radius: 28,
                    "crop_props": defaultCropProps,
                    "weatherMain": {
                        "font": "AvenirNext-Medium",
                        "textSize": 40,
                        "textColor": "#000000"
                    },
                    "weatherSub": {
                        "font": "AvenirNext-Medium",
                        "textSize": 10,
                        "textColor": "#000000"
                    },
                }
            ]
        }
    },
    Weather_LayoutType_1: {
        "ios": {
            "version": 0,
            "isLockScreen": false,
            "isGif": false,
            "type": 12,
            // "separateLineColor": "#FFFFFF",
            // "separateLineAlpha": 0.3,
            "imageCloud": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageRain": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageSnow": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageSun": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageThunder": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageWind": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "sizes": [
                {
                    "size": 1,
                    "layoutType": 1,
                    "name": "Weather_IOS_Small",
                    "source": "",
                    "crop_props": defaultCropProps,
                    radius: 28,
                    "weatherWeekday": {
                        "font": "HFGeo",
                        "textSize": 20,
                        "textColor": "#000000"
                    },
                    "weatherDate": {
                        "font": "HFGeo",
                        "textSize": 13,
                        "textColor": "#000000"
                    },
                    "weatherSub": {
                        "font": "HFGeo",
                        "textSize": 14,
                        "textColor": "#000000"
                    }
                },
                {
                    "size": 2,
                    "layoutType": 1,
                    "name": "Weather_IOS_Medium",
                    "source": "",
                    radius: 28,
                    "crop_props": defaultCropProps,
                    "weatherWeekday": {
                        "font": "HFGeo",
                        "textSize": 25,
                        "textColor": "#000000"
                    },
                    "weatherDate": {
                        "font": "HFGeo",
                        "textSize": 18,
                        "textColor": "#000000"
                    },
                    "weatherSub": {
                        "font": "HFGeo",
                        "textSize": 14,
                        "textColor": "#000000"
                    }
                },
                {
                    "size": 3,
                    "layoutType": 1,
                    "name": "Weather_IOS_Large",
                    "source": "",
                    radius: 28,
                    "crop_props": defaultCropProps,
                    "weatherWeekday": {
                        "font": "HFGeo",
                        "textSize": 25,
                        "textColor": "#000000"
                    },
                    "weatherDate": {
                        "font": "HFGeo",
                        "textSize": 18,
                        "textColor": "#000000"
                    },
                    "weatherSub": {
                        "font": "HFGeo",
                        "textSize": 14,
                        "textColor": "#000000"
                    }
                }
            ]
        },
        "android": {
            "version": 0,
            "isLockScreen": false,
            "isGif": false,
            "type": 12,
            // "separateLineColor": "#FFFFFF",
            // "separateLineAlpha": 0.3,
            "imageCloud": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageRain": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageSnow": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageSun": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageThunder": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageWind": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "sizes": [
                {
                    "size": 1,
                    "layoutType": 1,
                    "name": "Weather_Android_Small",
                    "source": "",
                    "crop_props": defaultCropProps,
                    radius: 28,
                    "weatherWeekday": {
                        "font": "HFGeo",
                        "textSize": 20,
                        "textColor": "#000000"
                    },
                    "weatherDate": {
                        "font": "HFGeo",
                        "textSize": 13,
                        "textColor": "#000000"
                    },
                    "weatherSub": {
                        "font": "HFGeo",
                        "textSize": 14,
                        "textColor": "#000000"
                    }
                },
                {
                    "size": 2,
                    "layoutType": 1,
                    "name": "Weather_Android_Medium",
                    "source": "",
                    radius: 28,
                    "crop_props": defaultCropProps,
                    "weatherWeekday": {
                        "font": "HFGeo",
                        "textSize": 25,
                        "textColor": "#000000"
                    },
                    "weatherDate": {
                        "font": "HFGeo",
                        "textSize": 18,
                        "textColor": "#000000"
                    },
                    "weatherSub": {
                        "font": "HFGeo",
                        "textSize": 14,
                        "textColor": "#000000"
                    }
                },
                {
                    "size": 3,
                    "layoutType": 1,
                    "name": "Weather_Android_Large",
                    "source": "",
                    radius: 28,
                    "crop_props": defaultCropProps,
                    "weatherWeekday": {
                        "font": "HFGeo",
                        "textSize": 25,
                        "textColor": "#000000"
                    },
                    "weatherDate": {
                        "font": "HFGeo",
                        "textSize": 18,
                        "textColor": "#000000"
                    },
                    "weatherSub": {
                        "font": "HFGeo",
                        "textSize": 14,
                        "textColor": "#000000"
                    }
                }
            ]
        }
    },
    Weather_LayoutType_2: {
        "ios": {
            "version": 0,
            "isLockScreen": false,
            "isGif": false,
            "type": 12,
            "imageCloud": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageRain": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageSnow": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageSun": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageThunder": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageWind": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "sizes": [
                {
                    "size": 1,
                    "layoutType": 2,
                    "name": "Weather_IOS_Small",
                    "textAlignment": 1,
                    "source": "",
                    "crop_props": defaultCropProps,
                    radius: 28,
                    "weatherMain": {
                        "textColor": "#F5F1D8"
                    },
                    "weatherWeekday": {
                        "font": "Helvetica-Medium",
                        "textSize": 20,
                        "textColor": "#F5F1D8"
                    },
                    "weatherDate": {
                        "textColor": "#F5F1D8"
                    },
                    "weatherSub": {
                        "textColor": "#F5F1D8"
                    }
                },
                {
                    "size": 2,
                    "layoutType": 2,
                    "name": "Weather_IOS_Medium",
                    "textAlignment": 1,
                    "source": "",
                    "crop_props": defaultCropProps,
                    radius: 28,
                    "weatherMain": {
                        "textColor": "#F5F1D8"
                    },
                    "weatherWeekday": {
                        "font": "Helvetica-Medium",
                        "textSize": 36,
                        "textColor": "#F5F1D8"
                    },
                    "weatherDate": {
                        "textColor": "#F5F1D8"
                    },
                    "weatherSub": {
                        "textColor": "#F5F1D8"
                    }
                },
                {
                    "size": 3,
                    "layoutType": 2,
                    "name": "Weather_IOS_Large",
                    "textAlignment": 1,
                    "source": "",
                    "crop_props": defaultCropProps,
                    radius: 28,
                    "weatherMain": {
                        "textColor": "#F5F1D8"
                    },
                    "weatherWeekday": {
                        "font": "Helvetica-Medium",
                        "textSize": 45,
                        "textColor": "#F5F1D8"
                    },
                    "weatherDate": {
                        "textColor": "#F5F1D8"
                    },
                    "weatherSub": {
                        "textColor": "#F5F1D8"
                    }
                }
            ]
        },
        "android": {
            "version": 0,
            "isLockScreen": false,
            "isGif": false,
            "type": 12,
            "imageCloud": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageRain": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageSnow": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageSun": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageThunder": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "imageWind": {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "sizes": [
                {
                    "size": 1,
                    "layoutType": 2,
                    "name": "Weather_Android_Small",
                    "textAlignment": 1,
                    "source": "",
                    "crop_props": defaultCropProps,
                    radius: 28,
                    "weatherMain": {
                        "textColor": "#F5F1D8"
                    },
                    "weatherWeekday": {
                        "font": "Helvetica-Medium",
                        "textSize": 20,
                        "textColor": "#F5F1D8"
                    },
                    "weatherDate": {
                        "textColor": "#F5F1D8"
                    },
                    "weatherSub": {
                        "textColor": "#F5F1D8"
                    }
                },
                {
                    "size": 2,
                    "layoutType": 2,
                    "name": "Weather_Android_Medium",
                    "textAlignment": 1,
                    "source": "",
                    "crop_props": defaultCropProps,
                    radius: 28,
                    "weatherMain": {
                        "textColor": "#F5F1D8"
                    },
                    "weatherWeekday": {
                        "font": "Helvetica-Medium",
                        "textSize": 36,
                        "textColor": "#F5F1D8"
                    },
                    "weatherDate": {
                        "textColor": "#F5F1D8"
                    },
                    "weatherSub": {
                        "textColor": "#F5F1D8"
                    }
                },
                {
                    "size": 3,
                    "layoutType": 2,
                    "name": "Weather_Android_Large",
                    "textAlignment": 1,
                    "source": "",
                    "crop_props": defaultCropProps,
                    radius: 28,
                    "weatherMain": {
                        "textColor": "#F5F1D8"
                    },
                    "weatherWeekday": {
                        "font": "Helvetica-Medium",
                        "textSize": 45,
                        "textColor": "#F5F1D8"
                    },
                    "weatherDate": {
                        "textColor": "#F5F1D8"
                    },
                    "weatherSub": {
                        "textColor": "#F5F1D8"
                    }
                }
            ]
        }
    },
    Clock_LayoutType_0: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":3,
            "textAlignment":2,
            "sizes":[
               {
                  "size":1,
                  "name":"Clock_IOS_Small",
                  "source": "",
                  "crop_props": defaultCropProps,
                  radius: 28,
                  "clock":{
                      "clockPadding": 16,
                      "dialImage":"",
                      "hourHandImage":"",
                      "minuteHandImage":""
                  }
              },
               {
                   "size":2,
                   "name":"Clock_IOS_Medium",
                   "textAlignment":2,
                   "itemSpacing":24,
                   "lineSpacing":8,
                   "bgImage": "",
                   "source": "",
                   "crop_props": defaultCropProps,
                   radius: 28,
                   "clock":{
                       "clockPadding": 16,
                       "textPadding": 16,
                       "dialImage":"",
                       "hourHandImage":"",
                       "minuteHandImage": ""
                   },
                   "day":{
                      "font":"AvenirNext-HeavyItalic",
                      "textSize":24,
                      "textHeight":33,
                      "textColor":"#000000",
                      "alpha":1.0
                   },
                   "date":{
                      "font":"AvenirNext-HeavyItalic",
                      "textSize":16,
                      "textHeight":22,
                      "textColor":"#000000",
                      "alpha":1.0
                   }
              },
               {
                  "size":3,
                  "name":"Clock_IOS_Large",
                  "source": "",
                  "crop_props": defaultCropProps,
                  radius: 28,
                  "clock":{
                      "clockPadding": 21,
                      "dialImage": "",
                      "hourHandImage": "",
                      "minuteHandImage": "",
                  }
              }
            ]
         },
         android: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":3,
            "textAlignment":2,
            "sizes":[
               {
                  "size":1,
                  "name":"Clock_Android_Small",
                  "source": "",
                  "crop_props": defaultCropProps,
                  radius: 28,
                  "clock":{
                      "clockPadding": 16,
                      "dialImage":"",
                      "hourHandImage":"",
                      "minuteHandImage":""
                  }
              },
               {
                   "size":2,
                   "name":"Clock_Android_Medium",
                   "textAlignment":2,
                   "itemSpacing":24,
                   "lineSpacing":8,
                   "bgImage": "",
                   "source": "",
                   "crop_props": defaultCropProps,
                   radius: 28,
                   "clock":{
                       "clockPadding": 16,
                       "textPadding": 16,
                       "dialImage":"",
                       "hourHandImage":"",
                       "minuteHandImage": ""
                   },
                   "day":{
                      "font":"AvenirNext-HeavyItalic",
                      "textSize":24,
                      "textHeight":33,
                      "textColor":"#000000",
                      "alpha":1.0
                   },
                   "date":{
                      "font":"AvenirNext-HeavyItalic",
                      "textSize":16,
                      "textHeight":22,
                      "textColor":"#000000",
                      "alpha":1.0
                   }
              },
               {
                  "size":3,
                  "name":"Clock_Android_Large",
                  "source": "",
                  "crop_props": defaultCropProps,
                  radius: 28,
                  "clock":{
                      "clockPadding": 21,
                      "dialImage": "",
                      "hourHandImage": "",
                      "minuteHandImage": "",
                  }
              }
            ]
         }
    },
    Clock_LayoutType_1: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":3,
            "textAlignment":2,
            minuteClock: {
                "source": "",
                "crop_props": defaultCropProps,
            },
            hourClock: {
                "source": "",
                "crop_props": defaultCropProps,
            },
            dotClock: {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "sizes":[
               {
                  "size":1,
                  "name":"Clock_IOS_Small",
                  "layoutType":1,
                  "source": "",
                  "crop_props": defaultCropProps,
                  radius: 28,
                  "clock":{
                      "clockPadding": 16,
                      "dialImage":"",
                      "hourHandImage":"",
                      "minuteHandImage":""
                  }
              },
               {
                   "size":2,
                   "name":"Clock_IOS_Medium",
                   "textAlignment":2,
                   "itemSpacing":24,
                   "lineSpacing":8,
                   "bgImage": "",
                   "layoutType":1,
                   "source": "",
                   "crop_props": defaultCropProps,
                   radius: 28,
                   "clock":{
                       "clockPadding": 16,
                       "textPadding": 16,
                       "dialImage":"",
                       "hourHandImage":"",
                       "minuteHandImage": ""
                   },
                   "day":{
                      "font":"AvenirNext-HeavyItalic",
                      "textSize":24,
                      "textHeight":33,
                      "textColor":"#000000",
                      "alpha":1.0
                   },
                   "date":{
                      "font":"AvenirNext-HeavyItalic",
                      "textSize":16,
                      "textHeight":22,
                      "textColor":"#000000",
                      "alpha":1.0
                   }
              },
               {
                  "size":3,
                  "name":"Clock_IOS_Large",
                  "layoutType":1,
                  "source": "",
                  "crop_props": defaultCropProps,
                  radius: 28,
                  "clock":{
                      "clockPadding": 21,
                      "dialImage": "",
                      "hourHandImage": "",
                      "minuteHandImage": "",
                  }
              }
            ]
         },
         android: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":3,
            "textAlignment":2,
            minuteClock: {
                "source": "",
                "crop_props": defaultCropProps,
            },
            hourClock: {
                "source": "",
                "crop_props": defaultCropProps,
            },
            dotClock: {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "sizes":[
               {
                  "size":1,
                  "name":"Clock_Android_Small",
                  "layoutType":1,
                  "source": "",
                  "crop_props": defaultCropProps,
                  radius: 28,
                  "clock":{
                      "clockPadding": 16,
                      "dialImage":"",
                      "hourHandImage":"",
                      "minuteHandImage":""
                  }
              },
               {
                   "size":2,
                   "name":"Clock_Android_Medium",
                   "textAlignment":2,
                   "itemSpacing":24,
                   "lineSpacing":8,
                   "bgImage": "",
                   "layoutType":1,
                   "source": "",
                   "crop_props": defaultCropProps,
                   radius: 28,
                   "clock":{
                       "clockPadding": 16,
                       "textPadding": 16,
                       "dialImage":"",
                       "hourHandImage":"",
                       "minuteHandImage": ""
                   },
                   "day":{
                      "font":"AvenirNext-HeavyItalic",
                      "textSize":24,
                      "textHeight":33,
                      "textColor":"#000000",
                      "alpha":1.0
                   },
                   "date":{
                      "font":"AvenirNext-HeavyItalic",
                      "textSize":16,
                      "textHeight":22,
                      "textColor":"#000000",
                      "alpha":1.0
                   }
              },
               {
                  "size":3,
                  "name":"Clock_Android_Large",
                  "layoutType":1,
                  "source": "",
                  "crop_props": defaultCropProps,
                  radius: 28,
                  "clock":{
                      "clockPadding": 21,
                      "dialImage": "",
                      "hourHandImage": "",
                      "minuteHandImage": "",
                  }
              }
            ]
         }, 
    },
    Music_LayoutType_0: {
        ios: {
            "version": 0,
            "isLockScreen": false,
            "isGif": false,
            "type": 17,
            "music": {
              "source": "",
              "singer": "Michael Jackson",
              "songName": "Billie Jean",
              "crop_props": defaultCropProps,
            },
            "sizes": [
              {
                "size": 1,
                "layoutType": 0,
                "name": "Music_IOS_Small",
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "player": {
                  "borderColor": "#000000",
                  "textColor": "#000000",
                  "font": "AvenirNext-DemiBold",
                  "commonField": "AvenirNext-Medium",
                  "textSize": 18,
                  "intCommonField": 12,
                },
                "appLinks":[-2]
              },
              {
                "size": 2,
                "layoutType": 0,
                "name": "Music_IOS_Medium",
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "player": {
                  "borderColor": "#000000",
                  "textColor": "#000000",
                  "font": "AvenirNext-DemiBold",
                  "commonField": "AvenirNext-Medium",
                  "textSize": 10,
                  "intCommonField": 8,
                  "source": "",
                  "crop_props": defaultCropProps,
                },
                "appLinks":[-2]
              },
              {
                "size": 3,
                "layoutType": 0,
                "name": "Music_IOS_Large",
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "player": {
                  "borderColor": "#000000",
                  "textColor": "#000000",
                  "font": "AvenirNext-DemiBold",
                  "commonField": "AvenirNext-Medium",
                  "textSize": 18,
                  "intCommonField": 12,
                  "source": "",
                  "crop_props": defaultCropProps,
                },
                "appLinks":[-2]
              }
            ]
          },
        android: {
            "version": 0,
            "isLockScreen": false,
            "isGif": false,
            "type": 17,
            "music": {
                "source": "",
                "singer": "Michael Jackson",
                "songName": "Billie Jean",
                "crop_props": defaultCropProps,
            },
            "sizes": [
              {
                "size": 1,
                "layoutType": 0,
                "name": "Music_Android_Small",
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "player": {
                  "borderColor": "#000000",
                  "textColor": "#000000",
                  "font": "AvenirNext-DemiBold",
                  "commonField": "AvenirNext-Medium",
                  "textSize": 18,
                  "intCommonField": 12,
                },
                "appLinks":[-2]
              },
              {
                "size": 2,
                "layoutType": 0,
                "name": "Music_Android_Medium",
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "player": {
                  "borderColor": "#000000",
                  "textColor": "#000000",
                  "font": "AvenirNext-DemiBold",
                  "commonField": "AvenirNext-Medium",
                  "textSize": 10,
                  "intCommonField": 8,
                  "source": "",
                  "crop_props": defaultCropProps,
                },
                "appLinks":[-2]
              },
              {
                "size": 3,
                "layoutType": 0,
                "name": "Music_Android_Large",
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "player": {
                  "borderColor": "#000000",
                  "textColor": "#000000",
                  "font": "AvenirNext-DemiBold",
                  "commonField": "AvenirNext-Medium",
                  "textSize": 18,
                  "intCommonField": 12,
                  "source": "",
                  "crop_props": defaultCropProps,
                },
                "appLinks":[-2]
              }
            ]
          }  
    },
    TimeMixBattery_LayoutType_0: {
        ios: {
            "version": 0,
            "isLockScreen": false,
            "isGif": false,
            "type": 15,
            "sizes": [
              {
                "size": 1,
                "layoutType": 0,
                "name": "Time_Mix_Battery_IOS_Small",
                "padding": 16,
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "battery": {
                  "backgroundColor": "000000",
                  "textColor": "#FFFFFF"
                },
                "time": {
                  "font": "AvenirNext-Heavy",
                  "textSize": 60,
                  "textHeight": 82,
                  "textColor": "#000000",
                  "alpha": 0.5,
                  "topTextAlignment": 3,
                  "bottomTextAlignment": 2
                }
              },
              {
                "size": 2,
                "layoutType": 0,
                "name": "Time_Mix_Battery_IOS_Medium",
                "padding": 86,
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "battery": {
                  "backgroundColor": "#000000",
                  "textColor": "#FFFFFF"
                },
                "time": {
                  "font": "AvenirNext-Heavy",
                  "textSize": 90,
                  "textHeight": 123,
                  "textColor": "#000000",
                  "alpha": 0.5,
                  "topTextAlignment": 3,
                  "bottomTextAlignment": 2
                }
              },
              {
                "size": 3,
                "layoutType": 0,
                "name": "Time_Mix_Battery_IOS_Large",
                "padding": 46,
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "battery": {
                  "backgroundColor": "#000000",
                  "textColor": "#FFFFFF"
                },
                "time": {
                  "font": "AvenirNext-Heavy",
                  "textSize": 150,
                  "textHeight": 205,
                  "textColor": "000000",
                  "alpha": 0.5,
                  "topTextAlignment": 3,
                  "bottomTextAlignment": 2
                }
              }
            ]
          },
        android: {
            "version": 0,
            "isLockScreen": false,
            "isGif": false,
            "type": 15,
            "sizes": [
              {
                "size": 1,
                "layoutType": 0,
                "name": "Time_Mix_Battery_Android_Small",
                "padding": 16,
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "battery": {
                  "backgroundColor": "000000",
                  "textColor": "#FFFFFF"
                },
                "time": {
                  "font": "AvenirNext-Heavy",
                  "textSize": 60,
                  "textHeight": 82,
                  "textColor": "#000000",
                  "alpha": 0.5,
                  "topTextAlignment": 3,
                  "bottomTextAlignment": 2
                }
              },
              {
                "size": 2,
                "layoutType": 0,
                "name": "Time_Mix_Battery_Android_Medium",
                "padding": 86,
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "battery": {
                  "backgroundColor": "#000000",
                  "textColor": "#FFFFFF"
                },
                "time": {
                  "font": "AvenirNext-Heavy",
                  "textSize": 90,
                  "textHeight": 123,
                  "textColor": "#000000",
                  "alpha": 0.5,
                  "topTextAlignment": 3,
                  "bottomTextAlignment": 2
                }
              },
              {
                "size": 3,
                "layoutType": 0,
                "name": "Time_Mix_Battery_Android_Large",
                "padding": 46,
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "battery": {
                  "backgroundColor": "#000000",
                  "textColor": "#FFFFFF"
                },
                "time": {
                  "font": "AvenirNext-Heavy",
                  "textSize": 150,
                  "textHeight": 205,
                  "textColor": "000000",
                  "alpha": 0.5,
                  "topTextAlignment": 3,
                  "bottomTextAlignment": 2
                }
              }
            ]
          }  
    },
    TimeMixCalendarMixBattery_LayoutType_0: {
        ios: {
            "version": 0,
            "isLockScreen": false,
            "isGif": false,
            "type": 16,
            "textAlignment": 3,
            "sizes": [
              {
                "size": 1,
                "layoutType": 0,
                "padding": 16,
                "name": "Time_Mix_Calendar_Mix_Battery_IOS_Small",
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "battery": {
                  "backgroundColor": "#FFF1D3",
                  "textColor": "#4F1826"
                },
                "time": {
                  "font": "AvenirNext-Heavy",
                  "textSize": 55,
                  "textHeight": 75,
                  "textColor": "#FFF1D3",
                  "alpha": 0.8
                },
                "day": {
                  "font": "AvenirNext-Medium",
                  "textSize": 19,
                  "textHeight": 26,
                  "textColor": "#FFF1D3",
                  "alpha": 1.0,
                  "topSpacing":15,
                  "bottomSpacing": 36
                },
                "date": {
                  "font": "Helvetica",
                  "textSize": 14,
                  "textHeight": 14,
                  "textColor": "#FFF1D3",
                  "alpha": 1.0
                }
              },
              {
                "size": 2,
                "layoutType": 0,
                "name": "Time_Mix_Calendar_Mix_Battery_IOS_Medium",
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "padding": 16,
                "battery": {
                  "backgroundColor": "#FFF1D3",
                  "textColor": "#4F1826"
                },
                "time": {
                  "font": "HelveticaNeue-Bold",
                  "textSize": 38,
                  "textHeight": 46,
                  "textColor": "#FFF1D3",
                  "alpha": 1.0
                },
                "day": {
                  "font": "AvenirNext-Medium",
                  "textSize": 20,
                  "textHeight": 27,
                  "textColor": "#FFF1D3",
                  "alpha": 1.0,
                  "topSpacing": 69,
                  "bottomSpacing": 40
                },
                "date": {
                  "font": "AvenirNext-Medium",
                  "textSize": 20,
                  "textHeight": 27,
                  "textColor": "#FFF1D3",
                  "alpha": 1.0
                }
              },
              {
                "size": 3,
                "layoutType": 0,
                "name": "Time_Mix_Calendar_Mix_Battery_IOS_Large",
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "padding": 16,
                "battery": {
                  "backgroundColor": "#FFF1D3",
                  "textColor": "#4F1826"
                },
                "time": {
                  "font": "AvenirNext-Heavy",
                  "textSize": 125,
                  "textHeight": 171,
                  "textColor": "#FFF1D3",
                  "alpha": 0.8
                },
                "day": {
                  "font": "AvenirNext-Medium",
                  "textSize": 37,
                  "textHeight": 51,
                  "textColor": "#FFF1D3",
                  "alpha": 1.0,
                  "topSpacing": 100,
                  "bottomSpacing": 67
                },
                "date": {
                  "font": "Helvetica",
                  "textSize": 25,
                  "textHeight": 25,
                  "textColor": "#FFF1D3",
                  "alpha": 1.0
                }
              }
            ]
          },
        android: {
            "version": 0,
            "isLockScreen": false,
            "isGif": false,
            "type": 16,
            "textAlignment": 3,
            "sizes": [
              {
                "size": 1,
                "layoutType": 0,
                "padding": 16,
                "name": "Time_Mix_Calendar_Mix_Battery_Android_Small",
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "battery": {
                  "backgroundColor": "#FFF1D3",
                  "textColor": "#4F1826"
                },
                "time": {
                  "font": "AvenirNext-Heavy",
                  "textSize": 55,
                  "textHeight": 75,
                  "textColor": "#FFF1D3",
                  "alpha": 0.8
                },
                "day": {
                  "font": "AvenirNext-Medium",
                  "textSize": 19,
                  "textHeight": 26,
                  "textColor": "#FFF1D3",
                  "alpha": 1.0,
                  "topSpacing":15,
                  "bottomSpacing": 36
                },
                "date": {
                  "font": "Helvetica",
                  "textSize": 14,
                  "textHeight": 14,
                  "textColor": "#FFF1D3",
                  "alpha": 1.0
                }
              },
              {
                "size": 2,
                "layoutType": 0,
                "name": "Time_Mix_Calendar_Mix_Battery_Android_Medium",
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "padding": 16,
                "battery": {
                  "backgroundColor": "#FFF1D3",
                  "textColor": "#4F1826"
                },
                "time": {
                  "font": "HelveticaNeue-Bold",
                  "textSize": 38,
                  "textHeight": 46,
                  "textColor": "#FFF1D3",
                  "alpha": 1.0
                },
                "day": {
                  "font": "AvenirNext-Medium",
                  "textSize": 20,
                  "textHeight": 27,
                  "textColor": "#FFF1D3",
                  "alpha": 1.0,
                  "topSpacing": 69,
                  "bottomSpacing": 40
                },
                "date": {
                  "font": "AvenirNext-Medium",
                  "textSize": 20,
                  "textHeight": 27,
                  "textColor": "#FFF1D3",
                  "alpha": 1.0
                }
              },
              {
                "size": 3,
                "layoutType": 0,
                "name": "Time_Mix_Calendar_Mix_Battery_Android_Large",
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                "padding": 16,
                "battery": {
                  "backgroundColor": "#FFF1D3",
                  "textColor": "#4F1826"
                },
                "time": {
                  "font": "AvenirNext-Heavy",
                  "textSize": 125,
                  "textHeight": 171,
                  "textColor": "#FFF1D3",
                  "alpha": 0.8
                },
                "day": {
                  "font": "AvenirNext-Medium",
                  "textSize": 37,
                  "textHeight": 51,
                  "textColor": "#FFF1D3",
                  "alpha": 1.0,
                  "topSpacing": 100,
                  "bottomSpacing": 67
                },
                "date": {
                  "font": "Helvetica",
                  "textSize": 25,
                  "textHeight": 25,
                  "textColor": "#FFF1D3",
                  "alpha": 1.0
                }
              }
            ]
          }
    },
    TimeMixCalendarMixBattery_LayoutType_1: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":16,
            "sizes":[
                   {
                      "size":1,
                 "layoutType": 1,
                 "name": "Time_Mix_Calendar_Mix_Battery_IOS_Small",
                 "source": "",
                 "crop_props": defaultCropProps,
                 radius: 28,
                     "battery": {
                   "backgroundColor": "#D8D8D8",
                   "textColor":"#FFFFFF"
                      },
                      "time":{
                           "font":"AvenirNext-Heavy",
                           "textSize":60,
                           "textColor":"#FFBCBC",
                           "alpha":1.0,
                      "topTextAlignment": 3,
                      "bottomTextAlignment": 2
                      },
                      "day" :{
                           "font":"PingFangSC-Semibold",
                           "textSize":19,
                           "textColor":"#000000",
                           "alpha":1.0
                      }
                   },
                   {
                      "size":2,
                 "layoutType": 1,
                "name": "Time_Mix_Calendar_Mix_Battery_IOS_Medium",
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                 "battery": {
                     "backgroundColor": "#D8D8D8",
                     "textColor":"#FFFFFF"
                  },
                      "time":{
                           "font":"AvenirNext-Heavy",
                           "textSize":75,
                           "textColor":"#FFBCBC",
                           "alpha":1.0,
                      "topTextAlignment": 1,
                      "bottomTextAlignment": 3
                      },
                      "day" :{
                           "font":"PingFangSC-Semibold",
                           "textSize":35,
                           "textColor":"#000000",
                           "alpha":1.0
                      }
                   },
                   {
                      "size":3,
                 "layoutType": 1,
                "name": "Time_Mix_Calendar_Mix_Battery_IOS_Large",
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                 "battery": {
                     "backgroundColor": "#D8D8D8",
                  "textColor":"#FFFFFF"
                  },
                      "time":{
                           "font":"AvenirNext-Heavy",
                           "textSize":120,
                           "textColor":"#FFBCBC",
                           "alpha":1.0,
                      "topTextAlignment": 1,
                      "bottomTextAlignment": 3
                      },
                      "day" :{
                           "font":"PingFangSC-Semibold",
                           "textSize":44,
                           "textColor":"#000000",
                           "alpha":1.0
                      }
                   }
            ]
         },
        android: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":16,
            "sizes":[
                   {
                      "size":1,
                 "layoutType": 1,
                 "name": "Time_Mix_Calendar_Mix_Battery_Android_Small",
                 "source": "",
                 "crop_props": defaultCropProps,
                 radius: 28,
                     "battery": {
                   "backgroundColor": "#D8D8D8",
                   "textColor":"#FFFFFF"
                      },
                      "time":{
                           "font":"AvenirNext-Heavy",
                           "textSize":60,
                           "textColor":"#FFBCBC",
                           "alpha":1.0,
                      "topTextAlignment": 3,
                      "bottomTextAlignment": 2
                      },
                      "day" :{
                           "font":"PingFangSC-Semibold",
                           "textSize":19,
                           "textColor":"#000000",
                           "alpha":1.0
                      }
                   },
                   {
                      "size":2,
                 "layoutType": 1,
                "name": "Time_Mix_Calendar_Mix_Battery_Android_Medium",
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                 "battery": {
                     "backgroundColor": "#D8D8D8",
                     "textColor":"#FFFFFF"
                  },
                      "time":{
                           "font":"AvenirNext-Heavy",
                           "textSize":75,
                           "textColor":"#FFBCBC",
                           "alpha":1.0,
                      "topTextAlignment": 1,
                      "bottomTextAlignment": 3
                      },
                      "day" :{
                           "font":"PingFangSC-Semibold",
                           "textSize":35,
                           "textColor":"#000000",
                           "alpha":1.0
                      }
                   },
                   {
                      "size":3,
                 "layoutType": 1,
                "name": "Time_Mix_Calendar_Mix_Battery_Android_Large",
                "source": "",
                "crop_props": defaultCropProps,
                radius: 28,
                 "battery": {
                     "backgroundColor": "#D8D8D8",
                  "textColor":"#FFFFFF"
                  },
                      "time":{
                           "font":"AvenirNext-Heavy",
                           "textSize":120,
                           "textColor":"#FFBCBC",
                           "alpha":1.0,
                      "topTextAlignment": 1,
                      "bottomTextAlignment": 3
                      },
                      "day" :{
                           "font":"PingFangSC-Semibold",
                           "textSize":44,
                           "textColor":"#000000",
                           "alpha":1.0
                      }
                   }
            ]
         }
    },
    ClockMixBattery_LayoutType_0: {
        ios: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":18,
            minuteClock: {
                "source": "",
                "crop_props": defaultCropProps,
            },
            hourClock: {
                "source": "",
                "crop_props": defaultCropProps,
            },
            dotClock: {
                "source": "",
                "crop_props": defaultCropProps,
            },
            dialLargeClock: {
                "source": "",
                "crop_props": defaultCropProps,
            },
            dialSmallClock: {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "sizes":[
               {
                  "size": 1,
                  "layoutType": 0,
                  "name": "Clock_Mix_Battery_IOS_Small",
                  "source": "",
                  "crop_props": defaultCropProps,
                  radius: 28,
                  "clock": {
                     "clockPadding": 0,
                     "dialImage":"",
                     "hourHandImage":"",
                     "minuteHandImage":"",
                     "tintColor": "#000000",
                     "dialColor":"#636362",
                     "alpha": 1.0
                  },
                  "battery": {
                     "containerColor": "#BDBDBD",
                     "alpha": 0.5,
                     "backgroundColor": "#000000",
                  }
              },
               {
                   "size": 2,
                   "layoutType": 0,
                   "name": "Clock_Mix_Battery_IOS_Medium",
                   "source": "",
                   "crop_props": defaultCropProps,
                   radius: 28,
                   "clock": {
                     "clockPadding": 0,
                     "dialImage":"",
                     "hourHandImage":"",
                     "minuteHandImage":"",
                     "tintColor": "#000000",
                     "dialColor":"#636362",
                     "alpha": 1.0
                   },
                   "battery": {
                     "containerColor": "#BDBDBD",
                     "alpha": 0.5,
                     "backgroundColor": "#000000"
                  }
              },
               {
                  "size": 3,
                  "layoutType": 0,
                  "name": "Clock_Mix_Battery_IOS_Large",
                   "source": "",
                   "crop_props": defaultCropProps,
                   radius: 28,
                  "clock": {
                     "clockPadding": 40,
                     "dialImage":"",
                     "hourHandImage":"",
                     "minuteHandImage":"",
                     "tintColor": "#000000",
                     "dialColor":"#636362",
                     "alpha": 1.0
                  },
                  "battery": {
                     "containerColor": "#BDBDBD",
                     "alpha": 0.5,
                     "backgroundColor": "#000000"
                  }
              }
            ]
         },
        android: {
            "version":0,
            "isLockScreen":false,
            "isGif": false,
            "type":18,
            minuteClock: {
                "source": "",
                "crop_props": defaultCropProps,
            },
            hourClock: {
                "source": "",
                "crop_props": defaultCropProps,
            },
            dotClock: {
                "source": "",
                "crop_props": defaultCropProps,
            },
            dialLargeClock: {
                "source": "",
                "crop_props": defaultCropProps,
            },
            dialSmallClock: {
                "source": "",
                "crop_props": defaultCropProps,
            },
            "sizes":[
               {
                  "size": 1,
                  "layoutType": 0,
                  "name": "Clock_Mix_Battery_Android_Small",
                  "source": "",
                  "crop_props": defaultCropProps,
                  radius: 28,
                  "clock": {
                     "clockPadding": 0,
                     "dialImage":"",
                     "hourHandImage":"",
                     "minuteHandImage":"",
                     "tintColor": "#000000",
                     "dialColor":"#636362",
                     "alpha": 1.0
                  },
                  "battery": {
                     "containerColor": "#BDBDBD",
                     "alpha": 0.5,
                     "backgroundColor": "#000000",
                     "textColor": '#ffffff',
                  }
              },
               {
                   "size": 2,
                   "layoutType": 0,
                   "name": "Clock_Mix_Battery_Android_Medium",
                   "source": "",
                   "crop_props": defaultCropProps,
                   radius: 28,
                   "clock": {
                     "clockPadding": 0,
                     "dialImage":"",
                     "hourHandImage":"",
                     "minuteHandImage":"",
                     "tintColor": "#000000",
                     "dialColor":"#636362",
                     "alpha": 1.0
                   },
                   "battery": {
                     "containerColor": "#BDBDBD",
                     "alpha": 0.5,
                     "backgroundColor": "#000000",
                     "textColor": '#ffffff',
                  }
              },
               {
                  "size": 3,
                  "layoutType": 0,
                  "name": "Clock_Mix_Battery_Android_Large",
                   "source": "",
                   "crop_props": defaultCropProps,
                   radius: 28,
                  "clock": {
                     "clockPadding": 40,
                     "dialImage":"",
                     "hourHandImage":"",
                     "minuteHandImage":"",
                     "tintColor": "#000000",
                     "dialColor":"#636362",
                     "alpha": 1.0
                  },
                  "battery": {
                     "containerColor": "#BDBDBD",
                     "alpha": 0.5,
                     "backgroundColor": "#000000",
                     "textColor": '#ffffff',
                  }
              }
            ]
         } 
    },
    Figure_Shelf_LayoutType_0: {
        common:{
          extraLargeWidget: {
              "version": 0,
              "type": 0,
              "layoutType": 0,
              "angles": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              "elwFigureIconSource": Array.from({ length: 12 }, () => ({ source: '' })),
              "elw_figure_shelf_mask": {
                "source": '',
              },
              "elw_extra_bg_icon": {
                "source": '',
              },
              "elw_figure_shelf_icon": {
                "source": '',
              },
          }
        },
    },
    Figure_Shelf_LayoutType_1: {
        common:{
          extraLargeWidget: {
            "version": 0,
            "type": 0,
            "layoutType": 1,
            "angles": [0, 0, 0, 0, 0, 0],
            "elwFigureIconSource": Array.from({ length: 6 }, () => ({ source: '' })),
            "elw_figure_shelf_mask": {
              "source": '',
            },
            "elw_extra_bg_icon": {
              "source": '',
            },
            "elw_figure_shelf_icon": {
              "source": '',
            },
          }
        },
    },
    Figure_Shelf_LayoutType_2: {
        common:{
          extraLargeWidget: {
            "version": 0,
            "type": 0,
            "layoutType": 2,
            "angles": [0, 0, 0, 0, 0, 0],
            "elwFigureIconSource": Array.from({ length: 6 }, () => ({ source: '' })),
            "elw_figure_shelf_mask": {
              "source": '',
            },
            "elw_extra_bg_icon": {
              "source": '',
            },
            "elw_figure_shelf_icon": {
              "source": '',
            },
          }
        },
    },
    Figure_Shelf_LayoutType_3: {
        common:{
          extraLargeWidget: {
            "version": 0,
            "type": 0,
            "layoutType": 3,
            "angles": [0, 0, 0, 0, 0, 0],
            "elwFigureIconSource": Array.from({ length: 6 }, () => ({ source: '' })),
            "elw_figure_shelf_mask": {
              "source": '',
            },
            "elw_extra_bg_icon": {
              "source": '',
            },
            "elw_figure_shelf_icon": {
              "source": '',
            },
          }
        },
    },
    Figure_Shelf_LayoutType_4: {
        common:{
          extraLargeWidget: {
            "version": 0,
            "type": 0,
            "layoutType": 4,
            "angles": [0, 0, 0, 0, 0, 0, 0, 0, 0],
            "elwFigureIconSource": Array.from({ length: 9 }, () => ({ source: '' })),
            "elw_figure_shelf_mask": {
              "source": '',
            },
            "elw_extra_bg_icon": {
              "source": '',
            },
            "elw_figure_shelf_icon": {
              "source": '',
            },
          }
        },
    },
    Figure_Shelf_LayoutType_5: {
        common:{
          extraLargeWidget: {
            "version": 0,
            "type": 0,
            "layoutType": 5,
            "angles": [0, 0, 0, 0, 0],
            "elwFigureIconSource": Array.from({ length: 5 }, () => ({ source: '' })),
            "elw_figure_shelf_mask": {
              "source": '',
            },
            "elw_extra_bg_icon": {
              "source": '',
            },
            "elw_figure_shelf_icon": {
              "source": '',
            },
          }
        },
    },
    Figure_Shelf_LayoutType_6: {
        common:{
          extraLargeWidget: {
            "version": 0,
            "type": 0,
            "layoutType": 6,
            "angles": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 ],
            "elwFigureIconSource": Array.from({ length: 32 }, () => ({ source: '' })),
            "elw_figure_shelf_mask": {
              "source": '',
            },
            "elw_extra_bg_icon": {
              "source": '',
            },
            "elw_figure_shelf_icon": {
              "source": '',
            },
          }
        },
    },
}

// key 需与 editor-xyflow/lock_widget_config.json 的叶子节点 key 保持一致，未登记的 key 点击后不会添加组件
export const LockWidgetDefaultConfig: Record<string, any> = {
    Battery: {
        "version": 0,
        "isLockScreen": true,
        "type": 1001,
        "sizes": [
            {
                "size": 1002,
                "name": "XXX_Battery_Rectangular",
                "focusColor": "#FFFFFF",
                "backgroundColor": "#DEBAFF",
                "image_battery_rectangle": {
                    "source": '',
                },
                "image_charging_icon_rectangle": {
                    "source": '',
                },
                "image_empty_ring_rectangle": {
                    "source": '',
                },
                "title": {
                    "font": "HFMonkey-Regular",
                    "textSize": 10,
                    "textHeight": 12
                },
                "percent": {
                    "font": "HFConfeito",
                    "textSize": 16,
                    "textHeight": 19
                },
                "isCharging": {
                    "font": "HFMonkey-Regular",
                    "textSize": 8,
                    "textHeight": 10
                },
                "mode": {
                    "font": "HFMonkey-Regular",
                    "textSize": 8,
                    "textHeight": 10
                }
            }
        ]
    },
    Calendar: {
        "version": 0,
        "isLockScreen": true,
        "type": 1002,
        "sizes": [
          {
            "size": 1002,
            "name": "XXX_Calendar_Rectangular",
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "image_calendar_rectangle": {
              "source": '',
            },
            "title": {
              "font": "HFBonBon",
              "textSize": 10,
              "textHeight": 12
            },
            "date": {
              "font": "HFBonBon",
              "textSize": 19,
              "textHeight": 23
            },
            "weekday": {
              "font": "HFBonBon",
              "textSize": 10,
              "textHeight": 12
            },
            "calendar": {
              "font": "HFBonBon",
              "textSize": 16,
              "textHeight": 19,
              "textAlignment": 2
            }
          }
        ]
    },
    Rect_WeatherType_1: {
        "version": 0,
        "isLockScreen": true,
        "type": 1004,
        "sizes": [
          {
            "size": 1002,
            "weatherType": 1,
            "name": "XXX_Weather_Rectangular",
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "image_cloud": {
              "source": '',
            },
            "image_rain": {
              "source": '',
            },
            "image_snow": {
              "source": '',
            },
            "image_sun": {
              "source": '',
            },
            "image_thunder": {
              "source": '',
            },
            "image_wind": {
              "source": '',
            },
            "topInfo": {
              "font": "HFTroy-Medium",
              "textSize": 12,
              "textHeight": 14
            },
            "bottomInfo": {
              "font": "HFTroy-Medium",
              "font_heavy": "HFTroy-Medium",
              "textSize": 10,
              "textHeight": 12
            }
          }
        ]
    },
    Rect_WeatherType_2: {
        "version": 0,
        "isLockScreen": true,
        "type": 1004,
        "sizes": [
          {
            "size": 1002,
            "weatherType": 2,
            "name": "XXX_Weather_Rectangular",
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "image_cloud": {
              "source": '',
            },
            "image_rain": {
              "source": '',
            },
            "image_snow": {
              "source": '',
            },
            "image_sun": {
              "source": '',
            },
            "image_thunder": {
              "source": '',
            },
            "image_temp": {
              "source": '',
            },
            "topInfo": {
              "font": "HFAppleTree",
              "textSize": 12,
              "textHeight": 14
            },
            "bottomInfo": {
              "font": "HFAppleTree",
              "textSize": 8,
              "textHeight": 10
            }
          }
        ]
    },
    Rect_WeatherType_3: {
        "version": 0,
        "isLockScreen": true,
        "type": 1004,
        "sizes": [
          {
            "size": 1002,
            "weatherType": 3,
            "name": "XXX_Weather_Rectangular",
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "image_cloud": {
              "source": '',
            },
            "image_rain": {
              "source": '',
            },
            "image_snow": {
              "source": '',
            },
            "image_sun": {
              "source": '',
            },
            "image_thunder": {
              "source": '',
            },
            "image_wind": {
              "source": '',
            },
            "topInfo": {
              "font": "PingFangSC-Regular",
              "textSize": 13,
              "textHeight": 18
            },
            "bottomInfo": {
              "font": "PingFangSC-Regular",
              "textSize": 9,
              "textHeight": 13
            }
          }
        ]
    },
    Rect_WeatherType_4: {
        "version": 0,
        "isLockScreen": true,
        "type": 1004,
        "sizes": [
          {
            "size": 1002,
            "weatherType": 4,
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "image_cloud": {
              "source": '',
            },
            "image_rain": {
              "source": '',
            },
            "image_snow": {
              "source": '',
            },
            "image_sun": {
              "source": '',
            },
            "image_thunder": {
              "source": '',
            },
            "image_wind": {
              "source": '',
            },
            "name": "XXX_Weather_Rectangular",
            "topInfo": {
              "font": "AvenirNext-Medium",
              "textSize": 13,
              "textHeight": 18
            },
            "bottomInfo": {
              "font": "AvenirNext-Medium",
              "textSize": 10,
              "textHeight": 14
            }
          }
        ]
    },
    Rect_WeatherType_5: {
        "version": 0,
        "isLockScreen": true,
        "type": 1004,
        "sizes": [
          {
            "size": 1002,
            "weatherType": 5,
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "containerColor": "#FFFFFF33",
            "name": "XXX_Weather_Rectangular",
            "topInfo": {
              "font": "HFTroy-Medium",
              "textSize": 18,
              "textHeight": 22
            },
            "bottomInfo": {
              "font": "HFTroy-Medium",
              "textSize": 12,
              "textHeight": 14
            }
          }
        ]
    },
    Rect_WeatherType_6: {
        "version": 0,
        "isLockScreen": true,
        "type": 1004,
        "sizes": [
          {
            "size": 1002,
            "weatherType": 6,
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "containerColor": "#FFFFFF33",
            "name": "XXX_Weather_Rectangular",
            "topInfo": {
              "font": "HFTroy-Medium",
              "textSize": 18,
              "textHeight": 22
            },
            "bottomInfo": {
              "font": "HFTroy-Medium",
              "textSize": 12,
              "textHeight": 14
            }
          }
        ]
    },
    Circle_WeatherType_1: {
        "version": 0,
        "isLockScreen": true,
        "type": 1004,
        "sizes": [
          {
            "size": 1001,
            "weatherType": 1,
            "name": "XXX_Weather_Circular",
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "image_cloud": {
              "source": '',
            },
            "image_rain": {
              "source": '',
            },
            "image_snow": {
              "source": '',
            },
            "image_sun": {
              "source": '',
            },
            "image_temp": {
              "source": '',
            },
            "image_thunder": {
              "source": '',
            },
            "image_wind": {
              "source": '',
            },
            "bottomInfo": {
              "font": "HFTroy-Medium",
              "textSize": 14,
              "textHeight": 17
            }
          }
        ]
    },
    Circle_WeatherType_2: {
        "version": 0,
        "isLockScreen": true,
        "type": 1004,
        "sizes": [
          {
            "size": 1001,
            "weatherType": 2,
            "name": "XXX_Weather_Circular",
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "image_cloud": {
              "source": '',
            },
            "image_rain": {
              "source": '',
            },
            "image_snow": {
              "source": '',
            },
            "image_sun": {
              "source": '',
            },
            "image_thunder": {
              "source": '',
            },
            "image_wind": {
              "source": '',
            },
            "bottomInfo": {
                "font": "AvenirNext-DemiBold",
                "textSize": 16,
                "textHeight": 22
            }
          }
        ]
    },
    Circle_WeatherType_3: {
        "version": 0,
        "isLockScreen": true,
        "type": 1004,
        "sizes": [
          {
            "size": 1001,
            "weatherType": 3,
            "name": "XXX_Weather_Circular",
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "bottomInfo": {
              "font": "PingFangSC-Medium",
              "textSize": 12,
              "textHeight": 17
            }
          }
        ]
    },
    Circle_WeatherType_4: {
        "version": 0,
        "isLockScreen": true,
        "type": 1004,
        "sizes": [
          {
            "size": 1001,
            "weatherType": 4,
            "name": "XXX_Weather_Circular",
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "containerColor": "#FFFFFF33",
            "bottomInfo": {
              "font": "PingFangSC-Medium",
              "textSize": 12,
              "textHeight": 17
            }
          }
        ]
    },
    Rect_Dynamic: {
        "version": 0,
        "isLockScreen": true,
        "type": 1005,
        "sizes": [
         {
            image_dynamics_gif: {
                "source": '',
            },
            "size": 1002,
            "backgroundColor": "#DEBAFF",
            "name": "XXX_Dynamic_Rectangular",
            "fileName": "lock_rect_dynamic_background"
          }
        ]
    },
    Circle_Dynamic: {
        "version": 0,
        "isLockScreen": true,
        "type": 1005,
        "sizes": [
          {
            image_dynamics_gif: {
                "source": '',
            },
            "backgroundColor": "#DEBAFF",
            "size": 1001,
            "name": "XXX_Dynamic_Circular",
            "fileName": "lock_circle_dynamic_background"
          }
        ]
    },
    Rect_Static: {
        "version": 0,
        "isLockScreen": true,
        "type": 1006,
        "sizes": [
          {
            image_static_rectangle: {
                "source": '',
            },
            "backgroundColor": "#DEBAFF",
            "size": 1002,
            "name": "XXX_Static_Rectangular"
          }
        ]
    },
    Circle_Static: {
        "version": 0,
        "isLockScreen": true,
        "type": 1006,
        "sizes": [
          {
            image_static_circular: {
                "source": '',
            },
            "backgroundColor": "#DEBAFF",
            "size": 1001,
            "name": "XXX_Static_Circular"
          }
        ]
    },
    Quotation: {
      "version": 0,
      "isLockScreen": true,
      "type": 1008,
      "sizes": [
        {
          "size": 1002,
          "name": "XXX_Quotation_Rectangular",
          "canBeCustomised": 1,
          "numberOfLines": 2,
          "focusColor": "#FFFFFF",
          "backgroundColor": "#DEBAFF",
          "title": {
            "content": "When fortune favors, all under heaven join forces",
            "font": "HFElasticity",
            "textSize": 21,
            "textHeight": 35
          }
        }
      ]
    },
    Custom_InLine: {
        "version": 0,
        "isLockScreen": true,
        "type": 1011,
        "sizes": [
          {
            "size": 1003,
            "name": "XXX_Custom_Inline",
            "layoutType": 0,
            "numberOfLines": 1,
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "title": {
              "content": "(￣ε(#￣)"
            }
          }
        ]
    },
    NO_DIY_CountDown: {
        "version": 0,
        "isLockScreen": true,
        "type": 1007,
        "sizes": [
          {
            "size": 1002,
            "name": "XXX_CountDown_Rectangular",
            "canBeCustomised": 0,
            "festivalName": "Flag Day",
            "image_count_down_rectangular": {
                source: '',
            },
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "title": {
              "content": "Flag Day",
              "font": "HFAppleTree-Regular",
              "textSize": 15,
              "textHeight": 13
            },
            "days": {
              "font": "HFAppleTree-Regular",
              "textSize": 15,
              "textHeight": 13
            },
            "remainDays": {
              "font": "HFAppleTree-Regular",
              "textSize": 26,
              "textHeight": 22
            }
          }
        ]
    },
    DIY_CountDown_LayoutType_0: {
      "version": 0,
      "isLockScreen": true,
      "type": 1007,
      "sizes": [
        {
          "size": 1002,
          "name": "XXX_CountDown_Rectangular",
          "canBeCustomised": 1,
          "layoutType": 0,
          image_count_down_rectangular_customised: {
            source: '',
          },
          "focusColor": "#FFFFFF",
          "backgroundColor": "#DEBAFF",
          "title": {
            "content": "MomsBirthday Partyis",
            "font": "HFAppleTree-Regular",
            "textSize": 15,
            "textHeight": 13
          },
          "remainDays": {
            "font": "HFAppleTree-Regular",
            "textSize": 26,
            "textHeight": 22
          }
        }
      ]
    },
    DIY_CountDown_LayoutType_1: {
        "version": 0,
        "isLockScreen": true,
        "type": 1007,
        "sizes": [
          {
            "size": 1002,
            "name": "XXX_CountDown_Rectangular",
            "canBeCustomised": 1,
            "layoutType": 1,
            image_count_down_rectangular_customised: {
                source: '',
            },
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "title": {
              "content": "Go home time",
              "font": "HFAppleTree-Regular",
              "textSize": 15,
              "textHeight": 13
            },
            "remainDays": {
              "font": "HFAppleTree-Regular",
              "textSize": 26,
              "textHeight": 22
            }
          }
        ]
    },
    Health_Rect_LayoutType_0: {
        "version": 0,
        "isLockScreen": true,
        "type": 1009,
        "sizes": [
          {
            "size": 1002,
            "name": "XXX_Health_Rectangular",
            "image_health": {
                source: '',
            },
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "layoutType": 0
          }
        ]
    },
    Health_Rect_LayoutType_1: {
        "version": 0,
        "isLockScreen": true,
        "type": 1009,
        "sizes": [
          {
            "image_health": {
                source: '',
            },
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "size": 1002,
            "name": "XXX_Health_Rectangular",
            "layoutType": 1
          }
        ]
    },
    Health_Circle_LayoutType_0: {
        "version": 0,
        "isLockScreen": true,
        "type": 1009,
        "sizes": [
          {
            "size": 1001,
            "image_health": {
                source: '',
            },
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "name": "XXX_Health_Circular",
            "layoutType": 0
          }
        ]
    },
    Health_Circle_LayoutType_1: {
        "version": 0,
        "isLockScreen": true,
        "type": 1009,
        "sizes": [
          {
            "size": 1001,
            "image_health": {
                source: '',
            },
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "name": "XXX_Health_Circular",
            "layoutType": 1
          }
        ]
    },
    Health_Circle_LayoutType_2: {
        "version": 0,
        "isLockScreen": true,
        "type": 1009,
        "sizes": [
          {
            "size": 1001,
            "image_health": {
                source: '',
            },
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "name": "XXX_Health_Circular",
            "layoutType": 2
          }
        ]
    },
    Health_InLine: {
        "version": 0,
        "isLockScreen": true,
        "type": 1009,
        "sizes": [
          {
            "size": 1003,
            "image_health": {
                source: '',
            },
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "name": "XXX_Health_Inline",
            "layoutType": 0
          }
        ]
    },
    Rect_Launcher: {
        "version": 0,
        "isLockScreen": true,
        "type": 1010,
        "sizes": [
          {
            "size": 1002,
            "name": "XXX_Launcher_Rectangular",
            "image_launcher_rectangle": {
                source: "",
            },
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "title": {
              "font": "HelveticaNeue",
              "textSize": 24
            },
            "appLinks": [27]
          }
        ]
    },
    Circle_Launcher: {
        "version": 0,
        "isLockScreen": true,
        "type": 1010,
        "sizes": [
          {
            "size": 1001,
            "image_launcher_circular": {
                source: "",
            },
            "focusColor": "#FFFFFF",
            "backgroundColor": "#DEBAFF",
            "name": "XXX_Launcher_Circular",
            "appLinks": [27]
          }
        ]
    }
}

export const IconPackDefaultConfig = {
    apps: withDefaultIconRadius({
        zoom: {
            name: 'zoom',
            "crop_props": defaultCropProps,
            source: ''
        },
        amazon: { name: 'Amazon', crop_props: defaultCropProps, source: '' },
        app_store: { name: 'App Store', crop_props: defaultCropProps, source: '' },
        apple_store: { name: 'Apple Store', crop_props: defaultCropProps, source: '' },
        apple_tv: { name: 'Apple TV', crop_props: defaultCropProps, source: '' },
        books: { name: 'Books', crop_props: defaultCropProps, source: '' },
        calculator: { name: 'Calculator', crop_props: defaultCropProps, source: '' },
        calendar: { name: 'Calendar', crop_props: defaultCropProps, source: '' },
        camera: { name: 'Camera', crop_props: defaultCropProps, source: '' },
        chrome: { name: 'Chrome', crop_props: defaultCropProps, source: '' },
        clips: { name: 'Clips', crop_props: defaultCropProps, source: '' },
        clock: { name: 'Clock', crop_props: defaultCropProps, source: '' },
        contacts: { name: 'Contacts', crop_props: defaultCropProps, source: '' },
        facebook: { name: 'Facebook', crop_props: defaultCropProps, source: '' },
        facetime: { name: 'Facetime', crop_props: defaultCropProps, source: '' },
        files: { name: 'Files', crop_props: defaultCropProps, source: '' },
        find_my_iphone: { name: 'Find My iPhone', crop_props: defaultCropProps, source: '' },
        gmail: { name: 'Gmail', crop_props: defaultCropProps, source: '' },
        google_maps: { name: 'Google Maps', crop_props: defaultCropProps, source: '' },
        google_photos: { name: 'Google Photos', crop_props: defaultCropProps, source: '' },
        google: { name: 'Google', crop_props: defaultCropProps, source: '' },
        health: { name: 'Health', crop_props: defaultCropProps, source: '' },
        imovie: { name: 'iMovie', crop_props: defaultCropProps, source: '' },
        instagram: { name: 'Instagram', crop_props: defaultCropProps, source: '' },
        itunes: { name: 'iTunes', crop_props: defaultCropProps, source: '' },
        line: { name: 'Line', crop_props: defaultCropProps, source: '' },
        mail: { name: 'Mail', crop_props: defaultCropProps, source: '' },
        maps: { name: 'Maps', crop_props: defaultCropProps, source: '' },
        messages: { name: 'Messages', crop_props: defaultCropProps, source: '' },
        messenger: { name: 'Messenger', crop_props: defaultCropProps, source: '' },
        music: { name: 'Music', crop_props: defaultCropProps, source: '' },
        netflix: { name: 'Netflix', crop_props: defaultCropProps, source: '' },
        notes: { name: 'Notes', crop_props: defaultCropProps, source: '' },
        phone: { name: 'Phone', crop_props: defaultCropProps, source: '' },
        photos: { name: 'Photos', crop_props: defaultCropProps, source: '' },
        pinterest: { name: 'Pinterest', crop_props: defaultCropProps, source: '' },
        podcasts: { name: 'Podcasts', crop_props: defaultCropProps, source: '' },
        reddit: { name: 'Reddit', crop_props: defaultCropProps, source: '' },
        reminders: { name: 'Reminders', crop_props: defaultCropProps, source: '' },
        safari: { name: 'Safari', crop_props: defaultCropProps, source: '' },
        settings: { name: 'Settings', crop_props: defaultCropProps, source: '' },
        snapchat: { name: 'Snapchat', crop_props: defaultCropProps, source: '' },
        spotify: { name: 'Spotify', crop_props: defaultCropProps, source: '' },
        telegram: { name: 'Telegram', crop_props: defaultCropProps, source: '' },
        tiktok: { name: 'Tiktok', crop_props: defaultCropProps, source: '' },
        tumblr: { name: 'Tumblr', crop_props: defaultCropProps, source: '' },
        twitch: { name: 'Twitch', crop_props: defaultCropProps, source: '' },
        twitter: { name: 'Twitter', crop_props: defaultCropProps, source: '' },
        wallet: { name: 'Wallet', crop_props: defaultCropProps, source: '' },
        watch: { name: 'Watch', crop_props: defaultCropProps, source: '' },
        weather: { name: 'Weather', crop_props: defaultCropProps, source: '' },
        whatsapp: { name: 'WhatsApp', crop_props: defaultCropProps, source: '' },
        youtube: { name: 'Youtube', crop_props: defaultCropProps, source: '' },
    }),
    preview_long: {
        width: 887,
        height: 1920,
        exportWidth: 887,
        exportHeight: 1920,
        // selectElements: {
        //     apps: [],
        // },
        // showElements: [],
        source: '',
    },
    preview_short: {
        width: 887,
        height: 1578,
        exportWidth: 887,
        exportHeight: 1578,
        // selectElements: {
        //     apps: [],
        // },
        // showElements: [],
        source: '',
    },
    list_view: {
        width: 738,
        height: 564,
        exportWidth: 738,
        exportHeight: 564,
        // selectElements: {
        //     apps: [],
        // },
        // showElements: [],
        source: '',
    },
}

export const StickerDefaultConfig = {
    'Sticker': {
        name: 'sticker',
        sticker_gif: false,
        sticker: {
            source: '',
            width: 450,
            height: 450,
        },
    },
    'Sticker Gif': {
        name: 'sticker_gif',
        sticker_gif: true,
        list_view: {
            source: '',
            width: 192,
            height: 192,
        },
        /** mov 走 movsource，右侧属性面板才会渲染成文件上传（source 是图片上传） */
        sticker: {
            movsource: '',
            width: 450,
            height: 450,
        },
    }
}

export const ChargingAnimationDefaultConfig = {
    name: 'Charging_Animation',
    preview: {
        pagsource: '',
    },
    charging_wallpaper: {
        mp4source: '',
    },
    "origin": {
        "x": 0.5,
        "y": 0.8
    },
    "style": {
        "font": "HFBone",
        "fontColor": "#BCFFDC",
        "fontSize": 65,
        "showTime": true,
        "gifCycle": true
    },
    "calendar": {
      "fontSize": 15
    }
}

/**
 * Control Center 整包配置。
 *
 * assets 的 key 是不带后缀的素材名，导出时用 `${key}.${ext}` 还原成包内文件名，
 * 与 editor-xyflow/widget/rule_ymal/resource-validation/control_center.yaml 的
 * required_files 一一对应（73 个素材，去掉后缀后无重名）。
 *
 * 图片用 source、pag 用 pagsource；width / height 是 yaml 要求的导出尺寸，
 * pag 在 yaml 里只校验格式不校验尺寸，所以没有这两个字段。
 * 剩下那个 control_spec.json 对应下面的 spec。yaml 改了要回来同步。
 */
export const ControlCenterDefaultConfig = {
    name: 'Control_Center',
    assets: {
        // 整包封面
        'preview': { source: '', ext: 'jpg', width: 1080, height: 2338 },

        // 主面板 · 背景与入口卡片
        'home_bg': { source: '', ext: 'jpg', width: 1080, height: 2338 },
        'home_control_bg': { source: '', ext: 'png', width: 432, height: 432 },
        'home_music_bg': { source: '', ext: 'png', width: 432, height: 432 },

        // 主面板 · 快捷开关
        'home_second_ic_focus': { source: '', ext: 'png', width: 432, height: 195 },
        'home_second_ic_focus_close': { pagsource: '', ext: 'pag' },
        'home_second_ic_focus_open': { pagsource: '', ext: 'pag' },
        'home_second_ic_focus_select': { source: '', ext: 'png', width: 432, height: 195 },
        'home_second_ic_locking': { source: '', ext: 'png', width: 195, height: 195 },
        'home_second_ic_locking_close': { pagsource: '', ext: 'pag' },
        'home_second_ic_locking_open': { pagsource: '', ext: 'pag' },
        'home_second_ic_locking_select': { source: '', ext: 'png', width: 195, height: 195 },
        'home_second_ic_ring': { source: '', ext: 'png', width: 195, height: 195 },
        'home_second_ic_ring_close': { pagsource: '', ext: 'pag' },
        'home_second_ic_ring_open': { pagsource: '', ext: 'pag' },
        'home_second_ic_ring_select': { source: '', ext: 'png', width: 195, height: 195 },

        // 主面板 · 底部按钮
        'home_bottom_diy_bg': { source: '', ext: 'png', width: 195, height: 195 },
        'home_bottom_ic_battery': { source: '', ext: 'png', width: 195, height: 195 },
        'home_bottom_ic_calculator': { source: '', ext: 'png', width: 195, height: 195 },
        'home_bottom_ic_camera': { source: '', ext: 'png', width: 195, height: 195 },
        'home_bottom_ic_flashlight': { source: '', ext: 'png', width: 195, height: 195 },
        'home_bottom_ic_flashlight_close': { pagsource: '', ext: 'pag' },
        'home_bottom_ic_flashlight_open': { pagsource: '', ext: 'pag' },
        'home_bottom_ic_flashlight_select': { source: '', ext: 'png', width: 195, height: 195 },
        'home_bottom_ic_record': { source: '', ext: 'png', width: 195, height: 195 },
        'home_bottom_ic_record_close': { pagsource: '', ext: 'pag' },
        'home_bottom_ic_record_open': { pagsource: '', ext: 'pag' },
        'home_bottom_ic_record_select': { source: '', ext: 'png', width: 195, height: 195 },
        'home_bottom_ic_recording': { source: '', ext: 'png', width: 195, height: 195 },
        'home_bottom_ic_screenshot': { source: '', ext: 'png', width: 195, height: 195 },
        'home_bottom_ic_setup': { source: '', ext: 'png', width: 195, height: 195 },
        'home_bottom_ic_timing': { source: '', ext: 'png', width: 195, height: 195 },

        // 主面板 · 音量条与图标
        'common_home_sound_bg': { source: '', ext: 'png', width: 195, height: 432 },
        'common_home_sound_big': { source: '', ext: 'png', width: 105, height: 105 },
        'common_home_sound_mute': { source: '', ext: 'png', width: 105, height: 105 },
        'common_home_sound_slide': { source: '', ext: 'png', width: 195, height: 432 },
        'home_light_icon': { source: '', ext: 'png', width: 105, height: 105 },

        // 控制开关面板
        'common_control_ic_airplane': { source: '', ext: 'png', width: 153, height: 153 },
        'common_control_ic_airplane_select': { source: '', ext: 'png', width: 153, height: 153 },
        'common_control_ic_bluetooth': { source: '', ext: 'png', width: 153, height: 153 },
        'common_control_ic_bluetooth_select': { source: '', ext: 'png', width: 153, height: 153 },
        'common_control_ic_data': { source: '', ext: 'png', width: 153, height: 153 },
        'common_control_ic_data_select': { source: '', ext: 'png', width: 153, height: 153 },
        'common_control_wifi': { source: '', ext: 'png', width: 153, height: 153 },
        'common_control_wifi_select': { source: '', ext: 'png', width: 153, height: 153 },
        'control_bg': { source: '', ext: 'png', width: 906, height: 1197 },
        'control_ic_hotspot': { source: '', ext: 'png', width: 153, height: 153 },
        'control_ic_hotspot_select': { source: '', ext: 'png', width: 153, height: 153 },
        'control_ic_sync': { source: '', ext: 'png', width: 153, height: 153 },
        'control_ic_sync_select': { source: '', ext: 'png', width: 153, height: 153 },
        'control_preview': { source: '', ext: 'jpg', width: 1080, height: 2338 },

        // 亮度面板
        'common_light_bg': { source: '', ext: 'png', width: 381, height: 984 },
        'common_light_slide': { source: '', ext: 'png', width: 381, height: 984 },
        'light_empty_preview': { source: '', ext: 'jpg', width: 1080, height: 2338 },
        'light_full_preview': { source: '', ext: 'jpg', width: 1080, height: 2338 },
        'light_ic_auto_bright': { source: '', ext: 'png', width: 153, height: 153 },
        'light_ic_auto_bright_select': { source: '', ext: 'png', width: 153, height: 153 },
        'light_ic_light': { source: '', ext: 'png', width: 150, height: 150 },
        'light_ic_night_shift': { source: '', ext: 'png', width: 153, height: 153 },
        'light_ic_night_shift_select': { source: '', ext: 'png', width: 153, height: 153 },

        // 音乐面板
        'common_music_ic_next': { source: '', ext: 'png', width: 90, height: 90 },
        'common_music_ic_pause': { source: '', ext: 'png', width: 90, height: 90 },
        'common_music_ic_play': { source: '', ext: 'png', width: 90, height: 90 },
        'common_music_ic_previous': { source: '', ext: 'png', width: 90, height: 90 },
        'music_bg': { source: '', ext: 'png', width: 894, height: 1512 },
        'music_bg_music_progress': { source: '', ext: 'png', width: 774, height: 24 },
        'music_bg_sound_progress': { source: '', ext: 'png', width: 612, height: 24 },
        'music_ic_music_progress': { source: '', ext: 'png', width: 36, height: 36 },
        'music_ic_sound_progress': { source: '', ext: 'png', width: 66, height: 66 },
        'music_im_default': { source: '', ext: 'png', width: 774, height: 762 },
        'music_im_music_progress': { source: '', ext: 'png', width: 774, height: 24 },
        'music_im_sound_progress': { source: '', ext: 'png', width: 612, height: 24 },
        'music_preview': { source: '', ext: 'jpg', width: 1080, height: 2338 },
    },
    // 对应包内的 control_spec.json；颜色默认白、透明度默认不透明，
    // 三个数值字段没有中性默认可言，取自现有成品包（corner 是圆角、size 是边长，都是 dp）
    spec: {
        pullBarColor: '#FFFFFF',
        pullBarAlpha: 1,
        controlTextColor: '#FFFFFF',
        controlTextAlpha: 1,
        volumeTextColor: '#FFFFFF',
        volumeTextAlpha: 1,
        brightnessTextColor: '#FFFFFF',
        brightnessTextAlpha: 1,
        musicKnownTitleColor: '#FFFFFF',
        musicKnownTitleAlpha: 1,
        musicKnownSingerColor: '#FFFFFF',
        musicKnownSingerAlpha: 1,
        musicUnknownTitleColor: '#FFFFFF',
        musicUnknownTitleAlpha: 1,
        musicUnknownSingerColor: '#FFFFFF',
        musicUnknownSingerAlpha: 1,
        musicTimeColor: '#FFFFFF',
        musicTimeAlpha: 1,
        musicAlbumCorner: 33,
        homeControlDiyCorner: 22,
        homeControlDiySize: 30,
    },
}

/**
 * Status Bar 整包配置。
 *
 * assets 的 key 是不带后缀的素材名，导出时用 `${key}.${ext}` 还原成包内文件名。
 * 图片用 source、pag 用 pagsource、字体用 fontsource。
 * width / height 是成品包里的实测尺寸；pag 和 ttf 没有尺寸。
 * status_bar_spec.json 对应下面的 spec，数值和颜色都取自这份成品包。
 */
export const StatusBarDefaultConfig = {
    name: 'Status_Bar',
    assets: {
        // 预览与壁纸
        'status_bar_preview': { source: '', ext: 'png', width: 614, height: 76 },
        'preview': { source: '', ext: 'jpg', width: 614, height: 1329 },
        'wallpaper': { source: '', ext: 'jpg', width: 614, height: 1329 },

        // 状态栏背景、动画、字体
        'background': { source: '', ext: 'png', width: 1080, height: 132 },
        'animation': { pagsource: '', ext: 'pag' },
        'font': { fontsource: '', ext: 'ttf' },

        // 状态图标
        'airplane': { source: '', ext: 'png', width: 72, height: 72 },
        'cellular': { source: '', ext: 'png', width: 72, height: 72 },
        'wifi': { source: '', ext: 'png', width: 84, height: 84 },
        'mobile_data': { source: '', ext: 'png', width: 72, height: 72 },
        'hotspot': { source: '', ext: 'png', width: 72, height: 72 },
        'silent': { source: '', ext: 'png', width: 72, height: 72 },
        'vibrate': { source: '', ext: 'png', width: 72, height: 72 },
        'battery': { source: '', ext: 'png', width: 96, height: 60 },
        'charging': { source: '', ext: 'png', width: 36, height: 72 },
        'emoji': { source: '', ext: 'png', width: 78, height: 78 },
        'battery_emoji': { source: '', ext: 'png', width: 120, height: 120 },
    },
    spec: {
        height: 44,
        paddingStart: 20,
        paddingEnd: 20,
        batteryTextSize: 12,
        timeTextSize: 12,
        batteryTextColor: '#C1475C',
        timeTextColor: '#C1475C',
    },
}

const withPhotoShufflesHandler = (n: number) => {
    const obj:any = {};
    const ipadobj:any = {};
    for (let i = 1; i <= n; i++) {
        const wallpaper_name = 'wallpaper_' + i;
        const wallpaper_ipad_name = 'wallpaper_ipad_' + i;
        obj[wallpaper_name] = {
            source: '',
            name: wallpaper_name,
            width: 887,
            height: 1920,
        }
        ipadobj[wallpaper_ipad_name] = {
            source: '',
            name: wallpaper_ipad_name,
            width: 2048,
            height: 2732,
        }
    }
    return {
        wallpaperType: 1,
        ...obj,
        ...ipadobj,
        wallpaper_preview: {
            source: '',
            name: 'wallpaper_preview',
            width: 344,
            height: 658,
            ext: 'png',
        },
        wallpaper_preview_ipad: {
            source: '',
            name: 'wallpaper_preview_ipad',
            width: 516,
            height: 987,
            ext: 'png',
        }
    };

}
export const WallpaperDefaultConfig = {
    Wallpaper: {
        wallpaperType: 0,
        wallpaper: {
            source: '',
            name: 'wallpaper',
            width: 887,
            height: 1920,
        },
        wallpaper_ipad: {
            source: '',
            name: 'wallpaper_ipad',
            width: 2048,
            height: 2732,
        }
    },
    "Photo Shuffles": withPhotoShufflesHandler(5),
    "Wallpaper Depth": {
        wallpaperType: 2,
        wallpaper: {
            source: '',
            name: 'wallpaper',
            width: 887,
            height: 1920,
        },
        wallpaper_depth_preview: {
            source: '',
            name: 'wallpaper_depth_preview',
            width: 887,
            height: 1920,
        }
    },
    "Contact Poster": {
        wallpaperType: 6,
        wallpaper: {
            source: '',
            name: 'wallpaper',
            width: 887,
            height: 1920,
        },
        wallpaper_depth_preview: {
            source: '',
            name: 'wallpaper_depth_preview',
            width: 887,
            height: 1920,
        }
    },
    "Dynamicisland Wallpaper": {
        wallpaperType: 7,
        wallpaper: {
            source: '',
            name: 'wallpaper',
            width: 887,
            height: 1920,
        },
    },
    "Chat Wallpaper": {
        wallpaperType: 8,
        wallpaper: {
            source: '',
            name: 'wallpaper',
            width: 887,
            height: 1920,
        },
        wallpaper_ipad: {
            source: '',
            name: 'wallpaper_ipad',
            width: 2048,
            height: 2732,
        }
    },
    "Live Wallpaper IOS": {
        wallpaperType: 3,
        mov: {
            name: 'live_wallpaper_mov',
            movsource: '',
            width: 886,
            height: 1920,
        },
    },
    "Live Wallpaper Android": {
        wallpaperType: 4,
        mp4: {
            name: 'live_wallpaper_mp4',
            mp4source: '',
            width: 886,
            height: 1920,
        }
    },
    "Diy Live Wallpaper": {
        diy_live_wallpaper: {
            lottieSource: '',
            width: 886,
            height: 1920,
        },
        wallpaperType: 5,
        layoutType: 0,
    }
}
export const DEFAULT_THEME_CONFIG = {
  selectElements: {
    apps: [],
    widgets: [],
    wallpaper: [],
  },
  preview_long: {
    width: 887,
    height: 1920,
    exportWidth: 887,
    exportHeight: 1920,
    showElements: [],
    source: '',
  },
  preview_short: {
    width: 887,
    height: 1578,
    exportWidth: 887,
    exportHeight: 1578,
    showElements: [],
    source: '',
  },
  list_view: {
    width: 492,
    height: 1065,
    exportWidth: 492,
    exportHeight: 1065,
    showElements: [],
    source: '',
  },
  preview_long_ipad: {
    width: 2048,
    height: 2732,
    exportWidth: 1024,
    exportHeight: 1366,
    showElements: [],
    source: '',
  },
  list_view_ipad: {
    width: 1024,
    height: 1366,
    exportWidth: 512,
    exportHeight: 683,
    showElements: [],
    source: '',
  },
};

/**
 * 锁屏包默认配置。尺寸取自 widget/rule_ymal/resource-validation/lockpack.yml：
 * 只有三张手机预览图，没有 iPad 面；包里固定单张壁纸，且不含 icon，
 * 所以 selectElements 里只有 lockwidgets 和 wallpaper。
 */
export const DEFAULT_LOCKPACK_CONFIG = {
  selectElements: {
    lockwidgets: [],
    wallpaper: [],
  },
  preview_long: {
    width: 887,
    height: 1920,
    exportWidth: 887,
    exportHeight: 1920,
    showElements: [],
    source: '',
  },
  preview_short: {
    width: 887,
    height: 1578,
    exportWidth: 887,
    exportHeight: 1578,
    showElements: [],
    source: '',
  },
  list_view: {
    width: 492,
    height: 1065,
    exportWidth: 492,
    exportHeight: 1065,
    showElements: [],
    source: '',
  },
};

export const WatchFaceDefaultConfig = {
  'Static Watch Face': {
    "type": "Photos17",
    "alignment": "top",
    "hasDate": true,
    "radius": 28,
    "source": "",
    "crop_props": defaultCropProps,
    "name": "static_watch",
  },
  "Dynamic Watch Face": {
    "type": "Photos17_dynamic",
    "name": "dynamic_watch",
    "alignment": "top",
    "hasDate": true,
    "radius": 28,
    movsource: '',
    pagsource: '',
  },
  "Photo LoayoutType 2": {
    "name": "Watch_Face_Photos18",
    "type": "Photos18",
    "font": "rounded",
    "radius": 28,
    "size": "smallBottom",
    "textColor": "s_lightPurple:0.32",
    "source": "",
  },
  "Portraits Watch Face": {
    "name": "Watch_Face_Portraits",
    "type": "Portraits",
    "alignment": "top",
    "hasDate": true,
    "font": "style1",
    "radius": 28,
    "backgroundSource": {
      source: '',
    },
    "contentSource": {
      source: '',
    },
    "maskSource": {
      source: '',
    }
  }
}
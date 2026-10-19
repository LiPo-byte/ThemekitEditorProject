import { UploadOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';
import { App, Button, Upload } from 'antd';
import React, { useState } from 'react';
import { packDotLottieFromFolder } from '../util/lottieBundle';

/**
 * 选择 Lottie 导出文件夹（json + images/），在本地打成 .lottie 后交给 onPacked。
 * 打包失败在这里提示；onPacked 抛出的错误由调用方自己处理。
 */
const LottieFolderUpload: React.FC<{
  onPacked: (file: File) => void | Promise<void>;
  loading?: boolean;
  children?: React.ReactNode;
  buttonClassName?: string;
}> = ({ onPacked, loading, children, buttonClassName }) => {
  const { message } = App.useApp();
  const [packing, setPacking] = useState(false);

  const beforeUpload: UploadProps['beforeUpload'] = (file, fileList) => {
    // 选文件夹时每个文件都会回调一次，fileList 是整批，只在第一个文件上处理
    if (file.uid !== fileList[0]?.uid) return Upload.LIST_IGNORE;
    void (async () => {
      setPacking(true);
      try {
        let result: Awaited<ReturnType<typeof packDotLottieFromFolder>>;
        try {
          result = await packDotLottieFromFolder(fileList);
        } catch (error) {
          message.error(
            error instanceof Error ? error.message : 'Lottie 打包失败',
          );
          return;
        }
        if (result.missingImages.length) {
          message.warning(
            `缺少 ${result.missingImages.length} 张图片：${result.missingImages.join('、')}`,
          );
        }
        await onPacked(result.file);
      } finally {
        setPacking(false);
      }
    })();
    return Upload.LIST_IGNORE;
  };

  return (
    <Upload directory showUploadList={false} beforeUpload={beforeUpload}>
      <Button
        variant="filled"
        color="default"
        loading={packing || loading}
        className={buttonClassName}
      >
        <UploadOutlined />
        {children ?? '选择 Lottie 文件夹'}
      </Button>
    </Upload>
  );
};

export default LottieFolderUpload;

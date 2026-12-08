import React, { useEffect, useRef, useState } from 'react';
import { Position, NodeToolbar } from '@xyflow/react';
import {
  useEditorCanEdit,
  useEditorDeleteSelectedNodes,
  useEditorOpenCropEditor,
  useEditorOpenDesktopEditor,
} from '../context';
import { App, Button, Modal, Typography, theme } from 'antd';
import { TableOutlined } from '@ant-design/icons';
import { DragSvg } from '@/icons';
import { useExportBundle } from '../hooks/useExportBundle';
import type { ExportProgressLine } from '../hooks/exportBundleShared';

import './style.less';

/**
 * 选中节点上方的浮动操作栏（Action Popover）。
 */
const ActionPopover: React.FC = (props: any) => {
  const {
    data: { isVisible, actionList, nodeId },
  } = props;
  const { message } = App.useApp();
  const { token } = theme.useToken();
  const canEdit = useEditorCanEdit();
  const openCropEditor = useEditorOpenCropEditor();
  const openDesktopEditor = useEditorOpenDesktopEditor();
  const deleteSelectedNodes = useEditorDeleteSelectedNodes();
  const { exporting, exportBundle } = useExportBundle(nodeId);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [exportLogs, setExportLogs] = useState<ExportProgressLine[]>([]);
  const [runningDots, setRunningDots] = useState('');
  const logContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [exportLogs]);
  useEffect(() => {
    if (!exporting) {
      setRunningDots('');
      return;
    }
    let index = 0;
    const dots = ['', '.', '..', '...'];
    const timer = window.setInterval(() => {
      index = (index + 1) % dots.length;
      setRunningDots(dots[index]);
    }, 400);
    return () => window.clearInterval(timer);
  }, [exporting]);

  const onCrop = () => {
    openCropEditor(nodeId);
  };
  const onDesktopEdit = () => {
    openDesktopEditor(nodeId);
  };
  const onDelete = () => {
    deleteSelectedNodes();
  };
  const onExport = async () => {
    if (exporting) return;
    setExportModalOpen(true);
    setExportLogs([{ level: 'info', text: '准备导出资源...' }]);

    await exportBundle({
      onProgressLine: (line) => {
        setExportLogs((prev) => [...prev, line]);
      },
      onSuccess: (text) => message.success(text),
    });
  };

  return (
    <>
      <NodeToolbar
        nodeId={nodeId}
        isVisible={isVisible}
        position={Position.Top}
        align="end"
        style={{
          display: 'flex',
          gap: 5,
        }}
      >
        {/* 只读预览保留导出（导出只读不写），裁剪/删除/桌面编辑都是改内容的操作 */}
        {/* {canEdit && actionList.includes('cropable') && (
          <Button onClick={onCrop} icon={<CropSvg />} shape="circle" />
        )} */}
        {canEdit && actionList.includes('cropable') && (
          <button type="button" title="Crop" aria-label="Crop" className="action-btn cropable-action-btn" onClick={onCrop}>
            <div className="sign"><svg aria-hidden="true" viewBox="0 0 1024 1024"><path d="M976 704h-80V192c0-35.34-28.66-64-64-64H384v192h320v656c0 26.5 21.5 48 48 48h96c26.5 0 48-21.5 48-48v-80h80c26.5 0 48-21.5 48-48v-96c0-26.52-21.5-48-48-48zM320 48c0-26.52-21.5-48-48-48H176C149.5 0 128 21.48 128 48v80H48C21.5 128 0 149.48 0 176v96c0 26.5 21.5 48 48 48h80v512c0 35.34 28.66 64 64 64h448v-192H320V48z"></path></svg></div>
            <div className="text">Crop</div>
          </button>
        )}
        {/* {actionList.includes('packable') && !exporting && (
          <Button
            onClick={onExport}
            icon={<ExportOutlined />}
            shape="circle"
            loading={exporting}
          />
        )} */}
        {actionList.includes('packable') && !exporting && (
          <button type="button" title="Export" aria-label="Export" className="action-btn packable-action-btn" onClick={onExport}>
            <div className="sign packable-sign"><svg aria-hidden="true" viewBox="0 0 512 512"><path d="M377.9 105.9L500.7 228.7c7.2 7.2 11.3 17.1 11.3 27.3s-4.1 20.1-11.3 27.3L377.9 406.1c-6.4 6.4-15 9.9-24 9.9c-18.7 0-33.9-15.2-33.9-33.9l0-62.1-128 0c-17.7 0-32-14.3-32-32l0-64c0-17.7 14.3-32 32-32l128 0 0-62.1c0-18.7 15.2-33.9 33.9-33.9c9 0 17.6 3.6 24 9.9zM160 96L96 96c-17.7 0-32 14.3-32 32l0 256c0 17.7 14.3 32 32 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-53 0-96-43-96-96L0 128C0 75 43 32 96 32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32z"></path></svg></div>
            <div className="text">Export</div>
          </button>
        )}
        {/* {canEdit && actionList.includes('deleteable') && (
          <Button onClick={onDelete} icon={<DeleteTwoTone />} shape="circle" />
        )} */}
        {canEdit && actionList.includes('deleteable') && (
            <button type="button" title="Delete" aria-label="Delete" className="action-btn deleteable-action-btn" onClick={onDelete}>
              <div className="sign deleteable-sign"><svg aria-hidden="true" viewBox="0 0 448 512" className="svgIcon"><path d="M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z"></path></svg></div>
              <div className="text">Delete</div>
            </button>
        )}
        {canEdit && actionList.includes('desktopeditable') && (
          <Button onClick={onDesktopEdit} icon={<DragSvg />} shape="circle" />
        )}
      </NodeToolbar>
      <Modal
        title="正在导出"
        open={exportModalOpen}
        width={680}
        footer={
          exporting
            ? null
            : [
                <Button key="close" onClick={() => setExportModalOpen(false)}>
                  关闭
                </Button>,
              ]
        }
        closable={false}
        mask={{
          enabled: true,
          blur: true,
          closable: false
        }}
      >
        <div
          ref={logContainerRef}
          style={{
            height: 320,
            overflowY: 'auto',
            background: token.colorFillQuaternary,
            border: `1px solid ${token.colorBorderSecondary}`,
            borderRadius: 6,
            padding: 12,
          }}
        >
          {exportLogs.map((line, index) => (
            <div key={`${line.level}-${line.text}-${index}`} style={{ marginBottom: 6 }}>
              <Typography.Text
                code
                type={
                  line.level === 'error'
                    ? 'danger'
                    : line.level === 'warning'
                      ? 'warning'
                      : line.level === 'success'
                        ? 'success'
                        : 'secondary'
                }
              >
                {`[${line.level.toUpperCase()}] ${line.text}`}
              </Typography.Text>
            </div>
          ))}
          {exporting && (
            <div style={{ marginTop: 8 }}>
              <Typography.Text type="secondary">{`[INFO] 进行中${runningDots}`}</Typography.Text>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
};

export default ActionPopover;

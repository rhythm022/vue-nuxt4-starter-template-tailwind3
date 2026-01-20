import React, { useState } from 'react';

interface ConfirmationDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText: string;
  cancelText: string;
  onConfirm: () => void;
  onCancel: () => void;
  onClose?: () => void;
  showAgreement?: boolean;
  agreementText?: string;
}

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  isOpen,
  title,
  message,
  confirmText,
  cancelText,
  onConfirm,
  onCancel,
  onClose,
  showAgreement = false,
  agreementText = '我已阅读并同意相关协议'
}) => {
  const [isAgreed, setIsAgreed] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      onCancel();
    }
  };

  const handleConfirm = () => {
    if (showAgreement && !isAgreed) {
      alert('请先阅读并同意相关协议');
      return;
    }
    onConfirm();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* 背景遮罩 */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={handleClose}
      ></div>
      
      {/* 对话框内容 */}
      <div className="relative bg-white rounded-xl p-6 max-w-md w-full mx-4 shadow-xl z-10">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <i className="ri-close-line text-xl"></i>
          </button>
        </div>
        
        <div className="mb-6">
          <p className="text-gray-600 whitespace-pre-line">{message}</p>
          
          {showAgreement && (
            <div className="mt-4 flex items-start">
              <input
                type="checkbox"
                id="agreement-checkbox"
                checked={isAgreed}
                onChange={(e) => setIsAgreed(e.target.checked)}
                className="mt-1 mr-2"
              />
              <label htmlFor="agreement-checkbox" className="text-sm text-gray-700">
                {agreementText}
              </label>
            </div>
          )}
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={onCancel}
            className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors cursor-pointer"
          >
            {cancelText}
          </button>
          <button
            onClick={handleConfirm}
            disabled={showAgreement && !isAgreed}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer ${
              showAgreement && !isAgreed
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-emerald-600 text-white hover:bg-emerald-700'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationDialog;

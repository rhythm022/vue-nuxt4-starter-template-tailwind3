import { useState, useEffect } from 'react';
import { AuthorizationTemplate } from './AuthorizationTemplate';
import { AuthorizationTemplateDownload } from './AuthorizationTemplateDownload';
import { 
  CertificationType, 
  CertificationModalProps 
} from './types';

// 认证弹窗
export const CertificationModal: React.FC<CertificationModalProps> = ({ 
  isOpen, 
  onCertificationSubmitted, 
  onClose 
}) => {
  // 只允许通过关闭按钮关闭弹窗，移除ESC键和遮罩层点击关闭功能
  useEffect(() => {
    if (isOpen) {
      // 添加防止背景滚动的类
      document.body.style.overflow = 'hidden';
    }

    return () => {
      // 移除防止背景滚动的类
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // 不再处理遮罩层点击事件，只允许通过关闭按钮关闭弹窗
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // 点击遮罩层不关闭弹窗
    return;
  };

  // 处理企业类型选择 - 选择后关闭弹窗并触发回调
  const handleTypeSelect = (type: CertificationType) => {
    if (onCertificationSubmitted) {
      onCertificationSubmitted(type); // 传递认证类型
    } else if (onClose) {
      onClose(); // 如果没有提供回调，则只关闭弹窗
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 transition-opacity duration-200"
      onClick={handleOverlayClick}
    >
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden transform transition-transform duration-200 scale-100">
        <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
          <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">企业认证</h3>
                <p className="text-sm text-gray-600">请选择企业类型进行认证</p>
                {/* <p className="text-sm text-red-600 mt-2">注意：企业认证需要一次性完成，请提前准备好所有相关材料</p> */}
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-200 ml-4"
                aria-label="关闭弹窗"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
            
            <div className="space-y-6 mb-6">
              <AuthorizationTemplateDownload />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 国内企业认证选项 */}
                <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-teal-400 hover:bg-teal-50 transition-all group flex flex-col h-full">
                  <div className="flex-1 text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-teal-200 transition-colors">
                      <i className="ri-building-line text-2xl text-blue-600 group-hover:text-teal-600"></i>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">国内企业认证</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      适用于在中国大陆注册的企业，需要统一社会信用代码等资料
                    </p>
                    <div className="bg-blue-50 rounded-lg p-4 text-left">
                      <h5 className="text-sm font-medium text-gray-900 mb-2">所需材料：</h5>
                      <ul className="text-xs text-gray-600 space-y-1">
                        <li className="flex items-start">
                          <span className="text-blue-500 mr-2">•</span>
                          营业执照
                        </li>
                        <li className="flex items-start">
                          <span className="text-blue-500 mr-2">•</span>
                          授权委托书（加盖公章）
                        </li>
                    
                      </ul>
                    </div>
                  </div>
                  <div className="mt-auto pt-4">
                    <button
                      onClick={() => handleTypeSelect('domestic')}
                      className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer"
                    >
                      开始认证
                    </button>
                  </div>
                </div>
                
                {/* 国际企业认证选项 */}
                <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-teal-400 hover:bg-teal-50 transition-all group flex flex-col h-full">
                  <div className="flex-1 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-teal-200 transition-colors">
                      <i className="ri-globe-line text-2xl text-green-600 group-hover:text-teal-600"></i>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">国际企业认证</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      适用于海外注册的企业，需要公司注册证书等国际商业文件
                    </p>
<div className="bg-green-50 rounded-lg p-4 text-left">
                      <h5 className="text-sm font-medium text-gray-900 mb-2">所需材料：</h5>
                      <ul className="text-xs text-gray-600 space-y-1">
                        <li className="flex items-start">
                          <span className="text-green-500 mr-2">•</span>
                          公司证明材料（如注册证书等）
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-500 mr-2">•</span>
                          授权委托书（加盖公章）
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-auto pt-4">
                    <button
                      onClick={() => handleTypeSelect('international')}
                      className="w-full bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors cursor-pointer"
                    >
                      开始认证
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

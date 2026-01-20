import React from 'react';
import { useNavigate } from 'react-router-dom';

interface AuthorizationTemplateDownloadProps {
  onOpenTemplate?: () => void;
}

export const AuthorizationTemplateDownload: React.FC<AuthorizationTemplateDownloadProps> = ({ 
  onOpenTemplate 
}) => {
  const navigate = useNavigate();

  const handleOpenTemplate = () => {
    navigate('/authorization-template')
    // window.open('/authorization-template', '_blank');
    if (onOpenTemplate) {
      onOpenTemplate();
    }
  };

  return (
    <div className="bg-teal-50 rounded-lg p-4 border border-teal-200">
      <div className="flex justify-between items-center">
        <div className="flex-1">
          <h4 className="font-semibold text-teal-900 flex items-center">
            <i className="ri-file-text-line mr-2"></i>
            授权委托书模板
          </h4>
          <p className="text-sm text-teal-800 mt-1">下载标准格式的授权委托书模板，填写后上传</p>
        </div>
        <button
          onClick={handleOpenTemplate}
          className="bg-teal-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-teal-700 transition-colors cursor-pointer flex items-center text-sm whitespace-nowrap ml-4"
        >
          <i className="ri-external-link-line mr-2"></i>
          详情
        </button>
      </div>
    </div>
  );
};

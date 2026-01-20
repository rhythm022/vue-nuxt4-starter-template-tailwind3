import React from 'react';
import { CertificationDetails, DomesticCertificationFormData, InternationalCertificationFormData } from './types';

interface CertificationDetailsModalProps {
  isOpen: boolean;
  details: CertificationDetails | null;
  formData: DomesticCertificationFormData | InternationalCertificationFormData | null;
  onClose: () => void;
}

export const CertificationDetailsModal: React.FC<CertificationDetailsModalProps> = ({
  isOpen,
  details,
  formData,
  onClose
}) => {
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen || !details) return null;

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { text: '审核中', color: 'bg-yellow-100 text-yellow-800' },
      approved: { text: '审核通过', color: 'bg-green-100 text-green-800' },
      rejected: { text: '审核未通过', color: 'bg-red-100 text-red-800' },
      'not_submitted': { text: '未认证', color: 'bg-gray-100 text-gray-800' }
    };
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig['not_submitted'];
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
        {config.text}
      </span>
    );
  };

  const renderField = (label: string, value: string | undefined | null, isFile?: boolean) => {
    if (!value) return null;
    
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-4 border-b border-gray-100 last:border-b-0">
        <div className="font-medium text-gray-700 md:col-span-1 flex items-center">
          <span className="text-gray-900 font-semibold">{label}</span>
        </div>
        <div className="md:col-span-3 flex items-center">
          {isFile ? (
            <div className="flex items-center space-x-2">
              <i className="ri-file-text-line text-lg text-blue-600"></i>
              <a 
                href={typeof value === 'string' ? value : URL.createObjectURL(value as any)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 hover:underline break-all transition-colors"
              >
                点击查看文件
              </a>
            </div>
          ) : (
            <span className="text-gray-900 break-words">{value}</span>
          )}
        </div>
      </div>
    );
  };

  const renderDomesticFields = () => {
    if (!formData || details.certificationType !== 'domestic') return null;
    
    const domesticData = formData as DomesticCertificationFormData;
    
    return (
      <div className="space-y-6">
        {/* 企业基本信息卡片 */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
          <div className="flex items-center space-x-3 mb-4 pb-3 border-b border-gray-100">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <i className="ri-building-2-line text-blue-600 text-lg"></i>
            </div>
            <h4 className="text-lg font-semibold text-gray-900">企业基本信息</h4>
          </div>
          <div className="space-y-4">
            {renderField('企业名称', domesticData.companyName)}
            {renderField('统一社会信用代码', domesticData.unifiedSocialCreditCode)}
            {renderField('法定代表人', domesticData.legalRepresentative)}
            {renderField('住所', domesticData.registeredAddress)}
            {renderField('成立日期', domesticData.incorporationDate)}
            {renderField('营业期限', domesticData.businessTerm === 'long_term' ? '长期有效' : '非长期有效')}
            {domesticData.businessTerm === 'fixed_term' && renderField('到期日', domesticData.expirationDate)}
            {renderField('营业执照', domesticData.businessLicense ? '已上传' : '', true)}
          </div>
        </div>
        
        {/* 选填项卡片 */}
        {(domesticData.registeredCapital || domesticData.currency || domesticData.economicType || domesticData.businessType || domesticData.businessScope) && (
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
            <div className="flex items-center space-x-3 mb-4 pb-3 border-b border-gray-100">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <i className="ri-file-info-line text-purple-600 text-lg"></i>
              </div>
              <h4 className="text-lg font-semibold text-gray-900">补充信息</h4>
            </div>
            <div className="space-y-4">
              {renderField('注册资本', domesticData.registeredCapital)}
              {renderField('币种', domesticData.currency)}
              {renderField('经济类型', domesticData.economicType)}
              {renderField('业务类型', domesticData.businessType)}
              {renderField('经营范围', domesticData.businessScope)}
            </div>
          </div>
        )}
        
        {/* 授权委托书卡片 */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
          <div className="flex items-center space-x-3 mb-4 pb-3 border-b border-gray-100">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <i className="ri-file-copy-2-line text-green-600 text-lg"></i>
            </div>
            <h4 className="text-lg font-semibold text-gray-900">授权委托书</h4>
          </div>
          <div className="space-y-4">
            {renderField('授权委托书', domesticData.authorizationLetter ? '已上传' : '', true)}
            {renderField('委托书有效截止日期', domesticData.authorizationEndDate)}
          </div>
        </div>
      </div>
    );
  };

  const renderInternationalFields = () => {
    if (!formData || details.certificationType !== 'international') return null;
    
    const internationalData = formData as InternationalCertificationFormData;
    
    return (
      <div className="space-y-6">
        {/* 企业基本信息卡片 */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
          <div className="flex items-center space-x-3 mb-4 pb-3 border-b border-gray-100">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <i className="ri-building-2-line text-blue-600 text-lg"></i>
            </div>
            <h4 className="text-lg font-semibold text-gray-900">企业基本信息</h4>
          </div>
          <div className="space-y-4">
            {renderField('企业名称', internationalData.companyName)}
            {renderField('住所', internationalData.registeredAddress)}
            {renderField('营业期限', internationalData.businessTerm === 'long_term' ? '长期有效' : '非长期有效')}
            {internationalData.businessTerm === 'fixed_term' && renderField('到期日', internationalData.expirationDate)}
            {internationalData.incorporationDate && renderField('成立日期', internationalData.incorporationDate)}
            {internationalData.businessType && renderField('业务类型', internationalData.businessType)}
            {internationalData.businessScope && renderField('经营范围', internationalData.businessScope)}
            {renderField('公司证明材料', internationalData.companyCertificate ? '已上传' : '', true)}
          </div>
        </div>
        
        {/* 授权委托书卡片 */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
          <div className="flex items-center space-x-3 mb-4 pb-3 border-b border-gray-100">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <i className="ri-file-copy-2-line text-green-600 text-lg"></i>
            </div>
            <h4 className="text-lg font-semibold text-gray-900">授权委托书</h4>
          </div>
          <div className="space-y-4">
            {renderField('授权委托书', internationalData.authorizationLetter ? '已上传' : '', true)}
            {renderField('委托书有效截止日期', internationalData.authorizationEndDate)}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] transform transition-all duration-300 scale-100 shadow-2xl flex flex-col">
        <div className="rounded-2xl overflow-hidden flex-1 flex flex-col">
          <div className="overflow-y-auto max-h-[calc(90vh-2rem)] scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent hover:scrollbar-thumb-gray-400 flex-1">
            {/* 头部区域 */}
            <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white pb-8 px-8 pt-6 rounded-t-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                    <i className="ri-verified-badge-line text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">企业认证详情</h3>
                    <p className="text-teal-100 text-sm">查看详细的认证信息</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="text-white/80 hover:text-white hover:bg-white/20 p-2 rounded-full transition-all duration-200 cursor-pointer backdrop-blur-sm"
                  aria-label="关闭弹窗"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
              
              {/* 认证摘要信息 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                  <div className="text-sm text-teal-200">认证类型</div>
                  <div className="font-semibold text-white capitalize">
                    {details.certificationType === 'domestic' ? '国内企业' : '国际企业'}
                  </div>
                </div>
                <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                  <div className="text-sm text-teal-200">提交日期</div>
                  <div className="font-semibold text-white">{details.submissionDate}</div>
                </div>
                <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                  <div className="text-sm text-teal-200">认证状态</div>
                  <div className="font-semibold text-white">{getStatusBadge(details.status)}</div>
                </div>
              </div>
            </div>
            
            {/* 主要内容区域 */}
            <div className="p-8 space-y-6 bg-gray-50 min-h-[200px] flex-1">
              {/* 企业认证详情 */}
              {details.certificationType === 'domestic' && renderDomesticFields()}
              {details.certificationType === 'international' && renderInternationalFields()}
              
              {/* 通用认证信息卡片 */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center space-x-2 mb-4 pb-3 border-b border-gray-200">
                  <i className="ri-shield-check-line text-xl text-gray-600"></i>
                  <h4 className="text-lg font-semibold text-gray-900">认证状态信息</h4>
                </div>
                <div className="space-y-4">
                  {renderField('认证类型', details.certificationType === 'domestic' ? '国内企业' : '国际企业')}
                  {renderField('提交日期', details.submissionDate)}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-4 border-b border-gray-100 last:border-b-0">
                    <div className="font-medium text-gray-700 md:col-span-1 flex items-center">
                      <span className="text-gray-900 font-semibold">认证状态</span>
                    </div>
                    <div className="md:col-span-3 flex items-center">
                      {getStatusBadge(details.status)}
                    </div>
                  </div>
                  {details.rejectReason && renderField('拒绝原因', details.rejectReason)}
                  {details.approvalDate && renderField('审批日期', details.approvalDate)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

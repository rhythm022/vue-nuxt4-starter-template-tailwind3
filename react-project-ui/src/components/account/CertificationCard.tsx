import React from 'react';
import { CertificationCardProps, CertificationStatus, CertificationDetails } from './types';
import { CertificationDetailsModal } from './CertificationDetailsModal';

const CertificationCard: React.FC<CertificationCardProps> = ({
  certificationStatus,
  certificationDetails,
  onShowCertificationForm,
  onViewDetails
}) => {
  const [isDetailsModalOpen, setIsDetailsModalOpen] = React.useState(false);
  const [submittedFormData, setSubmittedFormData] = React.useState<any>(null);

  // 获取状态显示文本和样式
  const getStatusInfo = (status: CertificationStatus) => {
    switch (status) {
      case 'pending':
        return {
          text: '审核中',
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200'
        };
      case 'approved':
        return {
          text: '审核通过',
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200'
        };
      case 'rejected':
        return {
          text: '审核未通过',
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200'
        };
      default:
        return {
          text: '未认证',
          color: 'text-gray-600',
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-200'
        };
    }
  };

  // 获取模拟的已提交表单数据
  const getSubmittedFormData = (details: CertificationDetails) => {
    // 对于原型，返回模拟数据
    const mockDomesticData = {
      companyName: details.companyName,
      unifiedSocialCreditCode: details.unifiedSocialCreditCode || '91310115MA1K5QJN1X',
      legalRepresentative: '张三',
      registeredAddress: '北京市朝阳区某某街道123号',
      incorporationDate: '2020-01-01',
      businessTerm: 'long_term' as const,
      expirationDate: '',
      businessLicense: null, // 文件对象通常不会持久化，这里简化处理
      registeredCapital: '1000000',
      currency: 'CNY',
      economicType: '私营经济',
      businessType: details.businessType,
      businessScope: '货物运输代理服务、国际货运代理、仓储服务',
      authorizationLetter: null,
      authorizationEndDate: '2025-12-31'
    };

    const mockInternationalData = {
      companyName: details.companyName,
      registeredAddress: 'International Business District, Shanghai, China',
      businessTerm: 'long_term' as const,
      expirationDate: '',
      incorporationDate: '2020-01-01',
      businessType: details.businessType,
      businessScope: 'International shipping services, freight forwarding, logistics solutions',
      companyCertificate: null,
      authorizationLetter: null,
      authorizationEndDate: '2025-12-31'
    };

    return details.certificationType === 'domestic' ? mockDomesticData : mockInternationalData;
  };

  const handleViewCertificationDetails = (details: CertificationDetails | undefined) => {
    // 即使 details 为空也要尝试打开模态框，让模态框组件处理空值情况
    if (details) {
      const formData = getSubmittedFormData(details);
      setSubmittedFormData(formData);
    } else {
      setSubmittedFormData(null);
    }
    setIsDetailsModalOpen(true);
  };

  // 获取按钮配置
  const getButtonConfig = (status: CertificationStatus) => {
    switch (status) {
      case 'not_submitted':
        return {
          text: '企业认证',
          onClick: () => onShowCertificationForm(),
          className: 'bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors cursor-pointer flex items-center whitespace-nowrap'
        };
      case 'rejected':
        return {
          text: '重新认证',
          onClick: () => onShowCertificationForm(),
          className: 'bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors cursor-pointer flex items-center whitespace-nowrap'
        };
      case 'pending':
      case 'approved':
        return {
          text: '查看详情',
          onClick: () => handleViewCertificationDetails(certificationDetails),
          className: 'bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors cursor-pointer flex items-center whitespace-nowrap'
        };
      default:
        return {
          text: '企业认证',
          onClick: () => onShowCertificationForm(),
          className: 'bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors cursor-pointer flex items-center whitespace-nowrap'
        };
    }
  };

  const buttonConfig = getButtonConfig(certificationStatus);
  const statusInfo = getStatusInfo(certificationStatus);

  return (
    <>
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-8">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2 flex items-center gap-2">
              企业认证
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusInfo.bgColor} ${statusInfo.borderColor} border ${statusInfo.color}`}>
                {statusInfo.text}
              </div>
            </h3>
            <p className="text-gray-600">完善企业信息，享受更多会员权益</p>
          </div>
          <button
            onClick={buttonConfig.onClick}
            className={buttonConfig.className}
          >
            {certificationStatus === 'not_submitted' || certificationStatus === 'rejected' ? (
              <i className="ri-building-line mr-2"></i>
            ) : (
              <i className="ri-eye-line mr-2"></i>
            )}
            {buttonConfig.text}
          </button>
        </div>
      </div>

      <CertificationDetailsModal
        isOpen={isDetailsModalOpen}
        details={certificationDetails}
        formData={submittedFormData}
        onClose={() => setIsDetailsModalOpen(false)}
      />
    </>
  );
};

export default CertificationCard;

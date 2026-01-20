// 认证类型枚举
export type CertificationType = 'domestic' | 'international' | null;

// 认证状态枚举
export type CertificationStatus = 'pending' | 'approved' | 'rejected' | 'not_submitted';

// 认证详情接口
export interface CertificationDetails {
  id: string;
  companyName: string;
  businessType: string;
  unifiedSocialCreditCode?: string;
  registrationNumber?: string;
  submissionDate: string;
  status: CertificationStatus;
  rejectReason?: string;
  approvalDate?: string;
  businessLicenseUrl?: string;
  authorizationLetterUrl?: string;
  certificationType: CertificationType;
}

// 国内企业认证表单数据接口
export interface DomesticCertificationFormData {
  // 必填项
  companyName: string;
  unifiedSocialCreditCode: string;
  legalRepresentative: string;
  registeredAddress: string;
  incorporationDate: string;
  businessTerm: 'long_term' | 'fixed_term';
  expirationDate: string;
  businessLicense: File | null;
  // 选填项
  registeredCapital: string;
  currency: string;
  economicType: string;
  businessType: string;
  businessScope: string;
  // 第二步 - 授权委托书
  authorizationLetter: File | null;
  authorizationEndDate: string;
}

// 国际企业认证表单数据接口
export interface InternationalCertificationFormData {
  // 第一步 - 企业基本信息
  companyName: string;           // 企业名称（必填）
  registeredAddress: string;     // 住所（必填）
  businessTerm: 'long_term' | 'fixed_term'; // 营业期限（必填）
  expirationDate: string;        // 到期日（当businessTerm为fixed_term时必填）
  incorporationDate: string;     // 成立日期（选填）
  businessType: string;          // 业务类型（选填）
  businessScope: string;         // 经营范围（选填）
  companyCertificate: File | null; // 公司证明材料（必传，替代营业执照）
  
  // 第二步 - 授权委托书
  authorizationLetter: File | null; // 授权委托书
  authorizationEndDate: string;     // 授权委托书到期日
}

// 认证表单通用属性接口
export interface CertificationFormProps {
  onCertificationSubmitted?: () => void;
  onCancel?: () => void;
}

// 认证弹窗属性接口
export interface CertificationModalProps {
  isOpen: boolean;
  onCertificationSubmitted?: (type: CertificationType) => void;
  onClose?: () => void;
}

// 认证卡片属性接口
export interface CertificationCardProps {
  certificationStatus: CertificationStatus;
  certificationDetails?: CertificationDetails;
  onShowCertificationForm: () => void;
  onViewDetails: (details: CertificationDetails) => void;
}

import AccountInfoCard, { type PersonalInfo } from '../../../components/account/AccountInfoCard';
import CertificationCard from '../../../components/account/CertificationCard';
import { CertificationStatus, CertificationDetails } from '../../../components/account/types';

interface ProfileSectionProps {
  personalInfo: PersonalInfo;
  onUpdatePersonalInfo: (updatedInfo: Partial<PersonalInfo>) => void;
  onShowPasswordForm: () => void;
  onShowCertificationForm: () => void;
  certificationStatus: CertificationStatus;
  certificationDetails?: CertificationDetails;
  onViewCertificationDetails: (details: CertificationDetails) => void;
}

export default function ProfileSection({ 
  personalInfo, 
  onUpdatePersonalInfo, 
  onShowPasswordForm, 
  onShowCertificationForm,
  certificationStatus,
  certificationDetails,
  onViewCertificationDetails
}: ProfileSectionProps) {
  return (
    <div>
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">账户信息</h2>
        
        <AccountInfoCard
          personalInfo={personalInfo}
          realNameAuthInfo={{
            name: '张三',
            idCard: '110101199001011234',
            address: '北京市朝阳区建国路88号'
          }}
          companyAuthInfo={{
            companyName: '某航运公司',
            businessType: '航运贸易',
            unifiedSocialCreditCode: '91110000123456789X',
            registrationNumber: '110000123456789'
          }}
          isRealNameVerified={true}
          isCompanyVerified={true}
          onUpdatePersonalInfo={onUpdatePersonalInfo}
        />
        
        <div className="mt-8">
          {/* 企业认证入口卡片 */}
          <CertificationCard
            certificationStatus={certificationStatus}
            certificationDetails={certificationDetails}
            onShowCertificationForm={onShowCertificationForm}
            onViewDetails={onViewCertificationDetails}
          />
          
          {/* 修改密码入口卡片 */}
          <div className="mt-6 bg-gradient-to-r from-blue-50 to-teal-50 border border-blue-200 rounded-xl p-8">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">账户安全</h3>
                <p className="text-gray-600">定期更换密码，保护账户安全</p>
              </div>
              <button
                onClick={onShowPasswordForm}
                className="bg-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-700 transition-colors cursor-pointer flex items-center whitespace-nowrap"
              >
                <i className="ri-lock-password-line mr-2"></i>
                修改密码
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

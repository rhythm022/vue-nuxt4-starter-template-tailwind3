import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import AccountInfoCard, { type PersonalInfo } from '../../components/account/AccountInfoCard';
import ChangePasswordForm from '../../components/account/ChangePasswordForm';
import { CertificationModal } from '../../components/account/CertificationModal';
import { DomesticCertificationForm, InternationalCertificationForm } from '../../components/account/CertificationForms';
import ProfileSection from './components/ProfileSection';
import MembershipOrderSection from './components/MembershipOrderSection';
import MemberInfoBanner from './components/MemberInfoBanner';
import { scrollToTop } from '../../components/common/ScrollToTop';
import { CertificationStatus, CertificationDetails } from '../../components/account/types';

export default function MemberCenter() {
  const [activeTab, setActiveTab] = useState('profile');
  const [personalInfo, setPersonalInfo] = useState({
    accountName: '张三',
    userName: 'zhangsan',
    phone: '13800000000',
    email: 'zhangsan@example.com',
    memberLevel: '黄金会员'
  });
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [showCertificationModal, setShowCertificationModal] = useState(false);
  const [certificationType, setCertificationType] = useState<'domestic' | 'international' | null>(null);
  const [certificationStatus, setCertificationStatus] = useState<CertificationStatus>('not_submitted');
  const [certificationDetails, setCertificationDetails] = useState<CertificationDetails | undefined>({
    id: 'cert_default',
    companyName: '某航运公司',
    businessType: '航运贸易',
    unifiedSocialCreditCode: '91110000123456789X',
    submissionDate: new Date().toISOString(),
    status: 'pending',
    certificationType: 'domestic'
  });

  const tabs = [
    { id: 'profile', name: '个人信息', icon: 'ri-user-line' },
    { id: 'membership-orders', name: '会员订单', icon: 'ri-shopping-bag-line' },
  ];


  const membershipOrders = [
    {
      id: 1,
      orderNumber: 'ORD202412120001',
      purchaseTime: '2024-12-12 14:30:25',
      orderType: '新购',
      memberLevel: '黄金会员',
      coupon: 'NEW_USER_20',
      validityPeriod: '2024-12-12 至 2025-12-11',
      amount: '¥2,888.00'
    },
    {
      id: 2,
      orderNumber: 'ORD202406150002',
      purchaseTime: '2024-06-15 09:15:30',
      orderType: '续费',
      memberLevel: '黄金会员',
      coupon: 'RENEW_15',
      validityPeriod: '2024-06-15 至 2024-12-14',
      amount: '¥2,448.00'
    },
    {
      id: 3,
      orderNumber: 'ORD202401010003',
      purchaseTime: '2024-01-01 16:45:12',
      orderType: '升级',
      memberLevel: '钻石会员',
      coupon: 'UPGRADE_30',
      validityPeriod: '2024-01-01 至 2024-06-30',
      amount: '¥4,588.00'
    },
    {
      id: 4,
      orderNumber: 'ORD202308200004',
      purchaseTime: '2023-08-20 11:20:08',
      orderType: '新购',
      memberLevel: '白银会员',
      coupon: 'FIRST_BUY_10',
      validityPeriod: '2023-08-20 至 2024-01-19',
      amount: '¥1,288.00'
    },
    {
      id: 5,
      orderNumber: 'ORD202303100005',
      purchaseTime: '2023-03-10 13:55:45',
      orderType: '续费',
      memberLevel: '白银会员',
      coupon: 'NONE',
      validityPeriod: '2023-03-10 至 2023-08-09',
      amount: '¥1,388.00'
    }
  ].sort((a, b) => new Date(b.purchaseTime).getTime() - new Date(a.purchaseTime).getTime());

  const renderContent = () => {
    switch (activeTab) {
      case 'profile': {
        const handleUpdatePersonalInfo = (updatedInfo: Partial<PersonalInfo>) => {
          setPersonalInfo(prev => ({ ...prev, ...updatedInfo }));
        };

        const handleShowPasswordForm = () => {
          setShowPasswordForm(true);
          scrollToTop(); // 滚动到顶部

        };

        const handleShowCertificationModal = () => {
          setShowCertificationModal(true);
        };

        const handleCertificationTypeSelect = (type: 'domestic' | 'international' | null) => {
          setCertificationType(type);
          setShowCertificationModal(false); // 关闭弹窗
          scrollToTop(); // 滚动到顶部

        };

        const handleCertificationSubmit = () => {
          // 更新认证状态为审核中
          setCertificationStatus('pending');
          setCertificationDetails({
            id: 'cert_' + Date.now(),
            companyName: '某航运公司', // 实际应用中应该是表单提交的数据
            businessType: '航运贸易',
            unifiedSocialCreditCode: '91110000123456789X',
            submissionDate: new Date().toISOString(),
            status: 'pending',
            certificationType: certificationType
          });
          setCertificationType(null); // 重置认证类型
          alert('企业认证提交成功，正在审核中！');
        };

        const handleViewCertificationDetails = (details: CertificationDetails) => {
          // 这个函数现在主要用来处理认证详情查看，但实际的模态框已经在 CertificationCard 内部管理
          console.log('Viewing certification details:', details);
        };

        return (
          <>
            <ProfileSection
              personalInfo={personalInfo}
              onUpdatePersonalInfo={handleUpdatePersonalInfo}
              onShowPasswordForm={handleShowPasswordForm}
              onShowCertificationForm={handleShowCertificationModal}
              certificationStatus={certificationStatus}
              certificationDetails={certificationDetails}
              onViewCertificationDetails={handleViewCertificationDetails}
            />
            {/* 企业认证表单弹窗 */}
            <CertificationModal
              isOpen={showCertificationModal}
              onCertificationSubmitted={(type: 'domestic' | 'international' | null) => handleCertificationTypeSelect(type)}
              onClose={() => setShowCertificationModal(false)}
            />
          </>
        );
      }
      
      case 'membership-orders':
        return (
          <MembershipOrderSection membershipOrders={membershipOrders} />
        );

      default:
        return null;
    }
  };

  // 认证表单相关的处理函数需要在组件的顶层定义，以便在整个组件中都能访问
  const handleCertificationCancel = () => {
    setCertificationType(null); // 重置认证类型
  };

  const navigate = useNavigate();

  const handleRenewClick = () => {
    navigate('/member-renewal');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <MemberInfoBanner 
          memberLevel={personalInfo.memberLevel}
          validityPeriod="2024-01-01 至 2025-01-01"
          onRenewClick={handleRenewClick}
        />

        {showPasswordForm ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <ChangePasswordForm
              onPasswordChanged={() => {
                alert('密码修改成功！');
                setShowPasswordForm(false);
              }}
              onCancel={() => setShowPasswordForm(false)}
            />
          </div>
        ) : certificationType ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {certificationType === 'domestic' ? (
              <DomesticCertificationForm
                onCertificationSubmitted={() => {
                  setCertificationType(null); // 重置认证类型
                  // 这里可以添加认证成功后的处理逻辑
                  alert('企业认证提交成功！');
                }}
                onCancel={handleCertificationCancel}
              />
            ) : (
              <InternationalCertificationForm
                onCertificationSubmitted={() => {
                  setCertificationType(null); // 重置认证类型
                  // 这里可以添加认证成功后的处理逻辑
                  alert('企业认证提交成功！');
                }}
                onCancel={handleCertificationCancel}
              />
            )}
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-wrap gap-4 mb-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-teal-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                  }`}
                >
                  <i className={`${tab.icon} text-lg`}></i>
                  <span>{tab.name}</span>
                </button>
              ))}
            </div>

            {renderContent()}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

import React, { useState } from 'react';
import { maskPhone, maskEmail, maskName, maskIdCard, maskAddress } from '../../utils/privacyUtils';

export interface PersonalInfo {
  accountName: string;
  userName: string;
  phone: string;
  email: string;
  memberLevel?: string;
}

interface RealNameAuthInfo {
  name: string;
  idCard: string;
  address: string;
}

interface CompanyAuthInfo {
  companyName: string;
  businessType: string;
  unifiedSocialCreditCode?: string;
  registrationNumber?: string;
}

interface AccountInfoCardProps {
  personalInfo: PersonalInfo;
  realNameAuthInfo?: RealNameAuthInfo;
  companyAuthInfo?: CompanyAuthInfo;
  isRealNameVerified?: boolean;
  isCompanyVerified?: boolean;
  onUpdatePersonalInfo?: (info: Partial<PersonalInfo>) => void;
}

const AccountInfoCard: React.FC<AccountInfoCardProps> = ({
  personalInfo,
  realNameAuthInfo,
  companyAuthInfo,
  isRealNameVerified = false,
  isCompanyVerified = false,
  onUpdatePersonalInfo
}) => {
  const [showChangeAccountModal, setShowChangeAccountModal] = useState(false);
  const [showChangePhoneModal, setShowChangePhoneModal] = useState(false);
  const [showChangeEmailModal, setShowChangeEmailModal] = useState(false);
  const [password, setPassword] = useState('');
  const [newAccountName, setNewAccountName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [countdown, setCountdown] = useState(0);

  const handleUpdateAccountName = async () => {
    if (!password || !newAccountName) return;
    
    // 这里应该调用API验证密码并更新账户名
    try {
      // 模拟API调用
      console.log('Updating account name:', { password, newAccountName });
      
      // 如果更新成功，关闭模态框并更新状态
      setShowChangeAccountModal(false);
      setPassword('');
      setNewAccountName('');
      
      // 调用父组件的更新函数
      if (onUpdatePersonalInfo) {
        onUpdatePersonalInfo({ accountName: newAccountName });
      }
    } catch (error) {
      alert('更新失败，请检查密码是否正确');
    }
  };

  const handleUpdatePhone = async () => {
    if (!password || !newPhone || !verificationCode) return;
    
    // 这里应该调用API验证密码和验证码并更新手机号
    try {
      // 模拟API调用
      console.log('Updating phone:', { password, newPhone, verificationCode });
      
      // 如果更新成功，关闭模态框并更新状态
      setShowChangePhoneModal(false);
      setPassword('');
      setNewPhone('');
      setVerificationCode('');
      
      // 调用父组件的更新函数
      if (onUpdatePersonalInfo) {
        onUpdatePersonalInfo({ phone: newPhone });
      }
    } catch (error) {
      alert('更新失败，请检查密码或验证码是否正确');
    }
  };

  const handleUpdateEmail = async () => {
    if (!password || !newEmail || !verificationCode) return;
    
    // 这里应该调用API验证密码和验证码并更新邮箱
    try {
      // 模拟API调用
      console.log('Updating email:', { password, newEmail, verificationCode });
      
      // 如果更新成功，关闭模态框并更新状态
      setShowChangeEmailModal(false);
      setPassword('');
      setNewEmail('');
      setVerificationCode('');
      
      // 调用父组件的更新函数
      if (onUpdatePersonalInfo) {
        onUpdatePersonalInfo({ email: newEmail });
      }
    } catch (error) {
      alert('更新失败，请检查密码或验证码是否正确');
    }
  };

  const sendVerificationCode = (type: 'phone' | 'email') => {
    if (countdown > 0) return;
    
    // 这里应该调用API发送验证码
    console.log(`Sending verification code to ${type}:`, type === 'phone' ? newPhone : newEmail);
    
    setCountdown(60); // 60秒倒计时
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const validatePhone = (phone: string) => {
    const phoneRegex = /^1[3-9]\d{9}$/;
    return phoneRegex.test(phone);
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  return (
    <div className="bg-white rounded-xl p-8 shadow-md">
      {/* 基本账户信息 */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-6 pb-2 border-b border-gray-200">账户基本信息</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">账户名</label>
            <div className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-900 flex items-center justify-between">
              <span>{personalInfo.accountName}</span>
              <button 
                onClick={() => setShowChangeAccountModal(true)}
                className="text-teal-600 hover:text-teal-700 text-sm font-medium ml-2"
              >
                更换账户名
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">用户名</label>
            <div className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-900">
              {personalInfo.userName}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">手机号</label>
            <div className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-900 flex items-center justify-between">
              <span>{maskPhone(personalInfo.phone)}</span>
              <button 
                onClick={() => setShowChangePhoneModal(true)}
                className="text-teal-600 hover:text-teal-700 text-sm font-medium ml-2"
              >
                更换手机号
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">邮箱</label>
            <div className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-900 flex items-center justify-between">
              <span>{maskEmail(personalInfo.email)}</span>
              <button 
                onClick={() => setShowChangeEmailModal(true)}
                className="text-teal-600 hover:text-teal-700 text-sm font-medium ml-2"
              >
                更换邮箱
              </button>
            </div>
          </div>
          {personalInfo.memberLevel && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">会员等级</label>
              <div className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-900">
                {personalInfo.memberLevel}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 个人实名认证信息 */}
      {isRealNameVerified && realNameAuthInfo && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-6 pb-2 border-b border-gray-200">个人实名认证信息</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">姓名</label>
              <div className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-900">
                {maskName(realNameAuthInfo.name)}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">证件号码</label>
              <div className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-900">
                {maskIdCard(realNameAuthInfo.idCard)}
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">地址</label>
              <div className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-900">
                {maskAddress(realNameAuthInfo.address)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 企业认证信息 */}
      {isCompanyVerified && companyAuthInfo && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-6 pb-2 border-b border-gray-200">企业认证信息</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">公司名称</label>
              <div className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-900">
                {companyAuthInfo.companyName}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">公司业务类型</label>
              <div className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-900">
                {companyAuthInfo.businessType}
              </div>
            </div>
            {companyAuthInfo.unifiedSocialCreditCode && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">统一社会信用代码</label>
                <div className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-900">
                  {companyAuthInfo.unifiedSocialCreditCode}
                </div>
              </div>
            )}
            {companyAuthInfo.registrationNumber && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">注册号</label>
                <div className="px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-900">
                  {companyAuthInfo.registrationNumber}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
 {/* 更换账户名模态框 */}
      {showChangeAccountModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">更换账户名</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">密码</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                  placeholder="请输入密码"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">新账户名</label>
                <input
                  type="text"
                  value={newAccountName}
                  onChange={(e) => setNewAccountName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                  placeholder="请输入新账户名"
                />
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowChangeAccountModal(false)}
                className="flex-1 bg-gray-200 text-gray-800 px-4 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleUpdateAccountName}
                className="flex-1 bg-teal-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-teal-700 transition-colors"
              >
                确定
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 更换手机号模态框 */}
      {showChangePhoneModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">更换手机号</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">密码</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                  placeholder="请输入密码"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">新手机号</label>
                <input
                  type="tel"
                  value={newPhone}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    if (value.length <= 11) {
                      setNewPhone(value);
                    }
                  }}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                  placeholder="请输入新手机号"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">验证码</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                    placeholder="请输入验证码"
                  />
                  <button
                    onClick={() => sendVerificationCode('phone')}
                    disabled={countdown > 0}
                    className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                      countdown > 0
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-teal-600 text-white hover:bg-teal-700'
                    }`}
                  >
                    {countdown > 0 ? `${countdown}s` : '获取验证码'}
                  </button>
                </div>
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowChangePhoneModal(false)}
                className="flex-1 bg-gray-200 text-gray-800 px-4 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleUpdatePhone}
                className="flex-1 bg-teal-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-teal-700 transition-colors"
              >
                确定
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 更换邮箱模态框 */}
      {showChangeEmailModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">更换邮箱</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">密码</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                  placeholder="请输入密码"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">新邮箱</label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                  placeholder="请输入新邮箱"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">验证码</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                    placeholder="请输入验证码"
                  />
                  <button
                    onClick={() => sendVerificationCode('email')}
                    disabled={countdown > 0}
                    className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                      countdown > 0
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-teal-600 text-white hover:bg-teal-700'
                    }`}
                  >
                    {countdown > 0 ? `${countdown}s` : '获取验证码'}
                  </button>
                </div>
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowChangeEmailModal(false)}
                className="flex-1 bg-gray-200 text-gray-800 px-4 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleUpdateEmail}
                className="flex-1 bg-teal-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-teal-700 transition-colors"
              >
                确定
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountInfoCard;

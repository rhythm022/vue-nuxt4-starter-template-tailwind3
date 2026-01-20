import React, { useState, useEffect } from 'react';

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onResetSuccess?: () => void;
}

const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({ 
  isOpen, 
  onClose, 
  onResetSuccess 
}) => {
  const [resetMethod, setResetMethod] = useState<'phone' | 'email'>('phone');
  const [formData, setFormData] = useState({
    account: '',
    newPassword: '',
    confirmPassword: '',
    verificationCode: '',
    captcha: '' // 添加图片验证码字段
  });
  const [captchaText, setCaptchaText] = useState(''); // 存储验证码文本
  const [countdown, setCountdown] = useState(0);
  const [step, setStep] = useState<1 | 2>(1); // 1: 输入信息, 2: 设置新密码

  // 生成随机验证码
  useEffect(() => {
    generateCaptcha();
  }, []);

  // 生成图片验证码
  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
    let captcha = '';
    for (let i = 0; i < 4; i++) {
      captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(captcha);
  };

  // 刷新验证码
  const refreshCaptcha = () => {
    generateCaptcha();
    handleInputChange('captcha', ''); // 清空已输入的验证码
  };

  if (!isOpen) return null;

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const sendVerificationCode = () => {
    if (countdown > 0) return;
    
    // 验证输入
    let target: string;
    if (resetMethod === 'phone') {
      if (!isValidPhone(formData.account)) {
        alert('请输入正确的手机号码');
        return;
      }
      target = formData.account;
    } else {
      if (!isValidEmail(formData.account)) {
        alert('请输入正确的邮箱地址');
        return;
      }
      target = formData.account;
    }

    // 这里应该调用API发送验证码
    console.log(`发送验证码到${resetMethod === 'phone' ? '手机' : '邮箱'}:`, target);
    
    setCountdown(60);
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

  const isValidPhone = (phone: string) => {
    const phoneRegex = /^1[3-9]\d{9}$/;
    return phoneRegex.test(phone);
  };

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateStep1 = () => {
    if (!formData.account.trim()) {
      alert(resetMethod === 'phone' ? '请输入手机号' : '请输入邮箱');
      return false;
    }
    // 验证图片验证码
    if (!formData.captcha.trim()) {
      alert('请输入图片验证码');
      return false;
    }
    if (formData.captcha.toLowerCase() !== captchaText.toLowerCase()) {
      alert('图片验证码错误');
      generateCaptcha(); // 验证失败时刷新验证码
      handleInputChange('captcha', ''); // 清空输入
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!formData.verificationCode) {
      alert('请输入验证码');
      return false;
    }
    if (!formData.newPassword) {
      alert('请输入新密码');
      return false;
    }
    if (formData.newPassword !== formData.confirmPassword) {
      alert('两次输入的新密码不一致');
      return false;
    }
    if (formData.newPassword.length < 6) {
      alert('密码长度至少为6位');
      return false;
    }
    return true;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep1()) return;
    
    // 验证验证码
    sendVerificationCode();
    setStep(2);
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep2()) return;

    try {
      // 这里应该调用实际的重置密码API
      console.log('重置密码请求:', {
        method: resetMethod,
        ...formData
      });

      // 模拟重置成功
      setTimeout(() => {
        onResetSuccess?.();
        onClose();
      }, 1000);
    } catch (error) {
      console.error('重置密码失败:', error);
      alert('重置密码失败，请检查输入信息');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
        >
          <i className="ri-close-line text-2xl"></i>
        </button>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          {step === 1 ? '找回密码' : '设置新密码'}
        </h2>
        
        {/* 重置方式切换 (仅在第一步显示) */}
        {step === 1 && (
          <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
            <button
              type="button"
              onClick={() => setResetMethod('phone')}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
                resetMethod === 'phone'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              手机找回
            </button>
            <button
              type="button"
              onClick={() => setResetMethod('email')}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
                resetMethod === 'email'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              邮箱找回
            </button>
          </div>
        )}

        {step === 1 ? (
          <form onSubmit={handleNextStep} className="space-y-4">
            {/* 账户输入字段 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {resetMethod === 'phone' ? '手机号' : '邮箱'}
              </label>
              <input
                type={resetMethod === 'email' ? 'email' : 'tel'}
                value={formData.account}
                onChange={(e) => {
                  let value = e.target.value;
                  if (resetMethod === 'phone') {
                    value = value.replace(/\D/g, '').slice(0, 11);
                  }
                  handleInputChange('account', value);
                }}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                placeholder={resetMethod === 'phone' ? '请输入手机号' : '请输入邮箱'}
              />
            </div>

            {/* 图片验证码字段 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                图片验证码
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={formData.captcha}
                  onChange={(e) => handleInputChange('captcha', e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                  placeholder="请输入验证码"
                  maxLength={4}
                />
                <div
                  className="flex items-center justify-center px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg cursor-pointer select-none font-mono font-bold text-lg whitespace-nowrap min-w-[80px]"
                  onClick={refreshCaptcha}
                  title="点击刷新验证码"
                >
                  {captchaText.split('').map((char, index) => (
                    <span
                      key={index}
                      className="inline-block transform rotate-0 hover:rotate-12 transition-transform duration-200 cursor-pointer"
                      style={{ color: `hsl(${Math.random() * 360}, 70%, 50%)` }}
                    >
                      {char}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-teal-500 text-white font-medium rounded-lg hover:bg-teal-600 transition-colors whitespace-nowrap cursor-pointer"
            >
              发送验证码
            </button>

            <div className="text-center text-sm text-gray-600">
              <button
                type="button"
                onClick={() => onClose()}
                className="text-teal-500 hover:text-teal-600 cursor-pointer"
              >
                返回登录
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-4">
            {/* 验证码输入字段 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                验证码
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={formData.verificationCode}
                  onChange={(e) => handleInputChange('verificationCode', e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                  placeholder="请输入验证码"
                />
                <button
                  type="button"
                  onClick={sendVerificationCode}
                  disabled={countdown > 0}
                  className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                    countdown > 0
                      ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : 'bg-teal-600 text-white hover:bg-teal-700'
                  }`}
                >
                  {countdown > 0 ? `${countdown}s` : '重新发送'}
                </button>
              </div>
            </div>

            {/* 新密码输入字段 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                新密码
              </label>
              <input
                type="password"
                value={formData.newPassword}
                onChange={(e) => handleInputChange('newPassword', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                placeholder="请输入新密码（至少6位）"
              />
            </div>

            {/* 确认新密码输入字段 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                确认新密码
              </label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                placeholder="请再次输入新密码"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-teal-500 text-white font-medium rounded-lg hover:bg-teal-600 transition-colors whitespace-nowrap cursor-pointer"
            >
              重置密码
            </button>

            <div className="text-center text-sm text-gray-600">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-teal-500 hover:text-teal-600 cursor-pointer"
              >
                返回上一步
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordModal;

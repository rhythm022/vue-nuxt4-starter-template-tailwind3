import React, { useState, useEffect } from 'react';
import StepIndicator from '../common/StepIndicator';

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegisterSuccess?: () => void;
}

const RegisterModal: React.FC<RegisterModalProps> = ({ 
  isOpen, 
  onClose, 
  onRegisterSuccess 
}) => {
  const [currentStep, setCurrentStep] = useState(1); // 当前步骤
  const [registerMethod, setRegisterMethod] = useState<'phone' | 'email'>('phone');
  const [formData, setFormData] = useState({
    account: '',
    password: '',
    confirmPassword: '',
    verificationCode: '',
    captcha: ''
  });
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [captchaText, setCaptchaText] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [isVerifying, setIsVerifying] = useState(false);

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
    handleInputChange('captcha', '');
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
    
    let target: string;
    if (registerMethod === 'phone') {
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

    console.log(`发送验证码到${registerMethod === 'phone' ? '手机' : '邮箱'}:`, target);
    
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
      alert(registerMethod === 'phone' ? '请输入手机号' : '请输入邮箱');
      return false;
    }
    if (!formData.captcha.trim()) {
      alert('请输入图片验证码');
      return false;
    }
    if (formData.captcha.toLowerCase() !== captchaText.toLowerCase()) {
      alert('图片验证码错误');
      generateCaptcha();
      handleInputChange('captcha', '');
      return false;
    }
    if (!formData.verificationCode.trim()) {
      alert('请输入验证码');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!formData.password) {
      alert('请输入密码');
      return false;
    }
    if (formData.password.length < 6) {
      alert('密码至少需要6位');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      alert('两次输入的密码不一致');
      return false;
    }
    if (!agreedToTerms) {
      alert('请勾选《中国上海国际船舶交易平台注册协议》');
      return false;
    }
    return true;
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (validateStep1()) {
        setCurrentStep(2);
      }
    } else if (currentStep === 2) {
      if (validateStep2()) {
        handleRegister();
      }
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(1);
    }
  };

  const handleRegister = async () => {
    try {
      console.log('注册请求:', {
        method: registerMethod,
        ...formData
      });

      setTimeout(() => {
        onRegisterSuccess?.();
        onClose();
      }, 1000);
    } catch (error) {
      console.error('注册失败:', error);
      alert('注册失败，请检查输入信息');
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
        
        {/* 步骤指示器 */}
        {/* <div className="flex justify-center mb-6">
          <StepIndicator
            currentStep={currentStep}
            totalSteps={2}
            stepLabels={['验证身份', '设置密码']}
            showLabel={false}
          />
        </div> */}

        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">注册账户</h2>
        
        {/* 注册方式切换 */}
        <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
          <button
            type="button"
            onClick={() => setRegisterMethod('phone')}
            className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
              registerMethod === 'phone'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            手机注册
          </button>
          <button
            type="button"
            onClick={() => setRegisterMethod('email')}
            className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
              registerMethod === 'email'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            邮箱注册
          </button>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); handleNextStep(); }} className="space-y-4">
          {/* 第一步：基础信息 */}
          {currentStep === 1 && (
            <>
              {/* 账户输入字段 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {registerMethod === 'phone' ? '手机号' : '邮箱'}
                </label>
                <input
                  type={registerMethod === 'email' ? 'email' : 'tel'}
                  value={formData.account}
                  onChange={(e) => {
                    let value = e.target.value;
                    if (registerMethod === 'phone') {
                      value = value.replace(/\D/g, '').slice(0, 11);
                    }
                    handleInputChange('account', value);
                  }}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                  placeholder={registerMethod === 'phone' ? '请输入手机号' : '请输入邮箱'}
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
                    disabled={countdown > 0 || !formData.account.trim() || !formData.captcha.trim() || formData.captcha.toLowerCase() !== captchaText.toLowerCase()}
                    className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                      countdown > 0 || !formData.account.trim() || !formData.captcha.trim() || formData.captcha.toLowerCase() !== captchaText.toLowerCase()
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-teal-600 text-white hover:bg-teal-700'
                    }`}
                  >
                    {countdown > 0 ? `${countdown}s` : '获取验证码'}
                  </button>
                </div>
              </div>

              {/* 下一步按钮 */}
              <button
                type="submit"
                className="w-full py-3 bg-teal-500 text-white font-medium rounded-lg hover:bg-teal-600 transition-colors whitespace-nowrap cursor-pointer"
              >
                下一步
              </button>
            </>
          )}

          {/* 第二步：密码设置 */}
          {currentStep === 2 && (
            <>
              {/* 密码输入字段 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  密码
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                  placeholder="请输入密码（至少6位）"
                />
              </div>

              {/* 确认密码输入字段 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  确认密码
                </label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                  placeholder="请再次输入密码"
                />
              </div>

              {/* 注册协议勾选项 */}
              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="terms-agreement"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500 cursor-pointer"
                />
                <label htmlFor="terms-agreement" className="text-sm text-gray-700 cursor-pointer">
                  我已阅读并同意
                  <a
                    href="#"
                    className="text-teal-500 hover:text-teal-600 ml-1 underline cursor-pointer"
                    onClick={(e) => {
                      e.preventDefault();
                      // 这里可以打开协议详情弹窗或跳转到协议页面
                      alert('《中国上海国际船舶交易平台注册协议》内容展示');
                    }}
                  >
                    《中国上海国际船舶交易平台注册协议》
                  </a>
                </label>
              </div>

              {/* 上一步和注册按钮 */}
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={handlePreviousStep}
                  className="flex-1 py-3 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition-colors cursor-pointer"
                >
                  上一步
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-teal-500 text-white font-medium rounded-lg hover:bg-teal-600 transition-colors cursor-pointer"
                >
                  注册
                </button>
              </div>
            </>
          )}

          <div className="text-center text-sm text-gray-600 pt-4">
            已有账户？
            <a 
              href="#" 
              className="text-teal-500 hover:text-teal-600 ml-1 cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                onClose();
              }}
            >
              直接登录
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterModal;

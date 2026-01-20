import React, { useState } from 'react';
import RegisterModal from './RegisterModal';
import ForgotPasswordModal from './ForgotPasswordModal';
import { useAuth } from '../../context/AuthContext';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess?: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ 
  isOpen, 
  onClose, 
  onLoginSuccess 
}) => {
  const [loginMethod, setLoginMethod] = useState<'account' | 'phone' | 'email'>('account');
  const [formData, setFormData] = useState({
    account: '', // 用户名/手机号/邮箱
    password: '',
    verificationCode: ''
  });
  const [countdown, setCountdown] = useState(0);
  const [rememberMe, setRememberMe] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const { login } = useAuth();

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
    if (loginMethod === 'phone') {
      if (!isValidPhone(formData.account)) {
        alert('请输入正确的手机号码');
        return;
      }
      target = formData.account;
    } else if (loginMethod === 'email') {
      if (!isValidEmail(formData.account)) {
        alert('请输入正确的邮箱地址');
        return;
      }
      target = formData.account;
    } else {
      alert('请切换到手机号或邮箱登录方式');
      return;
    }

    // 这里应该调用API发送验证码
    console.log(`发送验证码到${loginMethod === 'phone' ? '手机' : '邮箱'}:`, target);
    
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

  const validateForm = () => {
    if (loginMethod === 'account') {
      if (!formData.account.trim()) {
        alert('请输入账户名/手机号/邮箱');
        return false;
      }
      if (!formData.password) {
        alert('请输入密码');
        return false;
      }
    } else if (loginMethod === 'phone' || loginMethod === 'email') {
      if (!formData.account.trim()) {
        alert(loginMethod === 'phone' ? '请输入手机号' : '请输入邮箱');
        return false;
      }
      if (!formData.verificationCode) {
        alert('请输入验证码');
        return false;
      }
    }
    return true;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      // 这里应该调用实际的登录API
      console.log('登录请求:', {
        method: loginMethod,
        ...formData
      });

      // 模拟登录成功 - 在实际应用中，这里应该从API获取用户信息
      const mockUserData = {
        id: '1',
        accountName: formData.account,
        userName: formData.account,
        phone: loginMethod === 'phone' ? formData.account : '',
        email: loginMethod === 'email' ? formData.account : '',
        memberLevel: '普通会员'
      };

      // 调用认证上下文的登录方法
      login(mockUserData);
      
      onLoginSuccess?.();
      onClose();
    } catch (error) {
      console.error('登录失败:', error);
      alert('登录失败，请检查输入信息');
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
        
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">登录账户</h2>
        
        {/* 登录方式切换 */}
        <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
          <button
            type="button"
            onClick={() => setLoginMethod('account')}
            className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
              loginMethod === 'account'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            账户密码
          </button>
          <button
            type="button"
            onClick={() => setLoginMethod('phone')}
            className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
              loginMethod === 'phone'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            手机登录
          </button>
          <button
            type="button"
            onClick={() => setLoginMethod('email')}
            className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
              loginMethod === 'email'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            邮箱登录
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {/* 账户输入字段 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {loginMethod === 'account' && '账户名/手机号/邮箱'}
              {loginMethod === 'phone' && '手机号'}
              {loginMethod === 'email' && '邮箱'}
            </label>
            <input
              type={loginMethod === 'email' ? 'email' : loginMethod === 'phone' ? 'tel' : 'text'}
              value={formData.account}
              onChange={(e) => {
                let value = e.target.value;
                if (loginMethod === 'phone') {
                  value = value.replace(/\D/g, '').slice(0, 11);
                }
                handleInputChange('account', value);
              }}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
              placeholder={
                loginMethod === 'account' 
                  ? '请输入账户名/手机号/邮箱' 
                  : loginMethod === 'phone' 
                    ? '请输入手机号' 
                    : '请输入邮箱'
              }
            />
          </div>

          {/* 密码输入字段（仅账户密码登录时显示） */}
          {loginMethod === 'account' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                密码
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                placeholder="请输入密码"
              />
            </div>
          )}

          {/* 验证码输入字段（仅手机号/邮箱登录时显示） */}
          {(loginMethod === 'phone' || loginMethod === 'email') && (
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
                  {countdown > 0 ? `${countdown}s` : '获取验证码'}
                </button>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="mr-2 cursor-pointer" 
              />
              <span className="text-gray-600">记住我</span>
            </label>
            <a 
              href="#" 
              className="text-teal-500 hover:text-teal-600 cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                setShowForgotPasswordModal(true);
              }}
            >
              忘记密码？
            </a>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-teal-500 text-white font-medium rounded-lg hover:bg-teal-600 transition-colors whitespace-nowrap cursor-pointer"
          >
            登录
          </button>

          <div className="text-center text-sm text-gray-600">
            还没有账户？
            <a 
              href="#" 
              className="text-teal-500 hover:text-teal-600 ml-1 cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                setShowRegisterModal(true);
              }}
            >
              立即注册
            </a>
          </div>
        </form>
      </div>

      <RegisterModal
        isOpen={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        onRegisterSuccess={() => {
          setShowRegisterModal(false);
          onClose(); // 关闭登录模态框，因为注册成功后通常会自动登录
        }}
      />
      
      <ForgotPasswordModal
        isOpen={showForgotPasswordModal}
        onClose={() => setShowForgotPasswordModal(false)}
        onResetSuccess={() => {
          setShowForgotPasswordModal(false);
          // 可以选择在这里显示提示信息或直接关闭模态框
        }}
      />
    </div>
  );
};

export default LoginModal;

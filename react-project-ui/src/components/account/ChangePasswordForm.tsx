import React, { useState } from 'react';

interface ChangePasswordFormProps {
  onPasswordChanged?: () => void;
  onCancel?: () => void;
}

const ChangePasswordForm: React.FC<ChangePasswordFormProps> = ({ 
  onPasswordChanged, 
  onCancel 
}) => {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // 清除对应字段的错误信息
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    };
    let isValid = true;

    // 验证原密码
    if (!formData.currentPassword) {
      newErrors.currentPassword = '请输入原密码';
      isValid = false;
    }

    // 验证新密码
    if (!formData.newPassword) {
      newErrors.newPassword = '请输入新密码';
      isValid = false;
    } else if (formData.newPassword.length < 6) {
      newErrors.newPassword = '密码长度至少为6位';
      isValid = false;
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.newPassword)) {
      newErrors.newPassword = '密码需包含大小写字母和数字';
      isValid = false;
    }

    // 验证确认新密码
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = '请确认新密码';
      isValid = false;
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = '两次输入的新密码不一致';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm() || isLoading) return;

    setIsLoading(true);
    try {
      // 这里应该调用实际的修改密码API
      console.log('修改密码请求:', {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword
      });

      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // 修改成功
      onPasswordChanged?.();
      setIsLoading(false);
      
      // 重置表单
      setFormData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (error) {
      console.error('修改密码失败:', error);
      setIsLoading(false);
      alert('修改密码失败，请检查原密码是否正确');
    }
  };

  const togglePasswordVisibility = (field: keyof typeof showPassword) => {
    setShowPassword(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const getPasswordStrength = (password: string) => {
    if (password.length === 0) return { score: 0, label: '', color: '' };
    
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 12) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const levels = [
      { score: 0, label: '太弱', color: 'bg-red-500' },
      { score: 1, label: '弱', color: 'bg-red-500' },
      { score: 2, label: '一般', color: 'bg-yellow-500' },
      { score: 3, label: '良好', color: 'bg-yellow-500' },
      { score: 4, label: '强', color: 'bg-green-500' },
      { score: 5, label: '很强', color: 'bg-green-500' },
      { score: 6, label: '极强', color: 'bg-green-500' }
    ];

    return levels.find(level => level.score === score) || levels[0];
  };

  const strength = getPasswordStrength(formData.newPassword);

  return (
    <div className="bg-white rounded-xl p-8 shadow-md">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">修改密码</h3>
        <p className="text-sm text-gray-600">定期更换密码有助于保护账户安全</p>
      </div>

      <form onSubmit={handleChangePassword} className="space-y-6">
        {/* 原密码输入字段 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            当前密码
          </label>
          <div className="relative">
            <input
              type={showPassword.currentPassword ? 'text' : 'password'}
              value={formData.currentPassword}
              onChange={(e) => handleInputChange('currentPassword', e.target.value)}
              className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all ${
                errors.currentPassword ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="请输入当前密码"
            />
            <button
              type="button"
              onClick={() => togglePasswordVisibility('currentPassword')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <i className={`ri-eye${showPassword.currentPassword ? '-off' : ''}-line text-lg`}></i>
            </button>
          </div>
          {errors.currentPassword && (
            <p className="mt-1 text-sm text-red-600">{errors.currentPassword}</p>
          )}
        </div>

        {/* 新密码输入字段 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            新密码
          </label>
          <div className="relative">
            <input
              type={showPassword.newPassword ? 'text' : 'password'}
              value={formData.newPassword}
              onChange={(e) => handleInputChange('newPassword', e.target.value)}
              className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all ${
                errors.newPassword ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="请输入新密码（至少6位，包含大小写字母和数字）"
            />
            <button
              type="button"
              onClick={() => togglePasswordVisibility('newPassword')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <i className={`ri-eye${showPassword.newPassword ? '-off' : ''}-line text-lg`}></i>
            </button>
          </div>
          
          {/* 密码强度指示器 */}
          {formData.newPassword && (
            <div className="mt-2">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">密码强度</span>
                <span className={`text-xs font-medium ${strength.color.replace('bg-', 'text-')}`}>
                  {strength.label}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${strength.color}`}
                  style={{ width: `${(strength.score / 6) * 100}%` }}
                ></div>
              </div>
            </div>
          )}
          
          {errors.newPassword && (
            <p className="mt-1 text-sm text-red-600">{errors.newPassword}</p>
          )}
        </div>

        {/* 确认新密码输入字段 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            确认新密码
          </label>
          <div className="relative">
            <input
              type={showPassword.confirmPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
              className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all ${
                errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="请再次输入新密码"
            />
            <button
              type="button"
              onClick={() => togglePasswordVisibility('confirmPassword')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <i className={`ri-eye${showPassword.confirmPassword ? '-off' : ''}-line text-lg`}></i>
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
          )}
        </div>

        {/* 密码要求提示 */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-blue-900 mb-2">密码要求</h4>
          <ul className="text-xs text-blue-800 space-y-1">
            <li className="flex items-center">
              <i className={`ri-checkbox-${formData.newPassword.length >= 6 ? 'blank' : 'circle'}-fill mr-2 text-sm`}></i>
              至少6个字符
            </li>
            <li className="flex items-center">
              <i className={`ri-checkbox-${/[a-z]/.test(formData.newPassword) ? 'blank' : 'circle'}-fill mr-2 text-sm`}></i>
              包含小写字母
            </li>
            <li className="flex items-center">
              <i className={`ri-checkbox-${/[A-Z]/.test(formData.newPassword) ? 'blank' : 'circle'}-fill mr-2 text-sm`}></i>
              包含大写字母
            </li>
            <li className="flex items-center">
              <i className={`ri-checkbox-${/\d/.test(formData.newPassword) ? 'blank' : 'circle'}-fill mr-2 text-sm`}></i>
              包含数字
            </li>
          </ul>
        </div>

        <div className="flex space-x-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors cursor-pointer"
          >
            取消
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 bg-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <i className="ri-loader-4-line animate-spin mr-2"></i>
                修改中...
              </span>
            ) : (
              '确认修改'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChangePasswordForm;

import { useState } from 'react';
import StepIndicator from '../common/StepIndicator';
import { AuthorizationTemplateDownload } from './AuthorizationTemplateDownload';
import { 
  DomesticCertificationFormData, 
  InternationalCertificationFormData, 
  CertificationFormProps 
} from './types';

// 国内企业认证表单
export const DomesticCertificationForm: React.FC<CertificationFormProps> = ({ 
  onCertificationSubmitted, 
  onCancel 
}) => {
  const [formData, setFormData] = useState<DomesticCertificationFormData>({
    // 必填项
    companyName: '',
    unifiedSocialCreditCode: '',
    legalRepresentative: '',
    registeredAddress: '',
    incorporationDate: '',
    businessTerm: 'long_term',
    expirationDate: '',
    businessLicense: null,
    // 选填项
    registeredCapital: '',
    currency: 'CNY',
    economicType: '',
    businessType: '',
    businessScope: '',
    // 第二步 - 授权委托书
    authorizationLetter: null,
    authorizationEndDate: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  // 处理文本、选择框和日期变化
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // 处理文件上传变化
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof Omit<DomesticCertificationFormData, 'companyName' | 'unifiedSocialCreditCode' | 'legalRepresentative' | 'registeredAddress' | 'incorporationDate' | 'businessTerm' | 'expirationDate' | 'registeredCapital' | 'currency' | 'economicType' | 'businessType' | 'businessScope' | 'authorizationEndDate'>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, [field]: e.target.files![0] }));
    }
  };

  // 处理表单提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // 模拟提交过程
      await new Promise(resolve => setTimeout(resolve, 2000));
      onCertificationSubmitted?.();
    } catch (error) {
      console.error('认证提交失败:', error);
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <div className="bg-white rounded-xl p-8 shadow-md">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">国内企业认证</h3>
        <p className="text-sm text-gray-600">完善企业信息，享受更多会员权益</p>
      </div>
      
      {/* 步骤导航 */}
      <div className="mb-8">
        <StepIndicator
          currentStep={currentStep}
          totalSteps={2}
          stepLabels={['企业信息', '授权委托书']}
        />
      </div>

      <form onSubmit={handleSubmit}>
        {/* 第一步：企业信息 */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">企业基本信息</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 必填项 */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2 required">
                  企业名称 *
                </label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                  placeholder="请输入企业全称"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 required">
                  统一社会信用代码 *
                </label>
                <input
                  type="text"
                  name="unifiedSocialCreditCode"
                  value={formData.unifiedSocialCreditCode}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                  placeholder="请输入统一社会信用代码"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 required">
                  法定代表人 *
                </label>
                <input
                  type="text"
                  name="legalRepresentative"
                  value={formData.legalRepresentative}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                  placeholder="请输入法定代表人姓名"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2 required">
                  住所 *
                </label>
                <textarea
                  name="registeredAddress"
                  value={formData.registeredAddress}
                  onChange={handleChange}
                  required
                  rows={2}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm resize-none"
                  placeholder="请输入企业住所地址"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 required">
                  成立日期 *
                </label>
                <input
                  type="date"
                  name="incorporationDate"
                  value={formData.incorporationDate}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 required">
                  营业期限 *
                </label>
                <select
                  name="businessTerm"
                  value={formData.businessTerm}
                  onChange={(e) => setFormData(prev => ({ ...prev, businessTerm: e.target.value as 'long_term' | 'fixed_term', expirationDate: e.target.value === 'long_term' ? '' : prev.expirationDate }))}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                >
                  <option value="long_term">长期有效</option>
                  <option value="fixed_term">非长期有效</option>
                </select>
              </div>
              
              {formData.businessTerm === 'fixed_term' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 required">
                    到期日 *
                  </label>
                  <input
                    type="date"
                    name="expirationDate"
                    value={formData.expirationDate}
                    onChange={handleChange}
                    required={formData.businessTerm === 'fixed_term'}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                  />
                </div>
              )}
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2 required">
                  营业执照上传 *
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-teal-400 transition-colors">
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png"
                    onChange={(e) => handleFileChange(e, 'businessLicense')}
                    className="hidden"
                    id="business-license"
                    required
                  />
                  <label htmlFor="business-license" className="cursor-pointer">
                    <i className="ri-upload-2-line text-4xl text-gray-400 mb-2 block"></i>
                    <p className="text-gray-600 mb-1">点击选择或拖拽上传营业执照</p>
                    <p className="text-sm text-gray-500">支持 JPG、PNG 格式，文件大小不超过 10MB</p>
                  </label>
                  {formData.businessLicense && (
                    <p className="text-sm text-teal-600 mt-2 truncate">
                      已选择: {formData.businessLicense.name}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-200">
              <h3 className="text-md font-semibold text-gray-900 mb-4">选填项</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex space-x-3">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      注册资本
                    </label>
                    <input
                      type="text"
                      name="registeredCapital"
                      value={formData.registeredCapital}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                      placeholder="请输入注册资本"
                    />
                  </div>
                  <div className="w-32">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      币种
                    </label>
                    <select
                      name="currency"
                      value={formData.currency}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                    >
                      <option value="CNY">人民币</option>
                      <option value="USD">美元</option>
                      <option value="EUR">欧元</option>
                      <option value="JPY">日元</option>
                      <option value="GBP">英镑</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    经济类型
                  </label>
                  <select
                    name="economicType"
                    value={formData.economicType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                  >
                    <option value="">请选择经济类型</option>
                    <option value="国有经济">国有经济</option>
                    <option value="集体经济">集体经济</option>
                    <option value="私营经济">私营经济</option>
                    <option value="个体经济">个体经济</option>
                    <option value="联营经济">联营经济</option>
                    <option value="股份制">股份制</option>
                    <option value="外商投资">外商投资</option>
                    <option value="港澳台投资">港澳台投资</option>
                    <option value="其他">其他</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    业务类型
                  </label>
                  <select
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                  >
                    <option value="">请选择业务类型</option>
                    <option value="航运贸易">航运贸易</option>
                    <option value="物流运输">物流运输</option>
                    <option value="船舶制造">船舶制造</option>
                    <option value="港口服务">港口服务</option>
                    <option value="海事服务">海事服务</option>
                    <option value="金融服务">金融服务</option>
                    <option value="咨询服务">咨询服务</option>
                    <option value="其他">其他</option>
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    经营范围
                  </label>
                  <textarea
                    name="businessScope"
                    value={formData.businessScope}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm resize-none"
                    placeholder="请输入经营范围"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 第二步：授权委托书 */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">授权委托书</h2>
            
            <div className="space-y-6 mb-6">
              <AuthorizationTemplateDownload />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 required">
                  委托书上传区域 *
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-teal-400 transition-colors">
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={(e) => handleFileChange(e, 'authorizationLetter')}
                    className="hidden"
                    id="authorization-letter"
                    required
                  />
                  <label htmlFor="authorization-letter" className="cursor-pointer">
                    <i className="ri-upload-2-line text-4xl text-gray-400 mb-2 block"></i>
                    <p className="text-gray-600 mb-1">点击选择或拖拽上传授权委托书</p>
                    <p className="text-sm text-gray-500">支持 JPG、PNG、PDF 格式，文件大小不超过 10MB</p>
                  </label>
                  {formData.authorizationLetter && (
                    <p className="text-sm text-teal-600 mt-2 truncate">
                      已选择: {formData.authorizationLetter.name}
                    </p>
                  )}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 required">
                  委托书有效截止日期 *
                </label>
                <input
                  type="date"
                  name="authorizationEndDate"
                  value={formData.authorizationEndDate}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {/* 底部按钮 */}
        <div className="mt-8 space-y-4">
          {currentStep === 1 ? (
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => setCurrentStep(prev => prev + 1)}
                className="flex-1 bg-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-700 transition-colors cursor-pointer"
                // disabled={!formData.companyName || !formData.unifiedSocialCreditCode || !formData.legalRepresentative || !formData.registeredAddress || !formData.incorporationDate || (formData.businessTerm === 'fixed_term' && !formData.expirationDate) || !formData.businessLicense}
              >
                下一步
              </button>
            </div>
          ) : (
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={() => setCurrentStep(prev => prev - 1)}
                className="flex-1 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors cursor-pointer"
              >
                上一步
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? '提交中...' : '提交认证申请'}
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

// 国际企业认证表单
export const InternationalCertificationForm: React.FC<CertificationFormProps> = ({ 
  onCertificationSubmitted, 
  onCancel 
}) => {
  const [formData, setFormData] = useState<InternationalCertificationFormData>({
    // 第一步 - 企业基本信息
    companyName: '',
    registeredAddress: '',
    businessTerm: 'long_term' as 'long_term' | 'fixed_term',
    expirationDate: '',
    incorporationDate: '',
    businessType: '',
    businessScope: '',
    companyCertificate: null,
    // 第二步 - 授权委托书
    authorizationLetter: null,
    authorizationEndDate: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  // 处理文本、选择框和日期变化
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // 处理文件上传变化
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof Omit<InternationalCertificationFormData, 'companyName' | 'registeredAddress' | 'businessTerm' | 'expirationDate' | 'incorporationDate' | 'businessType' | 'businessScope' | 'authorizationEndDate'>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, [field]: e.target.files![0] }));
    }
  };

  // 处理表单提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // 模拟提交过程
      await new Promise(resolve => setTimeout(resolve, 2000));
      onCertificationSubmitted?.();
    } catch (error) {
      console.error('认证提交失败:', error);
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <div className="bg-white rounded-xl p-8 shadow-md">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">国际企业认证</h3>
        <p className="text-sm text-gray-600">完善企业信息，享受更多会员权益</p>
      </div>
      
      {/* 步骤导航 */}
      <div className="mb-8">
        <StepIndicator
          currentStep={currentStep}
          totalSteps={2}
          stepLabels={['企业信息', '授权委托书']}
        />
      </div>

      <form onSubmit={handleSubmit}>
        {/* 第一步：企业信息 */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">企业基本信息</h2>
            
            <div className="space-y-6">
              {/* 必填项 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 required">
                  企业名称 *
                </label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                  placeholder="请输入企业全称"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 required">
                  住所 *
                </label>
                <textarea
                  name="registeredAddress"
                  value={formData.registeredAddress}
                  onChange={handleChange}
                  required
                  rows={2}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm resize-none"
                  placeholder="请输入企业住所地址"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 required">
                    营业期限 *
                  </label>
                  <select
                    name="businessTerm"
                    value={formData.businessTerm}
                    onChange={(e) => setFormData(prev => ({ ...prev, businessTerm: e.target.value as 'long_term' | 'fixed_term', expirationDate: e.target.value === 'long_term' ? '' : prev.expirationDate }))}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                  >
                    <option value="long_term">长期有效</option>
                    <option value="fixed_term">非长期有效</option>
                  </select>
                </div>
                
                {formData.businessTerm === 'fixed_term' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 required">
                      到期日 *
                    </label>
                    <input
                      type="date"
                      name="expirationDate"
                      value={formData.expirationDate}
                      onChange={handleChange}
                      required={formData.businessTerm === 'fixed_term'}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                    />
                  </div>
                )}
              </div>
              
              <div className="pt-6 border-t border-gray-200">
                <h3 className="text-md font-semibold text-gray-900 mb-4">选填项</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      成立日期
                    </label>
                    <input
                      type="date"
                      name="incorporationDate"
                      value={formData.incorporationDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      业务类型
                    </label>
                    <select
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                    >
                      <option value="">请选择业务类型</option>
                      <option value="航运贸易">航运贸易</option>
                      <option value="物流运输">物流运输</option>
                      <option value="船舶制造">船舶制造</option>
                      <option value="港口服务">港口服务</option>
                      <option value="海事服务">海事服务</option>
                      <option value="金融服务">金融服务</option>
                      <option value="咨询服务">咨询服务</option>
                      <option value="其他">其他</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      经营范围
                    </label>
                    <textarea
                      name="businessScope"
                      value={formData.businessScope}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm resize-none"
                      placeholder="请输入经营范围"
                    />
                  </div>
                </div>
              </div>
              
              <div className="pt-6 border-t border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2 required">
                  公司证明材料上传 *
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-teal-400 transition-colors">
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={(e) => handleFileChange(e, 'companyCertificate')}
                    className="hidden"
                    id="company-certificate"
                    required
                  />
                  <label htmlFor="company-certificate" className="cursor-pointer">
                    <i className="ri-upload-2-line text-4xl text-gray-400 mb-2 block"></i>
                    <p className="text-gray-600 mb-1">点击选择或拖拽上传公司证明材料（如注册证书等）</p>
                    <p className="text-sm text-gray-500">支持 JPG、PNG、PDF 格式，文件大小不超过 10MB</p>
                  </label>
                  {formData.companyCertificate && (
                    <p className="text-sm text-teal-600 mt-2 truncate">
                      已选择: {formData.companyCertificate.name}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 第二步：授权委托书 */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">授权委托书</h2>
            
            <div className="space-y-6 mb-6">
              <AuthorizationTemplateDownload />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 required">
                  委托书上传区域 *
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-teal-400 transition-colors">
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={(e) => handleFileChange(e, 'authorizationLetter')}
                    className="hidden"
                    id="authorization-letter"
                    required
                  />
                  <label htmlFor="authorization-letter" className="cursor-pointer">
                    <i className="ri-upload-2-line text-4xl text-gray-400 mb-2 block"></i>
                    <p className="text-gray-600 mb-1">点击选择或拖拽上传授权委托书</p>
                    <p className="text-sm text-gray-500">支持 JPG、PNG、PDF 格式，文件大小不超过 10MB</p>
                  </label>
                  {formData.authorizationLetter && (
                    <p className="text-sm text-teal-600 mt-2 truncate">
                      已选择: {formData.authorizationLetter.name}
                    </p>
                  )}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 required">
                  委托书有效截止日期 *
                </label>
                <input
                  type="date"
                  name="authorizationEndDate"
                  value={formData.authorizationEndDate}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {/* 底部按钮 */}
        <div className="mt-8 space-y-4">
          {currentStep === 1 ? (
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => setCurrentStep(prev => prev + 1)}
                className="flex-1 bg-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-700 transition-colors cursor-pointer"
                // disabled={!formData.companyName || !formData.registeredAddress || !formData.businessTerm}
              >
                下一步
              </button>
            </div>
          ) : (
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={() => setCurrentStep(prev => prev - 1)}
                className="flex-1 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors cursor-pointer"
              >
                上一步
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? '提交中...' : '提交认证申请'}
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

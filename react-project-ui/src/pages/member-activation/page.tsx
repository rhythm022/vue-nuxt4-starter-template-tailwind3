import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import StepIndicator from '../../components/common/StepIndicator';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

export default function MemberActivation() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '张三',
    email: 'zhangsan@example.com',
    phone: '13800138000',
    company: '示例公司',
    position: '项目经理',
    memberType: searchParams.get('type') || 'personal',
    plan: searchParams.get('plan') || 'monthly'
  });

  // 当URL参数改变时更新表单数据
  useEffect(() => {
    const type = searchParams.get('type');
    const plan = searchParams.get('plan');
    
    if (type) {
      setFormData(prev => ({
        ...prev,
        memberType: type,
        plan: plan || prev.plan
      }));
    }
  }, [searchParams]);
  const [step, setStep] = useState(1); // 1: 核对信息, 2: 支付方式, 3: 确认支付
  const [paymentMethod, setPaymentMethod] = useState('wechat');
  const [agreed, setAgreed] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 这里可以添加提交表单的逻辑
    console.log('提交会员开通申请:', formData);
    alert('会员开通申请已提交，请等待审核！');
    navigate('/member-center');
  };

  const plans = {
    personal: {
      monthly: { name: '月度会员', price: '299', period: '/月' },
      quarterly: { name: '季度会员', price: '799', period: '/季度' },
      yearly: { name: '年度会员', price: '2999', period: '/年' }
    },
    enterprise: {
      basic: { name: '基础版', price: '9999', period: '/年' },
      professional: { name: '专业版', price: '29999', period: '/年' },
      premium: { name: '旗舰版', price: '面议', period: '' }
    }
  };

  const currentPlan = plans[formData.memberType as keyof typeof plans]?.[formData.plan as keyof any];

  // 优惠券数据
  const coupons = [
    { id: 'coupon1', name: '新用户优惠券', discount: 0.1, minAmount: 0, type: 'percentage' }, // 10% 折扣
    { id: 'coupon2', name: '季度会员优惠', discount: 50, minAmount: 500, type: 'fixed' }, // 固定减免50元
    { id: 'coupon3', name: '年度会员大促', discount: 0.15, minAmount: 1000, type: 'percentage' }, // 15% 折扣
    { id: 'coupon4', name: '企业用户专享', discount: 100, minAmount: 5000, type: 'fixed' } // 固定减免100元
  ];

  // 计算折扣后的价格
  const calculateDiscountedPrice = () => {
    if (!currentPlan?.price || currentPlan.price === '面议') return currentPlan?.price;
    
    let price = parseFloat(currentPlan.price);
    if (isNaN(price)) return currentPlan.price;

    if (selectedCoupon) {
      const coupon = coupons.find(c => c.id === selectedCoupon);
      if (coupon) {
        if (coupon.type === 'percentage') {
          price = price * (1 - coupon.discount);
        } else {
          price = Math.max(0, price - coupon.discount);
        }
      }
    }

    return price.toFixed(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-teal-50 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <div className="max-w-4xl mx-auto px-6 py-12">
        {/* 页面头部 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">会员开通</h1>
          <p className="text-lg text-gray-600">选择最适合您的会员方案</p>
          
          {/* 进度条 */}
          <div className="mt-8">
            <StepIndicator 
              currentStep={step}
              stepLabels={['选择优惠券', '核对信息与支付方式', '确认支付']}
            />
          </div>
        </div>

        {/* 主要内容区域 */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          {/* 步骤 1: 选择优惠券 */}
          {step === 1 && (
            <div>
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">选择优惠券</h2>
                
              

                {/* 优惠券选择区域 */}
                <div className="bg-yellow-50 rounded-2xl p-6 mb-6 border border-yellow-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <i className="ri-coupon-line text-yellow-500 mr-2"></i>
                    优惠券选择
                  </h3>
                  <div className="grid gap-3">
                    {coupons.map((coupon) => {
                      const isValid = parseFloat(currentPlan?.price || '0') >= coupon.minAmount;
                      const isSelected = selectedCoupon === coupon.id;
                      
                      return (
                        <div
                          key={coupon.id}
                          onClick={() => isValid && setSelectedCoupon(isSelected ? null : coupon.id)}
                          className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            isSelected
                              ? 'border-yellow-400 bg-yellow-100'
                              : isValid
                                ? 'border-yellow-200 hover:border-yellow-300 bg-white'
                                : 'border-gray-200 bg-gray-100 opacity-50 cursor-not-allowed'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                                isSelected 
                                  ? 'border-yellow-500 bg-yellow-500' 
                                  : isValid
                                    ? 'border-yellow-300'
                                    : 'border-gray-300'
                              }`}>
                                {isSelected && (
                                  <i className="ri-check-line text-white text-xs"></i>
                                )}
                              </div>
                              <div>
                                <div className="font-semibold text-gray-900">{coupon.name}</div>
                                <div className="text-sm text-gray-600">
                                  {coupon.type === 'percentage' 
                                    ? `${(coupon.discount * 100).toFixed(0)}% 折扣`
                                    : `立减 ¥${coupon.discount}`
                                  }
                                  {coupon.minAmount > 0 && ` (满¥${coupon.minAmount}可用)`}
                                </div>
                              </div>
                            </div>
                            {!isValid && (
                              <div className="text-sm text-gray-400">不满足条件</div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                  {/* 会员类型和计划显示 */}
                <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-6 mb-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {currentPlan?.name}
                      </h3>
                      <p className="text-gray-600">
                        类型: {formData.memberType === 'personal' ? '个人会员' : '企业会员'}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-teal-600">
                        ¥{calculateDiscountedPrice()}
                      </div>
                      <div className="text-sm text-gray-500">
                        {currentPlan?.period}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => navigate('/member-services')}
                  className="px-6 py-3 text-gray-600 hover:text-gray-800 font-medium"
                >
                  返回上一页
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-8 py-3 bg-teal-500 text-white rounded-xl font-semibold hover:bg-teal-600 transition-colors"
                >
                  选择完成，继续
                </button>
              </div>
            </div>
          )}

          {/* 步骤 2: 核对信息与支付方式 */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">核对信息与选择支付方式</h2>
              
              <div className="mb-8">
                <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-6 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {currentPlan?.name}
                      </h3>
                      <p className="text-gray-600">
                        类型: {formData.memberType === 'personal' ? '个人会员' : '企业会员'}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-teal-600">
                        ¥{calculateDiscountedPrice()}
                      </div>
                      <div className="text-sm text-gray-500">
                        {currentPlan?.period}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <button
                    onClick={() => setPaymentMethod('wechat')}
                    className={`p-6 border-2 rounded-xl transition-all ${
                      paymentMethod === 'wechat'
                        ? 'border-teal-500 bg-teal-50'
                        : 'border-gray-200 hover:border-teal-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className="w-12 h-12 bg-green-500 rounded-lg mx-auto mb-3 flex items-center justify-center">
                        <i className="ri-wechat-fill text-white text-xl"></i>
                      </div>
                      <div className="font-semibold text-gray-900">微信支付</div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => setPaymentMethod('alipay')}
                    className={`p-6 border-2 rounded-xl transition-all ${
                      paymentMethod === 'alipay'
                        ? 'border-teal-500 bg-teal-50'
                        : 'border-gray-200 hover:border-teal-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-500 rounded-lg mx-auto mb-3 flex items-center justify-center">
                        <i className="ri-alipay-fill text-white text-xl"></i>
                      </div>
                      <div className="font-semibold text-gray-900">支付宝</div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => setPaymentMethod('bankcard')}
                    className={`p-6 border-2 rounded-xl transition-all ${
                      paymentMethod === 'bankcard'
                        ? 'border-teal-500 bg-teal-50'
                        : 'border-gray-200 hover:border-teal-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-600 rounded-lg mx-auto mb-3 flex items-center justify-center">
                        <i className="ri-bank-card-line text-white text-xl"></i>
                      </div>
                      <div className="font-semibold text-gray-900">银行卡</div>
                    </div>
                  </button>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="px-6 py-3 text-gray-600 hover:text-gray-800 font-medium"
                >
                  上一步
                </button>
                <button
                  onClick={handleNext}
                  className="px-8 py-3 bg-teal-500 text-white rounded-xl font-semibold hover:bg-teal-600 transition-colors"
                >
                  继续
                </button>
              </div>
            </div>
          )}

          {/* 步骤 3: 确认支付 */}
          {step === 3 && (
            <form onSubmit={handleSubmit}>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">确认支付信息</h2>
              
              <div className="mb-8">
                <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-6 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {currentPlan?.name}
                      </h3>
                      <p className="text-gray-600">
                        类型: {formData.memberType === 'personal' ? '个人会员' : '企业会员'}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-teal-600">
                        ¥{calculateDiscountedPrice()}
                      </div>
                      <div className="text-sm text-gray-500">
                        {currentPlan?.period}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">用户信息</h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div><span className="text-gray-600">姓名:</span> <span className="ml-2 font-medium">{formData.name}</span></div>
                    <div><span className="text-gray-600">邮箱:</span> <span className="ml-2 font-medium">{formData.email}</span></div>
                    <div><span className="text-gray-600">手机:</span> <span className="ml-2 font-medium">{formData.phone}</span></div>
                    {formData.memberType === 'enterprise' && (
                      <>
                        <div><span className="text-gray-600">公司:</span> <span className="ml-2 font-medium">{formData.company}</span></div>
                        <div><span className="text-gray-600">职位:</span> <span className="ml-2 font-medium">{formData.position}</span></div>
                      </>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">支付方式</h3>
                  <div className="flex items-center space-x-3">
                    {paymentMethod === 'wechat' && (
                      <>
                        <i className="ri-wechat-fill text-green-500 text-2xl"></i>
                        <span>微信支付</span>
                      </>
                    )}
                    {paymentMethod === 'alipay' && (
                      <>
                        <i className="ri-alipay-fill text-blue-500 text-2xl"></i>
                        <span>支付宝</span>
                      </>
                    )}
                    {paymentMethod === 'bankcard' && (
                      <>
                        <i className="ri-bank-card-line text-blue-600 text-2xl"></i>
                        <span>银行卡</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-start space-x-3 mb-6">
                  <input
                    type="checkbox"
                    id="agreement"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1 w-5 h-5 text-teal-500 rounded focus:ring-teal-500"
                  />
                  <label htmlFor="agreement" className="text-sm text-gray-600">
                    我已阅读并同意《会员服务协议》和《隐私政策》
                  </label>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="px-6 py-3 text-gray-600 hover:text-gray-800 font-medium"
                >
                  上一步
                </button>
                <button
                  type="submit"
                  disabled={!agreed}
                  className={`px-8 py-3 rounded-xl font-semibold transition-colors ${
                    agreed
                      ? 'bg-teal-500 text-white hover:bg-teal-600'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  立即支付 ¥{calculateDiscountedPrice()}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* 客服信息 */}
        <div className="mt-8 text-center text-sm text-gray-500">
          如有疑问，请联系客服：400-888-8888 或 service@shiptrading.com
        </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

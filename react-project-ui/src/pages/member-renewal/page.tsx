import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StepIndicator from '../../components/common/StepIndicator';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

export default function MemberRenewal() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: 选择套餐, 2: 核对信息, 3: 确认支付
  const [selectedPlan, setSelectedPlan] = useState('yearly');
  const [paymentMethod, setPaymentMethod] = useState('wechat');
  const [agreed, setAgreed] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState<string | null>(null);

  // 模拟当前会员信息
  const currentMember = {
    level: '黄金会员',
    expiryDate: '2026-06-01',
    type: 'personal',
    purchaseDate: '2024-01-01', // 购买日期
    originalPrice: 2888, // 原始购买价格
    totalDays: 365 // 总天数
  };

  // 计算剩余价值（补差价逻辑）
  const calculateRemainingValue = () => {
    const today = new Date();
    const expiryDate = new Date(currentMember.expiryDate);
    const purchaseDate = new Date(currentMember.purchaseDate);
    
    // 计算总天数和剩余天数
    const totalDays = Math.ceil((expiryDate.getTime() - purchaseDate.getTime()) / (1000 * 60 * 60 * 24));
    const remainingDays = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    // 计算剩余价值
    const remainingValue = (remainingDays / totalDays) * currentMember.originalPrice;
    return Math.max(0, remainingValue); // 确保不为负数
  };

  // 获取升级后的新价格（如果当前是黄金会员升级到钻石会员）
  const getUpgradeNewPrice = (targetLevel: string) => {
    if (targetLevel === 'diamond' && currentMember.level === '黄金会员') {
      return 4588; // 钻石会员年费
    }
    return 0;
  };

  // 计算升级差价
  const calculateUpgradeDifference = (targetLevel: string) => {
    if (targetLevel === 'diamond') {
      const remainingValue = calculateRemainingValue();
      const newPrice = getUpgradeNewPrice(targetLevel);
      const difference = newPrice - remainingValue;
      return Math.max(0, difference); // 确保差价不为负数
    }
    return 0;
  };

  // 续费套餐选项
  const renewalPlans = {
    monthly: { name: '月度续费', price: '299', period: '/月', original: '299', save: undefined, popular: undefined },
    quarterly: { name: '季度续费', price: '799', period: '/季度', original: '897', save: '节省 ¥98', popular: undefined },
    yearly: { name: '年度续费', price: '2,999', period: '/年', original: '3,588', save: '节省 ¥589', popular: true }
  };

  // 续费会员权益信息
  const renewalBenefits = {
    monthly: [
      '基础交易功能',
      '每日免费发布3次',
      '基础客服支持',
      '参与基础竞拍活动'
    ],
    quarterly: [
      '完整交易功能',
      '每日免费发布10次',
      '优先客服支持',
      '参与高级竞拍活动',
      '查看详细市场数据'
    ],
    yearly: [
      '完整交易功能',
      '每日免费发布15次',
      '优先客服支持',
      '参与高级竞拍活动',
      '查看详细市场数据',
      '专属客户经理',
      '交易手续费9.5折'
    ]
  };

  // 升级套餐选项
  const upgradePlans = {
    silver: { name: '白银会员', price: '1,288', period: '/年', original: '1,388', save: undefined, popular: undefined },
    gold: { name: '黄金会员', price: '2,888', period: '/年', original: '3,288', save: undefined, popular: undefined },
    diamond: { name: '钻石会员', price: '4,588', period: '/年', original: '5,288', save: undefined, popular: true }
  };

  // 根据当前会员等级确定哪些升级选项可用（只能升级到更高级别的会员）
  const isUpgradeOptionAvailable = (planKey: string) => {
    // 定义会员等级顺序
    const memberLevels = ['silver', 'gold', 'diamond'];
    const currentLevelIndex = memberLevels.indexOf(
      currentMember.level === '白银会员' ? 'silver' :
      currentMember.level === '黄金会员' ? 'gold' :
      currentMember.level === '钻石会员' ? 'diamond' : 'silver'
    );
    const targetLevelIndex = memberLevels.indexOf(planKey);
    
    // 只能升级到更高级别的会员
    return targetLevelIndex > currentLevelIndex;
  };

  // 会员权益信息
  const memberBenefits = {
    silver: [
      '基础交易功能',
      '每日免费发布5次',
      '基础客服支持',
      '参与基础竞拍活动',
      '查看基础市场数据'
    ],
    gold: [
      '完整交易功能',
      '每日免费发布20次',
      '优先客服支持',
      '参与高级竞拍活动',
      '查看详细市场数据',
      '专属客户经理',
      '交易手续费9折'
    ],
    diamond: [
      '所有平台功能',
      '每日免费发布无限次',
      '24小时专属客服',
      '参与VIP竞拍活动',
      '实时市场数据推送',
      '专属客户经理',
      '交易手续费8折',
      '免费物流咨询',
      '优先审核服务',
      '定制化解决方案'
    ]
  };

  // 优惠券数据
  const coupons = [
    { id: 'renew10', name: '续费优惠券', discount: 0.1, minAmount: 0, type: 'percentage' },
    { id: 'upgrade15', name: '升级优惠券', discount: 0.15, minAmount: 2000, type: 'percentage' },
    { id: 'vip20', name: 'VIP专享券', discount: 0.2, minAmount: 3000, type: 'percentage' }
  ];

  const currentPlan = renewalPlans[selectedPlan as keyof typeof renewalPlans];

  // 计算折扣后的价格
  const calculateDiscountedPrice = () => {
    let price = 0;
    
    if (selectedPlan.startsWith('yearly') || selectedPlan.startsWith('quarterly') || selectedPlan.startsWith('monthly')) {
      // 续费价格
      price = parseFloat(renewalPlans[selectedPlan as keyof typeof renewalPlans]?.price.replace(/,/g, '') || '0');
    } else {
      // 升级价格 - 使用补差价逻辑
      if (selectedPlan === 'diamond') {
        price = calculateUpgradeDifference(selectedPlan);
      } else {
        price = parseFloat(upgradePlans[selectedPlan as keyof typeof upgradePlans]?.price.replace(/,/g, '') || '0');
      }
    }

    if (isNaN(price)) return '0';

    // 应用优惠券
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

    return price.toFixed(0).toLocaleString();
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
    // 这里可以添加支付逻辑
    alert('续费/升级申请已提交，请等待处理！');
    navigate('/member-center');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-teal-50 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <div className="max-w-4xl mx-auto px-6 py-12">
        {/* 页面头部 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">会员续费/升级</h1>
          <p className="text-lg text-gray-600">为您的会员服务续费或升级到更高级别</p>
          
          {/* 进度条 */}
          <div className="mt-8">
            <StepIndicator 
              currentStep={step}
              stepLabels={['选择服务类型', '核对信息与支付方式', '确认支付']}
            />
          </div>
        </div>

        {/* 主要内容区域 */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          {/* 步骤 1: 选择服务类型 */}
          {step === 1 && (
            <div>
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">选择服务类型</h2>
                
                {/* 当前会员信息 */}
                <div className="bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-2xl p-6 mb-8">
                  <h3 className="text-lg font-semibold mb-4">当前会员信息</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <div className="text-sm text-teal-100">会员等级</div>
                      <div className="text-xl font-bold">{currentMember.level}</div>
                    </div>
                    <div>
                      <div className="text-sm text-teal-100">到期时间</div>
                      <div className="text-xl font-bold">{currentMember.expiryDate}</div>
                    </div>
                    <div>
                      <div className="text-sm text-teal-100">会员类型</div>
                      <div className="text-xl font-bold">{currentMember.type === 'personal' ? '个人会员' : '企业会员'}</div>
                    </div>
                  </div>
                </div>

                {/* 服务类型选择 */}
                <div className="mb-8">
                  <div className="flex space-x-4 mb-6">
                    <button
                      className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                        selectedPlan.startsWith('yearly') || selectedPlan.startsWith('quarterly') || selectedPlan.startsWith('monthly')
                          ? 'bg-teal-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                      onClick={() => setSelectedPlan('yearly')}
                    >
                      续费
                    </button>
                    <button
                      className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                        selectedPlan === 'silver' || selectedPlan === 'gold' || selectedPlan === 'diamond'
                          ? 'bg-teal-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                      onClick={() => {
                        // 如果当前是黄金会员，点击升级按钮时默认选择钻石会员
                        if (currentMember.level === '黄金会员') {
                          setSelectedPlan('diamond');
                        } else {
                          // 否则选择第一个可用的升级选项
                          setSelectedPlan('silver');
                        }
                      }}
                    >
                      升级
                    </button>
                  </div>

                  {/* 续费套餐 */}
                  {selectedPlan.startsWith('yearly') || selectedPlan.startsWith('quarterly') || selectedPlan.startsWith('monthly') ? (
                    <div className="grid md:grid-cols-3 gap-6">
                      {Object.entries(renewalPlans).map(([key, plan]) => (
                        <div
                          key={key}
                          onClick={() => setSelectedPlan(key)}
                          className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                            selectedPlan === key
                              ? 'border-teal-500 bg-teal-50'
                              : 'border-gray-200 hover:border-teal-300'
                          }`}
                        >
                          <div className="text-center">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                            <div className="mb-4">
                              <span className="text-3xl font-bold text-teal-600">¥{plan.price}</span>
                              <span className="text-gray-500 ml-1">{plan.period}</span>
                              {plan.original && (
                                <div className="text-sm text-gray-500 mt-1">
                                  <span className="line-through">原价 ¥{plan.original}</span>
                                </div>
                              )}
                              {plan.save && (
                                <div className="text-sm text-orange-600 font-semibold mt-1">{plan.save}</div>
                              )}
                              {plan.popular && (
                                <div className="inline-block mt-2 px-3 py-1 bg-orange-100 text-orange-600 text-sm rounded-full">
                                  最受欢迎
                                </div>
                              )}
                            </div>
                            <div className="text-sm text-gray-600 mb-4">
                              延长会员有效期，享受相同等级服务
                            </div>
                            {/* 续费会员权益列表 */}
                            <div className="mt-4 space-y-2 text-xs text-gray-500 border-t pt-4">
                              <h4 className="font-semibold text-gray-700 mb-2">包含权益：</h4>
                              {renewalBenefits[key as keyof typeof renewalBenefits]?.map((benefit, index) => (
                                <div key={index} className="flex items-center text-left">
                                  <i className="ri-check-line text-teal-500 text-xs mr-2"></i>
                                  <span>{benefit}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                  /* 升级套餐 */
                  <div className="grid md:grid-cols-3 gap-6">
                    {Object.entries(upgradePlans).map(([key, plan]) => {
                      const isAvailable = isUpgradeOptionAvailable(key);
                      return (
                        <div
                          key={key}
                          onClick={() => isAvailable && setSelectedPlan(key)}
                          className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                            selectedPlan === key && isAvailable
                              ? 'border-teal-500 bg-teal-50'
                              : isAvailable
                                ? 'border-gray-200 hover:border-teal-300'
                                : 'border-gray-200 opacity-50 cursor-not-allowed'
                          }`}
                        >
                          <div className="text-center">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                            <div className="mb-4">
                              <span className="text-3xl font-bold text-teal-600">¥{plan.price}</span>
                              <span className="text-gray-500 ml-1">{plan.period}</span>
                              {plan.original && (
                                <div className="text-sm text-gray-500 mt-1">
                                  <span className="line-through">原价 ¥{plan.original}</span>
                                </div>
                              )}
                              {plan.popular && (
                                <div className="inline-block mt-2 px-3 py-1 bg-orange-100 text-orange-600 text-sm rounded-full">
                                  推荐升级
                                </div>
                              )}
                            </div>
                            <div className="text-sm text-gray-600 mb-4">
                              {isAvailable ? '升级到更高级别，享受更多特权服务' : '当前会员等级，无需重复升级'}
                            </div>
                            {/* 会员权益列表 */}
                            <div className="mt-4 space-y-2 text-xs text-gray-500 border-t pt-4">
                              <h4 className="font-semibold text-gray-700 mb-2">包含权益：</h4>
                              {memberBenefits[key as keyof typeof memberBenefits]?.map((benefit, index) => (
                                <div key={index} className="flex items-center text-left">
                                  <i className="ri-check-line text-teal-500 text-xs mr-2"></i>
                                  <span>{benefit}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  )}
                </div>

                {/* 优惠券选择 */}
                <div className="bg-yellow-50 rounded-2xl p-6 mb-6 border border-yellow-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <i className="ri-coupon-line text-yellow-500 mr-2"></i>
                    优惠券选择
                  </h3>
                  <div className="grid gap-3">
                    {coupons.map((coupon) => {
                      const isValid = parseFloat(currentPlan?.price?.replace(/,/g, '') || '0') >= 1000;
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
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 价格汇总 */}
                <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {selectedPlan.startsWith('yearly') || selectedPlan.startsWith('quarterly') || selectedPlan.startsWith('monthly') 
                          ? renewalPlans[selectedPlan as keyof typeof renewalPlans]?.name
                          : upgradePlans[selectedPlan as keyof typeof upgradePlans]?.name}
                      </h3>
                      <p className="text-gray-600">
                        {selectedPlan.startsWith('yearly') || selectedPlan.startsWith('quarterly') || selectedPlan.startsWith('monthly') 
                          ? '续费服务' 
                          : '升级服务'}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-teal-600">
                        ¥{calculateDiscountedPrice()}
                      </div>
                      <div className="text-sm text-gray-500">
                        {selectedPlan.startsWith('yearly') || selectedPlan.startsWith('quarterly') || selectedPlan.startsWith('monthly')
                          ? renewalPlans[selectedPlan as keyof typeof renewalPlans]?.period
                          : upgradePlans[selectedPlan as keyof typeof upgradePlans]?.period}
                      </div>
                    </div>
                  </div>
                  
                  {/* 差价计算详情 - 仅在升级时显示 */}
                  {!(selectedPlan.startsWith('yearly') || selectedPlan.startsWith('quarterly') || selectedPlan.startsWith('monthly')) && selectedPlan === 'diamond' && (
                    <div className="bg-white rounded-xl p-4 border border-gray-200">
                      <h4 className="font-semibold text-gray-900 mb-3">差价计算详情</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">新等级费用：</span>
                          <span className="font-medium">¥4,588</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">当前会员剩余价值：</span>
                          <span className="font-medium text-green-600">-¥{calculateRemainingValue().toFixed(0)}</span>
                        </div>
                        <div className="flex justify-between border-t border-gray-200 pt-2">
                          <span className="text-gray-900 font-semibold">应付差额：</span>
                          <span className="font-bold text-teal-600">¥{calculateUpgradeDifference('diamond').toFixed(0)}</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-2">
                          注：剩余价值按剩余有效期比例计算（{Math.ceil((new Date(currentMember.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))}天/{currentMember.totalDays}天 × ¥{currentMember.originalPrice}）
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => navigate('/member-center')}
                  className="px-6 py-3 text-gray-600 hover:text-gray-800 font-medium"
                >
                  返回会员中心
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-8 py-3 bg-teal-500 text-white rounded-xl font-semibold hover:bg-teal-600 transition-colors"
                >
                  继续
                </button>
              </div>
            </div>
          )}

          {/* 步骤 2: 核对信息与支付方式 */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">核对信息与选择支付方式</h2>
              
              <div className="mb-8">
                {/* 服务信息 */}
                <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-6 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {selectedPlan.startsWith('yearly') || selectedPlan.startsWith('quarterly') || selectedPlan.startsWith('monthly') 
                          ? renewalPlans[selectedPlan as keyof typeof renewalPlans]?.name
                          : upgradePlans[selectedPlan as keyof typeof upgradePlans]?.name}
                      </h3>
                      <p className="text-gray-600">
                        {selectedPlan.startsWith('yearly') || selectedPlan.startsWith('quarterly') || selectedPlan.startsWith('monthly') 
                          ? '续费服务' 
                          : '升级服务'}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-teal-600">
                        ¥{calculateDiscountedPrice()}
                      </div>
                      <div className="text-sm text-gray-500">
                        {selectedPlan.startsWith('yearly') || selectedPlan.startsWith('quarterly') || selectedPlan.startsWith('monthly')
                          ? renewalPlans[selectedPlan as keyof typeof renewalPlans]?.period
                          : upgradePlans[selectedPlan as keyof typeof upgradePlans]?.period}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 当前会员信息 */}
                <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">当前会员信息</h3>
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div><span className="text-gray-600">会员等级:</span> <span className="ml-2 font-medium">{currentMember.level}</span></div>
                    <div><span className="text-gray-600">到期时间:</span> <span className="ml-2 font-medium">{currentMember.expiryDate}</span></div>
                    <div><span className="text-gray-600">会员类型:</span> <span className="ml-2 font-medium">{currentMember.type === 'personal' ? '个人会员' : '企业会员'}</span></div>
                  </div>
                </div>

                {/* 支付方式选择 */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">选择支付方式</h3>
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
                  </div>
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
                {/* 服务信息 */}
                <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-6 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {selectedPlan.startsWith('yearly') || selectedPlan.startsWith('quarterly') || selectedPlan.startsWith('monthly') 
                          ? renewalPlans[selectedPlan as keyof typeof renewalPlans]?.name
                          : upgradePlans[selectedPlan as keyof typeof upgradePlans]?.name}
                      </h3>
                      <p className="text-gray-600">
                        {selectedPlan.startsWith('yearly') || selectedPlan.startsWith('quarterly') || selectedPlan.startsWith('monthly') 
                          ? '续费服务' 
                          : '升级服务'}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-teal-600">
                        ¥{calculateDiscountedPrice()}
                      </div>
                      <div className="text-sm text-gray-500">
                        {selectedPlan.startsWith('yearly') || selectedPlan.startsWith('quarterly') || selectedPlan.startsWith('monthly')
                          ? renewalPlans[selectedPlan as keyof typeof renewalPlans]?.period
                          : upgradePlans[selectedPlan as keyof typeof upgradePlans]?.period}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 当前会员信息 */}
                <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">当前会员信息</h3>
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div><span className="text-gray-600">会员等级:</span> <span className="ml-2 font-medium">{currentMember.level}</span></div>
                    <div><span className="text-gray-600">到期时间:</span> <span className="ml-2 font-medium">{currentMember.expiryDate}</span></div>
                    <div><span className="text-gray-600">会员类型:</span> <span className="ml-2 font-medium">{currentMember.type === 'personal' ? '个人会员' : '企业会员'}</span></div>
                  </div>
                </div>

                {/* 支付方式 */}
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
                  </div>
                </div>

                {/* 协议确认 */}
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

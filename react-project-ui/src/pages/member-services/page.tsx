import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

export default function MemberServices() {
  const [selectedTab, setSelectedTab] = useState<'personal' | 'enterprise'>('personal');

  const personalServices = [
    {
      icon: 'ri-search-line',
      title: '船舶信息查询',
      description: '无限次查看全球船舶交易信息，包括详细参数、历史记录等'
    },
    {
      icon: 'ri-bookmark-line',
      title: '收藏与关注',
      description: '收藏感兴趣的船舶，设置关注提醒，第一时间获取更新'
    },
    {
      icon: 'ri-notification-3-line',
      title: '智能推送',
      description: '根据您的偏好，智能推送匹配的船舶信息和市场动态'
    },
    {
      icon: 'ri-file-list-3-line',
      title: '交易记录',
      description: '查看完整的交易历史记录，便于管理和追踪'
    },
    {
      icon: 'ri-customer-service-2-line',
      title: '优先客服',
      description: '享受专属客服通道，快速响应您的咨询和需求'
    },
    {
      icon: 'ri-bar-chart-box-line',
      title: '市场报告',
      description: '每月获取专业市场分析报告，把握行业趋势'
    }
  ];

  const enterpriseServices = [
    {
      icon: 'ri-vip-crown-line',
      title: '全部个人会员权益',
      description: '包含所有个人会员的服务内容，满足企业员工需求'
    },
    {
      icon: 'ri-team-line',
      title: '多账户管理',
      description: '支持创建多个子账户，统一管理企业团队成员'
    },
    {
      icon: 'ri-shield-check-line',
      title: '优先交易权',
      description: '在竞价和招投标中享有优先参与权和特殊通道'
    },
    {
      icon: 'ri-file-shield-2-line',
      title: '专属经纪人',
      description: '配备专业经纪人团队，提供一对一交易咨询服务'
    },
    {
      icon: 'ri-database-2-line',
      title: '数据分析服务',
      description: '提供定制化数据分析报告和市场洞察'
    },
    {
      icon: 'ri-global-line',
      title: '国际业务支持',
      description: '协助处理跨境交易、结算、法律等复杂事务'
    },
    {
      icon: 'ri-calendar-check-line',
      title: '线下活动邀请',
      description: '优先参加行业峰会、交流会等高端商务活动'
    },
    {
      icon: 'ri-advertisement-line',
      title: '品牌推广',
      description: '在平台首页和重要位置展示企业品牌形象'
    }
  ];

  const personalPricing = {
    monthly: { price: '¥299', period: '/月' },
    quarterly: { price: '¥799', period: '/季度', save: '节省 ¥98' },
    yearly: { price: '¥2,999', period: '/年', save: '节省 ¥589', popular: true }
  };

  const enterprisePricing = {
    basic: { 
      name: '基础版', 
      price: '¥9,999', 
      period: '/年',
      users: '5个子账户',
      features: ['全部个人会员权益', '多账户管理', '优先客服']
    },
    professional: { 
      name: '专业版', 
      price: '¥29,999', 
      period: '/年',
      users: '20个子账户',
      features: ['基础版全部权益', '专属经纪人', '数据分析服务', '优先交易权'],
      popular: true
    },
    premium: { 
      name: '旗舰版', 
      price: '面议', 
      period: '',
      users: '无限子账户',
      features: ['专业版全部权益', '国际业务支持', '品牌推广', '定制化服务']
    }
  };

  const enterpriseClients = [
    {
      name: '中国远洋海运集团',
      logo: '/src/static/img/cosco.jpg',
      description: '全球最大的综合航运企业'
    },
    {
      name: '招商局集团',
      logo: '/src/static/img/cosco.jpg',
      description: '中国民族工商业先驱'
    },
    {
      name: '中国船舶集团',
      logo: '/src/static/img/cosco.jpg',
      description: '全球最大的造船集团'
    },
    {
      name: '马士基航运',
      logo: '/src/static/img/cosco.jpg',
      description: '全球领先的集装箱航运公司'
    },
    {
      name: '地中海航运',
      logo: '/src/static/img/cosco.jpg',
      description: '世界第二大集装箱航运公司'
    },
    {
      name: '中远海运能源',
      logo: '/src/static/img/cosco.jpg',
      description: '专业油轮运输企业'
    },
    {
      name: '上海国际港务集团',
      logo: '/src/static/img/cosco.jpg',
      description: '全球最大的集装箱港口运营商'
    },
    {
      name: '中国外运股份',
      logo: '/src/static/img/cosco.jpg',
      description: '综合物流服务提供商'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        {/* Hero Section */}
      <div className="bg-gradient-to-br from-teal-600 via-teal-700 to-teal-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">会员服务</h1>
            <p className="text-xl text-teal-50 mb-8 max-w-3xl mx-auto">
              加入我们的会员体系，享受专业的船舶交易服务，获取更多优质资源和特权
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                <i className="ri-user-line text-2xl"></i>
                <span className="text-lg">10,000+ 个人会员</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                <i className="ri-building-line text-2xl"></i>
                <span className="text-lg">500+ 企业会员</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Selection */}
      <div className="bg-white shadow-sm sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-center space-x-4 py-6">
            <button
              onClick={() => setSelectedTab('personal')}
              className={`flex items-center space-x-2 px-8 py-4 rounded-xl font-semibold text-lg transition-all ${
                selectedTab === 'personal'
                  ? 'bg-teal-500 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <i className="ri-user-line text-2xl"></i>
              <span>个人会员</span>
            </button>
            <button
              onClick={() => setSelectedTab('enterprise')}
              className={`flex items-center space-x-2 px-8 py-4 rounded-xl font-semibold text-lg transition-all ${
                selectedTab === 'enterprise'
                  ? 'bg-teal-500 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <i className="ri-building-line text-2xl"></i>
              <span>企业会员</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 ">
        {/* Personal Member Content */}
        {selectedTab === 'personal' && (
          <div className="space-y-16">
            {/* Services Section */}
            <section>
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">服务内容</h2>
                <p className="text-lg text-gray-600">为个人用户量身定制的专业服务</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {personalServices.map((service, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-teal-200 group"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <i className={`${service.icon} text-3xl text-white`}></i>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Pricing Section */}
            <section className="bg-gradient-to-br from-gray-50 to-teal-50 rounded-3xl p-12">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">服务价格</h2>
                <p className="text-lg text-gray-600">灵活的套餐选择，满足不同需求</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {/* Monthly */}
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">月度会员</h3>
                    <div className="flex items-end justify-center">
                      <span className="text-4xl font-bold text-teal-600">{personalPricing.monthly.price}</span>
                      <span className="text-gray-500 ml-2">{personalPricing.monthly.period}</span>
                    </div>
                  </div>
                  <Link
                    to="/member-activation?type=personal&plan=monthly"
                    className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors block text-center leading-8"
                  >
                    立即开通
                  </Link>
                </div>

                {/* Quarterly */}
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">季度会员</h3>
                    <div className="flex items-end justify-center">
                      <span className="text-4xl font-bold text-teal-600">{personalPricing.quarterly.price}</span>
                      <span className="text-gray-500 ml-2">{personalPricing.quarterly.period}</span>
                    </div>
                    <span className="inline-block mt-2 px-3 py-1 bg-orange-100 text-orange-600 text-sm rounded-full">
                      {personalPricing.quarterly.save}
                    </span>
                  </div>
                  <Link
                    to="/member-activation?type=personal&plan=quarterly"
                    className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors block text-center leading-8"
                  >
                    立即开通
                  </Link>
                </div>

                {/* Yearly - Popular */}
                <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl p-8 shadow-2xl transform scale-105 relative">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      最受欢迎
                    </span>
                  </div>
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-white mb-2">年度会员</h3>
                    <div className="flex items-end justify-center">
                      <span className="text-4xl font-bold text-white">{personalPricing.yearly.price}</span>
                      <span className="text-teal-100 ml-2">{personalPricing.yearly.period}</span>
                    </div>
                    <span className="inline-block mt-2 px-3 py-1 bg-white/20 text-white text-sm rounded-full">
                      {personalPricing.yearly.save}
                    </span>
                  </div>
                  <Link
                    to="/member-activation?type=personal&plan=yearly"
                    className="w-full py-3 bg-white text-teal-600 rounded-xl font-semibold hover:bg-teal-50 transition-colors block text-center leading-8"
                  >
                    立即开通
                  </Link>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Enterprise Member Content */}
        {selectedTab === 'enterprise' && (
          <div className="space-y-16">
            {/* Services Section */}
            <section>
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">服务内容</h2>
                <p className="text-lg text-gray-600">为企业客户提供全方位的专业服务</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {enterpriseServices.map((service, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-teal-200 group"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <i className={`${service.icon} text-2xl text-white`}></i>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Pricing Section */}
            <section className="bg-gradient-to-br from-gray-50 to-teal-50 rounded-3xl p-12">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">服务价格</h2>
                <p className="text-lg text-gray-600">根据企业规模选择合适的套餐</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {/* Basic */}
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{enterprisePricing.basic.name}</h3>
                    <div className="flex items-end justify-center mb-2">
                      <span className="text-4xl font-bold text-teal-600">{enterprisePricing.basic.price}</span>
                      <span className="text-gray-500 ml-2">{enterprisePricing.basic.period}</span>
                    </div>
                    <p className="text-sm text-gray-500">{enterprisePricing.basic.users}</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {enterprisePricing.basic.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <i className="ri-check-line text-teal-500 text-xl mr-2 flex-shrink-0"></i>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
                    联系我们
                  </button>
                </div>

                {/* Professional - Popular */}
                <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl p-8 shadow-2xl transform scale-105 relative">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      推荐
                    </span>
                  </div>
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-white mb-2">{enterprisePricing.professional.name}</h3>
                    <div className="flex items-end justify-center mb-2">
                      <span className="text-4xl font-bold text-white">{enterprisePricing.professional.price}</span>
                      <span className="text-teal-100 ml-2">{enterprisePricing.professional.period}</span>
                    </div>
                    <p className="text-sm text-teal-100">{enterprisePricing.professional.users}</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {enterprisePricing.professional.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <i className="ri-check-line text-white text-xl mr-2 flex-shrink-0"></i>
                        <span className="text-white">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full py-3 bg-white text-teal-600 rounded-xl font-semibold hover:bg-teal-50 transition-colors">
                    联系我们
                  </button>
                </div>

                {/* Premium */}
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{enterprisePricing.premium.name}</h3>
                    <div className="flex items-end justify-center mb-2">
                      <span className="text-4xl font-bold text-teal-600">{enterprisePricing.premium.price}</span>
                    </div>
                    <p className="text-sm text-gray-500">{enterprisePricing.premium.users}</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {enterprisePricing.premium.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <i className="ri-check-line text-teal-500 text-xl mr-2 flex-shrink-0"></i>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
                    联系我们
                  </button>
                </div>
              </div>
            </section>

            {/* Enterprise Clients Section */}
            <section>
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">知名企业会员</h2>
                <p className="text-lg text-gray-600">众多行业领军企业的信赖之选</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {enterpriseClients.map((client, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-teal-200 group"
                  >
                    <div className="aspect-[2/1] bg-gray-50 rounded-xl mb-4 flex items-center justify-center overflow-hidden group-hover:bg-gray-100 transition-colors">
                      <img
                        src={client.logo}
                        alt={client.name}
                        className="max-w-full max-h-full object-contain p-4"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">{client.name}</h3>
                    <p className="text-sm text-gray-600 text-center">{client.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Contact Section */}
        <section className="mt-16 bg-teal-600 rounded-3xl p-12 text-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">联系我们</h2>
              <p className="text-xl text-teal-50">我们的专业团队随时为您服务</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <i className="ri-phone-line text-2xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">客服电话</h3>
                    <p className="text-teal-50 mb-2">工作日 9:00-18:00</p>
                    <a href="tel:400-888-8888" className="text-2xl font-bold hover:text-teal-200 transition-colors">
                      400-888-8888
                    </a>
                    <p className="text-sm text-teal-100 mt-2">企业会员专线：400-999-9999</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <i className="ri-mail-line text-2xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">电子邮箱</h3>
                    <p className="text-teal-50 mb-2">24小时在线服务</p>
                    <a href="mailto:service@shiptrading.com" className="text-xl font-bold hover:text-teal-200 transition-colors break-all">
                      service@shiptrading.com
                    </a>
                    <p className="text-sm text-teal-100 mt-2">企业合作：enterprise@shiptrading.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 text-center">
              <div className="inline-flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-4">
                <i className="ri-wechat-line text-3xl"></i>
                <div className="text-left">
                  <p className="text-sm text-teal-100">微信客服</p>
                  <p className="font-bold">ShipTrading_Service</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center py-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">准备好开始了吗？</h2>
          <p className="text-xl text-gray-600 mb-8">立即加入我们，开启专业的船舶交易之旅</p>
          <div className="flex items-center justify-center space-x-4">
            <Link
              to="/member-center"
              className="px-8 py-4 bg-teal-500 text-white text-lg font-semibold rounded-xl hover:bg-teal-600 transition-colors shadow-lg hover:shadow-xl"
            >
              立即注册
            </Link>
            <button className="px-8 py-4 bg-white text-teal-600 text-lg font-semibold rounded-xl hover:bg-gray-50 transition-colors shadow-lg hover:shadow-xl border-2 border-teal-500">
              了解更多
            </button>
          </div>
        </section>
      </div>
      </main>
      <Footer />
    </div>
  );
}

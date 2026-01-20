import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

export default function ServiceHall() {
  const services = [
    {
      id: 1,
      title: '船舶登记',
      icon: 'ri-file-text-line',
      description: '提供船舶注册登记、变更登记、注销登记等全流程服务',
      image: 'https://readdy.ai/api/search-image?query=ship%20registration%20documents%20and%20certificates%20on%20desk%20professional%20office%20setting%20clean%20background%20maritime%20legal%20services&width=600&height=400&seq=service-registration-001&orientation=landscape',
      features: ['新船登记', '变更登记', '注销登记', '证书办理'],
      providers: ['中国船级社', '国际船舶登记机构', '各国海事局']
    },
    {
      id: 2,
      title: '船舶勘验',
      icon: 'ri-search-eye-line',
      description: '专业的船舶检验服务，确保船舶符合国际标准和安全要求',
      image: 'https://readdy.ai/api/search-image?query=ship%20inspection%20engineer%20checking%20vessel%20equipment%20professional%20maritime%20survey%20clean%20background%20technical%20inspection&width=600&height=400&seq=service-inspection-002&orientation=landscape',
      features: ['入级检验', '年度检验', '特别检验', '损伤检验'],
      providers: ['中国船级社CCS', '劳氏船级社LR', '挪威船级社DNV']
    },
    {
      id: 3,
      title: '船舶融资',
      icon: 'ri-bank-line',
      description: '为船舶购买、建造提供多样化的融资解决方案',
      image: 'https://readdy.ai/api/search-image?query=business%20meeting%20discussing%20ship%20financing%20documents%20and%20contracts%20professional%20office%20setting%20clean%20background%20maritime%20finance&width=600&height=400&seq=service-finance-003&orientation=landscape',
      features: ['船舶抵押贷款', '融资租赁', '银团贷款', '出口信贷'],
      providers: ['国有银行', '商业银行', '金融租赁公司']
    },
    {
      id: 4,
      title: '船舶保险',
      icon: 'ri-shield-check-line',
      description: '全面的船舶保险服务，保障您的航运资产安全',
      image: 'https://readdy.ai/api/search-image?query=insurance%20documents%20and%20ship%20model%20on%20desk%20professional%20office%20setting%20clean%20background%20maritime%20insurance%20services&width=600&height=400&seq=service-insurance-004&orientation=landscape',
      features: ['船舶险', '货物险', '责任险', '战争险'],
      providers: ['中国人保', '中国平安', '国际保赔协会']
    },
    {
      id: 5,
      title: '船级报告',
      icon: 'ri-file-chart-line',
      description: '提供权威的船级报告和技术评估服务',
      image: 'https://readdy.ai/api/search-image?query=technical%20ship%20classification%20reports%20and%20charts%20on%20desk%20professional%20office%20setting%20clean%20background%20maritime%20documentation&width=600&height=400&seq=service-classification-005&orientation=landscape',
      features: ['船级证书', '技术报告', '状况评估', '合规审查'],
      providers: ['各大船级社', '第三方检验机构', '技术咨询公司']
    },
    {
      id: 6,
      title: '船舶评估',
      icon: 'ri-price-tag-3-line',
      description: '专业的船舶价值评估服务，为交易提供参考依据',
      image: 'https://readdy.ai/api/search-image?query=ship%20valuation%20assessment%20documents%20and%20calculator%20professional%20office%20setting%20clean%20background%20maritime%20appraisal&width=600&height=400&seq=service-valuation-006&orientation=landscape',
      features: ['市场价值评估', '残值评估', '租金评估', '损失评估'],
      providers: ['评估机构', '会计师事务所', '专业评估师']
    },
    {
      id: 7,
      title: '跨境结算',
      icon: 'ri-exchange-dollar-line',
      description: '提供便捷的跨境支付和结算服务，支持多币种交易',
      image: 'https://readdy.ai/api/search-image?query=international%20payment%20and%20currency%20exchange%20documents%20professional%20office%20setting%20clean%20background%20cross-border%20settlement&width=600&height=400&seq=service-settlement-007&orientation=landscape',
      features: ['外汇结算', '信用证', '托收', '汇款'],
      providers: ['商业银行', '支付机构', '外汇服务商']
    },
    {
      id: 8,
      title: '进出口代理',
      icon: 'ri-global-line',
      description: '专业的进出口代理服务，简化船舶进出口流程',
      image: 'https://readdy.ai/api/search-image?query=import%20export%20customs%20documents%20and%20stamps%20professional%20office%20setting%20clean%20background%20international%20trade%20services&width=600&height=400&seq=service-import-export-008&orientation=landscape',
      features: ['报关报检', '单证制作', '物流协调', '关税咨询'],
      providers: ['报关行', '货代公司', '贸易代理']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      
      <div className="pt-20">
        <div className="relative py-16 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src="https://readdy.ai/api/search-image?query=professional%20maritime%20services%20ship%20maintenance%20and%20inspection%20at%20port%20teal%20turquoise%20ocean%20industrial%20operations%20wide%20panoramic%20photography&width=1920&height=400&seq=service-hall-header-001&orientation=landscape"
              alt="服务大厅"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 to-teal-800/90"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">服务大厅</h1>
            <p className="text-xl text-white/90">船舶全流程专业服务，一站式解决您的需求</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group">
                <div className="flex flex-col lg:flex-row">
                  <div className="lg:w-2/5 h-64 lg:h-auto relative overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-white/90 backdrop-blur-sm">
                        <i className={`${service.icon} text-3xl text-teal-600`}></i>
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-3/5 p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">服务内容：</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.features.map((feature, idx) => (
                          <span key={idx} className="px-3 py-1 bg-teal-50 text-teal-700 text-xs rounded-full font-medium">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">服务机构：</h4>
                      <div className="space-y-1">
                        {service.providers.map((provider, idx) => (
                          <div key={idx} className="flex items-center text-sm text-gray-600">
                            <i className="ri-check-line text-teal-600 mr-2"></i>
                            <span>{provider}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button className="w-full bg-teal-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap">
                      了解详情
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">需要定制化服务？</h2>
            <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
              我们的专业团队随时为您提供一对一咨询服务
            </p>
            <button className="bg-white text-teal-600 px-8 py-3 rounded-lg text-base font-semibold hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap">
              <i className="ri-customer-service-line mr-2"></i>
              联系客服
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}

import { useState } from 'react';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

export default function TradeHall() {
  const [activeTab, setActiveTab] = useState('bidding');

  const tabs = [
    { id: 'bidding', name: '招投标', icon: 'ri-file-list-3-line', count: 45 },
    { id: 'auction', name: '竞价', icon: 'ri-auction-line', count: 28 },
    { id: 'state-assets', name: '国资处理', icon: 'ri-government-line', count: 12 },
    { id: 'broker', name: '经纪人撮合', icon: 'ri-user-star-line', count: 67 }
  ];

  const biddingProjects = [
    {
      id: 1,
      title: '散货船采购项目 - 82000DWT',
      type: '新船',
      buyer: '某大型航运集团',
      deadline: '2024-02-15',
      budget: '3500万美元',
      status: '进行中',
      participants: 8,
      image: 'https://readdy.ai/api/search-image?query=modern%20bulk%20carrier%20ship%20blueprint%20technical%20drawing%20simple%20clean%20background%20professional%20maritime%20design&width=400&height=300&seq=bid-bulk-001&orientation=landscape',
      requirements: ['载重82000DWT', '2024年交付', '符合IMO标准']
    },
    {
      id: 2,
      title: '集装箱船队采购 - 5艘',
      type: '新船',
      buyer: '国际物流公司',
      deadline: '2024-02-20',
      budget: '面议',
      status: '进行中',
      participants: 12,
      image: 'https://readdy.ai/api/search-image?query=container%20ship%20fleet%20technical%20drawing%20simple%20clean%20background%20professional%20maritime%20design%20modern%20vessels&width=400&height=300&seq=bid-container-002&orientation=landscape',
      requirements: ['15000TEU级别', '环保型设计', '批量采购']
    },
    {
      id: 3,
      title: '二手油轮采购',
      type: '二手船',
      buyer: '石油运输公司',
      deadline: '2024-02-10',
      budget: '2800万美元',
      status: '即将截止',
      participants: 5,
      image: 'https://readdy.ai/api/search-image?query=oil%20tanker%20ship%20technical%20drawing%20simple%20clean%20background%20professional%20maritime%20design%20vessel%20blueprint&width=400&height=300&seq=bid-tanker-003&orientation=landscape',
      requirements: ['115000DWT', '船龄10年内', '状况良好']
    }
  ];

  const auctionItems = [
    {
      id: 1,
      title: 'MV OCEAN PRIDE - 散货船',
      currentBid: '2,850万美元',
      startPrice: '2,500万美元',
      endTime: '2小时30分',
      bidders: 15,
      image: 'https://readdy.ai/api/search-image?query=bulk%20carrier%20cargo%20ship%20on%20ocean%20simple%20clean%20background%20professional%20maritime%20photography%20auction%20item&width=400&height=300&seq=auction-bulk-001&orientation=landscape',
      specs: ['82000DWT', '2016年建造', '状况优良']
    },
    {
      id: 2,
      title: 'MT ENERGY STAR - 油轮',
      currentBid: '3,200万美元',
      startPrice: '2,800万美元',
      endTime: '5小时15分',
      bidders: 22,
      image: 'https://readdy.ai/api/search-image?query=oil%20tanker%20ship%20sailing%20on%20ocean%20simple%20clean%20background%20professional%20maritime%20photography%20auction%20item&width=400&height=300&seq=auction-tanker-002&orientation=landscape',
      specs: ['115000DWT', '2018年建造', '双壳设计']
    },
    {
      id: 3,
      title: 'MV PACIFIC TRADER - 多用途船',
      currentBid: '1,450万美元',
      startPrice: '1,200万美元',
      endTime: '1天8小时',
      bidders: 9,
      image: 'https://readdy.ai/api/search-image?query=multipurpose%20cargo%20ship%20with%20cranes%20simple%20clean%20background%20professional%20maritime%20photography%20auction%20item&width=400&height=300&seq=auction-multi-003&orientation=landscape',
      specs: ['12500DWT', '2015年建造', '配备吊机']
    }
  ];

  const stateAssets = [
    {
      id: 1,
      title: '国有企业船舶资产处置 - 散货船',
      organization: '某国有航运企业',
      assessmentPrice: '2,200万美元',
      deadline: '2024-02-25',
      status: '公示中',
      image: 'https://readdy.ai/api/search-image?query=bulk%20carrier%20ship%20official%20document%20style%20simple%20clean%20background%20professional%20maritime%20photography&width=400&height=300&seq=state-bulk-001&orientation=landscape',
      details: ['75000DWT', '2014年建造', '资产评估完成']
    },
    {
      id: 2,
      title: '国资委船舶拍卖 - 集装箱船',
      organization: '国资委指定机构',
      assessmentPrice: '4,500万美元',
      deadline: '2024-03-01',
      status: '报名中',
      image: 'https://readdy.ai/api/search-image?query=container%20ship%20official%20document%20style%20simple%20clean%20background%20professional%20maritime%20photography&width=400&height=300&seq=state-container-002&orientation=landscape',
      details: ['8500TEU', '2017年建造', '手续齐全']
    }
  ];

  const brokerDeals = [
    {
      id: 1,
      broker: '张经纪人',
      rating: 4.9,
      deals: 156,
      title: '优质散货船推荐 - 82000DWT',
      price: '面议',
      commission: '1.5%',
      image: 'https://readdy.ai/api/search-image?query=bulk%20carrier%20ship%20professional%20maritime%20photography%20simple%20clean%20background%20broker%20recommended&width=400&height=300&seq=broker-bulk-001&orientation=landscape',
      highlights: ['船况优良', '价格合理', '可立即交付']
    },
    {
      id: 2,
      broker: '李经纪人',
      rating: 4.8,
      deals: 203,
      title: '二手油轮急售 - 115000DWT',
      price: '2,680万美元',
      commission: '1.8%',
      image: 'https://readdy.ai/api/search-image?query=oil%20tanker%20ship%20professional%20maritime%20photography%20simple%20clean%20background%20broker%20recommended&width=400&height=300&seq=broker-tanker-002&orientation=landscape',
      highlights: ['船东急售', '价格优惠', '手续齐全']
    },
    {
      id: 3,
      broker: '王经纪人',
      rating: 4.7,
      deals: 128,
      title: 'LNG船舶出售 - 174000m³',
      price: '面议',
      commission: '2.0%',
      image: 'https://readdy.ai/api/search-image?query=LNG%20carrier%20ship%20with%20spherical%20tanks%20professional%20maritime%20photography%20simple%20clean%20background%20broker%20recommended&width=400&height=300&seq=broker-lng-003&orientation=landscape',
      highlights: ['最新技术', '环保高效', '长期租约']
    }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'bidding':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {biddingProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 h-64 md:h-auto relative overflow-hidden">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover object-top" />
                    <div className="absolute top-4 left-4 bg-teal-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {project.type}
                    </div>
                  </div>
                  <div className="md:w-3/5 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900">{project.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        project.status === '即将截止' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <i className="ri-building-line text-teal-600 mr-2 w-4 h-4 flex items-center justify-center"></i>
                        <span>采购方: {project.buyer}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <i className="ri-calendar-line text-teal-600 mr-2 w-4 h-4 flex items-center justify-center"></i>
                        <span>截止日期: {project.deadline}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <i className="ri-money-dollar-circle-line text-teal-600 mr-2 w-4 h-4 flex items-center justify-center"></i>
                        <span>预算: {project.budget}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <i className="ri-team-line text-teal-600 mr-2 w-4 h-4 flex items-center justify-center"></i>
                        <span>已有 {project.participants} 家企业参与</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.requirements.map((req, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          {req}
                        </span>
                      ))}
                    </div>
                    <button className="w-full bg-teal-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap">
                      查看详情并投标
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'auction':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {auctionItems.map((item) => (
              <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer">
                <div className="relative h-56 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover object-top" />
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold animate-pulse">
                    竞价中
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
                  <div className="space-y-2 mb-4">
                    {item.specs.map((spec, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-600">
                        <i className="ri-check-line text-teal-600 mr-2"></i>
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">当前出价</span>
                      <span className="text-xl font-bold text-teal-600">{item.currentBid}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>起拍价: {item.startPrice}</span>
                      <span>{item.bidders} 人出价</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-4 text-sm">
                    <span className="text-gray-600">剩余时间</span>
                    <span className="text-red-600 font-semibold">{item.endTime}</span>
                  </div>
                  <button className="w-full bg-teal-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap">
                    立即出价
                  </button>
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'state-assets':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {stateAssets.map((asset) => (
              <div key={asset.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 h-64 md:h-auto relative overflow-hidden">
                    <img src={asset.image} alt={asset.title} className="w-full h-full object-cover object-top" />
                    <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      国资处理
                    </div>
                  </div>
                  <div className="md:w-3/5 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900">{asset.title}</h3>
                      <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-semibold">
                        {asset.status}
                      </span>
                    </div>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <i className="ri-government-line text-teal-600 mr-2 w-4 h-4 flex items-center justify-center"></i>
                        <span>{asset.organization}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <i className="ri-price-tag-3-line text-teal-600 mr-2 w-4 h-4 flex items-center justify-center"></i>
                        <span>评估价: {asset.assessmentPrice}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <i className="ri-calendar-line text-teal-600 mr-2 w-4 h-4 flex items-center justify-center"></i>
                        <span>截止日期: {asset.deadline}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {asset.details.map((detail, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          {detail}
                        </span>
                      ))}
                    </div>
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                      <div className="flex items-start">
                        <i className="ri-information-line text-yellow-600 mr-2 mt-0.5"></i>
                        <p className="text-xs text-yellow-800">
                          国有资产处置需符合相关法律法规，请仔细阅读公告要求
                        </p>
                      </div>
                    </div>
                    <button className="w-full bg-teal-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap">
                      查看公告详情
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'broker':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {brokerDeals.map((deal) => (
              <div key={deal.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer">
                <div className="relative h-56 overflow-hidden">
                  <img src={deal.image} alt={deal.title} className="w-full h-full object-cover object-top" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-100 mr-3">
                        <i className="ri-user-star-line text-2xl text-teal-600"></i>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{deal.broker}</div>
                        <div className="flex items-center text-sm text-gray-600">
                          <i className="ri-star-fill text-yellow-400 mr-1"></i>
                          <span>{deal.rating} · {deal.deals}笔成交</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{deal.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {deal.highlights.map((highlight, idx) => (
                      <span key={idx} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded font-medium">
                        {highlight}
                      </span>
                    ))}
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">价格</span>
                      <span className="text-xl font-bold text-teal-600">{deal.price}</span>
                    </div>
                    <div className="text-xs text-gray-500">
                      佣金比例: {deal.commission}
                    </div>
                  </div>
                  <button className="w-full bg-teal-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap">
                    联系经纪人
                  </button>
                </div>
              </div>
            ))}
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      
      <div className="pt-20">
        <div className="relative py-16 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src="https://readdy.ai/api/search-image?query=business%20handshake%20with%20shipping%20port%20and%20cargo%20ships%20in%20background%20teal%20turquoise%20ocean%20professional%20maritime%20trade%20photography%20wide%20panoramic&width=1920&height=400&seq=trade-hall-header-001&orientation=landscape"
              alt="交易大厅"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 to-teal-800/90"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">交易大厅</h1>
            <p className="text-xl text-white/90">新船、二手船交易，多种交易方式满足您的需求</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-wrap gap-4 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-teal-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <i className={`${tab.icon} text-lg`}></i>
                <span>{tab.name}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id ? 'bg-white/20' : 'bg-gray-100'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {renderContent()}
        </div>
      </div>

    </div>
  );
}

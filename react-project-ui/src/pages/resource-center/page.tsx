import { useState } from 'react';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

export default function ResourceCenter() {
  const [activeCategory, setActiveCategory] = useState('regulations');

  const categories = [
    { id: 'regulations', name: '法律法规', icon: 'ri-book-line' },
    { id: 'indices', name: '市场指数', icon: 'ri-line-chart-line' },
    { id: 'reports', name: '行业报告', icon: 'ri-file-chart-line' },
    { id: 'news', name: '资讯动态', icon: 'ri-newspaper-line' }
  ];

  const regulations = [
    {
      id: 1,
      title: '国际海事组织(IMO)最新规定',
      category: '国际法规',
      date: '2024-01-15',
      views: 1250,
      downloads: 320,
      summary: 'IMO关于船舶温室气体减排的最新规定和实施细则',
      tags: ['环保', 'IMO', '减排']
    },
    {
      id: 2,
      title: '中国船舶登记管理办法',
      category: '国内法规',
      date: '2024-01-10',
      views: 2100,
      downloads: 580,
      summary: '最新修订的船舶登记管理办法及实施细则',
      tags: ['登记', '国内', '管理']
    },
    {
      id: 3,
      title: '船舶交易税收政策解读',
      category: '税务法规',
      date: '2024-01-05',
      views: 1800,
      downloads: 450,
      summary: '船舶买卖交易中涉及的税收政策及优惠措施',
      tags: ['税收', '交易', '政策']
    },
    {
      id: 4,
      title: '国际船舶安全管理规则(ISM)',
      category: '安全规范',
      date: '2023-12-28',
      views: 1650,
      downloads: 390,
      summary: 'ISM规则的详细解读和实施指南',
      tags: ['安全', '管理', 'ISM']
    }
  ];

  const indices = [
    {
      id: 1,
      name: '波罗的海干散货指数(BDI)',
      value: '1,856',
      change: '+2.3%',
      trend: 'up',
      description: '反映国际干散货运输市场的综合指数',
      chart: 'https://readdy.ai/api/search-image?query=stock%20market%20chart%20showing%20upward%20trend%20line%20graph%20clean%20background%20professional%20financial%20data%20visualization&width=800&height=300&seq=chart-bdi-001&orientation=landscape'
    },
    {
      id: 2,
      name: '克拉克森新造船价格指数',
      value: '152.8',
      change: '+1.5%',
      trend: 'up',
      description: '全球新造船价格的权威指数',
      chart: 'https://readdy.ai/api/search-image?query=financial%20chart%20showing%20steady%20growth%20trend%20clean%20background%20professional%20data%20visualization&width=800&height=300&seq=chart-clarkson-002&orientation=landscape'
    },
    {
      id: 3,
      name: '二手船价格指数',
      value: '128.5',
      change: '-0.8%',
      trend: 'down',
      description: '二手船市场价格变动指数',
      chart: 'https://readdy.ai/api/search-image?query=stock%20chart%20showing%20slight%20decline%20trend%20clean%20background%20professional%20financial%20visualization&width=800&height=300&seq=chart-secondhand-003&orientation=landscape'
    }
  ];

  const reports = [
    {
      id: 1,
      title: '2024年全球航运市场展望',
      publisher: '国际航运研究院',
      date: '2024-01-20',
      pages: 85,
      price: '免费',
      cover: 'https://readdy.ai/api/search-image?query=professional%20business%20report%20cover%20design%20with%20ship%20silhouette%20clean%20modern%20layout%20maritime%20industry%20theme&width=400&height=500&seq=report-outlook-001&orientation=portrait',
      summary: '深度分析2024年全球航运市场趋势、机遇与挑战'
    },
    {
      id: 2,
      title: '散货船市场季度报告',
      publisher: '克拉克森研究',
      date: '2024-01-15',
      pages: 62,
      price: '¥299',
      cover: 'https://readdy.ai/api/search-image?query=professional%20quarterly%20report%20cover%20with%20bulk%20carrier%20image%20clean%20modern%20design%20maritime%20theme&width=400&height=500&seq=report-bulk-002&orientation=portrait',
      summary: '2023年第四季度散货船市场详细分析报告'
    },
    {
      id: 3,
      title: '集装箱船运力分析报告',
      publisher: '德路里咨询',
      date: '2024-01-10',
      pages: 78,
      price: '¥399',
      cover: 'https://readdy.ai/api/search-image?query=professional%20analysis%20report%20cover%20with%20container%20ship%20clean%20modern%20layout%20maritime%20industry&width=400&height=500&seq=report-container-003&orientation=portrait',
      summary: '全球集装箱船运力供需分析及未来预测'
    }
  ];

  const news = [
    {
      id: 1,
      title: '全球最大集装箱船成功交付',
      source: '航运新闻',
      date: '2024-01-25',
      image: 'https://readdy.ai/api/search-image?query=large%20container%20ship%20delivery%20ceremony%20at%20shipyard%20professional%20maritime%20news%20photography%20clean%20background&width=600&height=400&seq=news-delivery-001&orientation=landscape',
      summary: '一艘载箱量达24,000 TEU的超大型集装箱船在韩国成功交付，刷新世界纪录'
    },
    {
      id: 2,
      title: 'IMO通过新的碳减排目标',
      source: '国际海事组织',
      date: '2024-01-22',
      image: 'https://readdy.ai/api/search-image?query=IMO%20international%20maritime%20organization%20meeting%20conference%20room%20professional%20news%20photography%20clean%20background&width=600&height=400&seq=news-imo-002&orientation=landscape',
      summary: 'IMO海上环境保护委员会通过了更严格的船舶碳减排目标'
    },
    {
      id: 3,
      title: '中国船舶工业订单量创新高',
      source: '中国船舶报',
      date: '2024-01-20',
      image: 'https://readdy.ai/api/search-image?query=modern%20shipyard%20with%20ships%20under%20construction%20aerial%20view%20professional%20news%20photography%20clean%20background&width=600&height=400&seq=news-orders-003&orientation=landscape',
      summary: '2023年中国船舶工业新接订单量同比增长56.4%，继续保持全球领先'
    },
    {
      id: 4,
      title: '散货船运费指数大幅上涨',
      source: '波罗的海交易所',
      date: '2024-01-18',
      image: 'https://readdy.ai/api/search-image?query=bulk%20carrier%20ship%20at%20port%20loading%20cargo%20professional%20maritime%20news%20photography%20clean%20background&width=600&height=400&seq=news-freight-004&orientation=landscape',
      summary: 'BDI指数单日上涨超过100点，创近期新高'
    }
  ];

  const renderContent = () => {
    switch (activeCategory) {
      case 'regulations':
        return (
          <div className="space-y-6">
            {regulations.map((reg) => (
              <div key={reg.id} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all cursor-pointer">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{reg.title}</h3>
                      <span className="px-3 py-1 bg-teal-100 text-teal-700 text-xs rounded-full font-medium">
                        {reg.category}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">{reg.summary}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {reg.tags.map((tag, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center space-x-6 text-sm text-gray-500">
                      <span className="flex items-center">
                        <i className="ri-calendar-line mr-1"></i>
                        {reg.date}
                      </span>
                      <span className="flex items-center">
                        <i className="ri-eye-line mr-1"></i>
                        {reg.views} 浏览
                      </span>
                      <span className="flex items-center">
                        <i className="ri-download-line mr-1"></i>
                        {reg.downloads} 下载
                      </span>
                    </div>
                  </div>
                  <button className="ml-4 bg-teal-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap">
                    <i className="ri-download-line mr-1"></i>
                    下载
                  </button>
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'indices':
        return (
          <div className="space-y-8">
            {indices.map((index) => (
              <div key={index.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{index.name}</h3>
                      <p className="text-gray-600">{index.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gray-900 mb-1">{index.value}</div>
                      <div className={`flex items-center justify-end text-sm font-semibold ${
                        index.trend === 'up' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        <i className={`${index.trend === 'up' ? 'ri-arrow-up-line' : 'ri-arrow-down-line'} mr-1`}></i>
                        {index.change}
                      </div>
                    </div>
                  </div>
                  <div className="w-full h-64 rounded-lg overflow-hidden">
                    <img src={index.chart} alt={index.name} className="w-full h-full object-cover object-top" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'reports':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.map((report) => (
              <div key={report.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group">
                <div className="h-80 overflow-hidden">
                  <img
                    src={report.cover}
                    alt={report.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{report.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{report.summary}</p>
                  <div className="space-y-2 mb-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <i className="ri-building-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                      <span>{report.publisher}</span>
                    </div>
                    <div className="flex items-center">
                      <i className="ri-calendar-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                      <span>{report.date}</span>
                    </div>
                    <div className="flex items-center">
                      <i className="ri-file-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                      <span>{report.pages} 页</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-xl font-bold text-teal-600">{report.price}</span>
                    <button className="bg-teal-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap">
                      获取报告
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'news':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {news.map((item) => (
              <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group">
                <div className="h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.summary}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span className="flex items-center">
                      <i className="ri-newspaper-line mr-1"></i>
                      {item.source}
                    </span>
                    <span className="flex items-center">
                      <i className="ri-calendar-line mr-1"></i>
                      {item.date}
                    </span>
                  </div>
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
              src="https://readdy.ai/api/search-image?query=business%20documents%20charts%20and%20maritime%20data%20analysis%20with%20ship%20models%20teal%20turquoise%20theme%20professional%20office%20setting%20wide%20panoramic%20photography&width=1920&height=400&seq=resource-center-header-001&orientation=landscape"
              alt="资源中心"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 to-teal-800/90"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">资源中心</h1>
            <p className="text-xl text-white/90">法律法规、市场指数、行业报告、资讯动态一站式获取</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-wrap gap-4 mb-8">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  activeCategory === category.id
                    ? 'bg-teal-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <i className={`${category.icon} text-lg`}></i>
                <span>{category.name}</span>
              </button>
            ))}
          </div>

          {renderContent()}
        </div>
      </div>

    </div>
  );
}

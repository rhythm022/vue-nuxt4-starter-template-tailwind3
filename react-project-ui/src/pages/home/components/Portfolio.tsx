
import { useState } from 'react';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: '全部案例' },
    { id: 'bulk', name: '散货运输' },
    { id: 'container', name: '集装箱运输' },
    { id: 'tanker', name: '油轮运输' },
    { id: 'special', name: '特种运输' }
  ];

  const portfolios = [
    {
      category: 'bulk',
      title: '铁矿石运输项目',
      client: '某大型钢铁集团',
      description: '为客户提供长期散货船租赁服务，年运输量达500万吨',
      image: 'https://readdy.ai/api/search-image?query=bulk%20carrier%20loading%20iron%20ore%20at%20port%20simple%20clean%20background%20professional%20maritime%20photography%20modern%20vessel%20industrial&width=600&height=400&seq=portfolio-bulk-001&orientation=landscape',
      stats: { volume: '500万吨/年', ships: '8艘', duration: '5年' }
    },
    {
      category: 'container',
      title: '跨太平洋航线',
      client: '国际物流公司',
      description: '提供定期集装箱船服务，连接亚洲与北美主要港口',
      image: 'https://readdy.ai/api/search-image?query=container%20ship%20at%20modern%20port%20terminal%20simple%20clean%20background%20professional%20maritime%20photography%20colorful%20containers&width=600&height=400&seq=portfolio-container-001&orientation=landscape',
      stats: { volume: '15000 TEU', ships: '12艘', duration: '3年' }
    },
    {
      category: 'tanker',
      title: '原油运输合作',
      client: '石油化工企业',
      description: '为客户提供VLCC油轮租赁，确保原油安全高效运输',
      image: 'https://readdy.ai/api/search-image?query=oil%20tanker%20ship%20at%20sea%20during%20sunset%20simple%20clean%20background%20professional%20maritime%20photography%20modern%20vessel&width=600&height=400&seq=portfolio-tanker-001&orientation=landscape',
      stats: { volume: '200万桶', ships: '5艘', duration: '长期' }
    },
    {
      category: 'special',
      title: '重型设备运输',
      client: '工程机械制造商',
      description: '提供多用途船舶，运输大型工程设备至全球各地',
      image: 'https://readdy.ai/api/search-image?query=heavy%20lift%20cargo%20ship%20with%20crane%20loading%20equipment%20simple%20clean%20background%20professional%20maritime%20photography%20modern%20vessel&width=600&height=400&seq=portfolio-special-001&orientation=landscape',
      stats: { volume: '5000吨', ships: '3艘', duration: '2年' }
    },
    {
      category: 'container',
      title: '欧洲航线服务',
      client: '贸易公司',
      description: '提供亚欧航线集装箱运输服务，覆盖主要欧洲港口',
      image: 'https://readdy.ai/api/search-image?query=container%20ship%20sailing%20through%20ocean%20simple%20clean%20background%20professional%20maritime%20photography%20modern%20vessel%20blue%20water&width=600&height=400&seq=portfolio-europe-001&orientation=landscape',
      stats: { volume: '8000 TEU', ships: '6艘', duration: '4年' }
    },
    {
      category: 'bulk',
      title: '煤炭运输项目',
      client: '能源集团',
      description: '为客户提供煤炭运输解决方案，保障能源供应链稳定',
      image: 'https://readdy.ai/api/search-image?query=bulk%20carrier%20ship%20transporting%20coal%20simple%20clean%20background%20professional%20maritime%20photography%20modern%20vessel&width=600&height=400&seq=portfolio-coal-001&orientation=landscape',
      stats: { volume: '300万吨/年', ships: '6艘', duration: '3年' }
    }
  ];

  const filteredPortfolios = activeCategory === 'all' 
    ? portfolios 
    : portfolios.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            案例展示
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            成功服务众多知名企业，积累丰富的项目经验
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === category.id
                  ? 'bg-teal-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPortfolios.map((portfolio, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={portfolio.image}
                  alt={portfolio.title}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {portfolio.title}
                </h3>
                <p className="text-teal-600 text-sm font-medium mb-3">
                  {portfolio.client}
                </p>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {portfolio.description}
                </p>
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-100">
                  <div className="text-center">
                    <div className="text-lg font-bold text-gray-900">{portfolio.stats.volume}</div>
                    <div className="text-xs text-gray-500">运输量</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-gray-900">{portfolio.stats.ships}</div>
                    <div className="text-xs text-gray-500">船舶数</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-gray-900">{portfolio.stats.duration}</div>
                    <div className="text-xs text-gray-500">合作期</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

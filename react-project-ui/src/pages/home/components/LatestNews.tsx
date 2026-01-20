export default function LatestNews() {
  const news = [
    {
      id: 1,
      title: '全球最大集装箱船成功交付',
      summary: '一艘载箱量达24,000 TEU的超大型集装箱船在韩国成功交付',
      date: '2024-01-25',
      category: '行业动态',
      image: 'https://readdy.ai/api/search-image?query=large%20container%20ship%20delivery%20ceremony%20at%20shipyard%20professional%20maritime%20news%20photography%20clean%20background&width=600&height=400&seq=news-latest-delivery-001&orientation=landscape'
    },
    {
      id: 2,
      title: 'IMO通过新的碳减排目标',
      summary: 'IMO海上环境保护委员会通过了更严格的船舶碳减排目标',
      date: '2024-01-22',
      category: '政策法规',
      image: 'https://readdy.ai/api/search-image?query=IMO%20international%20maritime%20organization%20meeting%20conference%20room%20professional%20news%20photography%20clean%20background&width=600&height=400&seq=news-latest-imo-002&orientation=landscape'
    },
    {
      id: 3,
      title: '中国船舶工业订单量创新高',
      summary: '2023年中国船舶工业新接订单量同比增长56.4%',
      date: '2024-01-20',
      category: '市场分析',
      image: 'https://readdy.ai/api/search-image?query=modern%20shipyard%20with%20ships%20under%20construction%20aerial%20view%20professional%20news%20photography%20clean%20background&width=600&height=400&seq=news-latest-orders-003&orientation=landscape'
    }
  ];

  const indices = [
    { name: 'BDI指数', value: '1,856', change: '+2.3%', trend: 'up' },
    { name: '新造船价格指数', value: '152.8', change: '+1.5%', trend: 'up' },
    { name: '二手船价格指数', value: '128.5', change: '-0.8%', trend: 'down' }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 最新资讯 */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  最新资讯
                </h2>
                <p className="text-lg text-gray-600">
                  了解行业最新动态
                </p>
              </div>
              <a
                href="/resource-center"
                className="flex items-center text-teal-600 font-semibold hover:text-teal-700 transition-colors cursor-pointer"
              >
                <span>更多资讯</span>
                <i className="ri-arrow-right-line ml-1"></i>
              </a>
            </div>

            <div className="space-y-6">
              {news.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group flex"
                >
                  <div className="w-64 h-48 flex-shrink-0 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center space-x-3 mb-3">
                        <span className="px-3 py-1 bg-teal-100 text-teal-700 text-xs rounded-full font-medium">
                          {item.category}
                        </span>
                        <span className="text-sm text-gray-500">{item.date}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 line-clamp-2">{item.summary}</p>
                    </div>
                    <div className="flex items-center text-teal-600 font-semibold text-sm mt-4 group-hover:translate-x-2 transition-transform">
                      <span>阅读全文</span>
                      <i className="ri-arrow-right-line ml-1"></i>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 市场指数 */}
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                市场指数
              </h2>
              <p className="text-gray-600">
                实时市场数据
              </p>
            </div>

            <div className="space-y-4">
              {indices.map((index, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-gray-900">{index.name}</h3>
                    <span className={`flex items-center text-sm font-semibold ${
                      index.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      <i className={`${index.trend === 'up' ? 'ri-arrow-up-line' : 'ri-arrow-down-line'} mr-1`}></i>
                      {index.change}
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900">{index.value}</div>
                </div>
              ))}

              <a
                href="/resource-center"
                className="block w-full bg-teal-600 text-white text-center py-3 rounded-xl font-semibold hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                查看更多指数
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

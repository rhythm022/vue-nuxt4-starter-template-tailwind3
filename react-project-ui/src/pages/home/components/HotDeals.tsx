
export default function HotDeals() {
  const deals = [
    {
      type: '招投标',
      title: '散货船采购项目',
      budget: '¥8,500万',
      deadline: '2024-02-15',
      participants: 12,
      icon: 'ri-file-list-3-line',
      status: '进行中',
      shipImage: 'https://readdy.ai/api/search-image?query=large%20bulk%20carrier%20ship%20sailing%20on%20ocean%20side%20view%20professional%20maritime%20photography%20blue%20water&width=600&height=400&seq=bulk-carrier-deal-001&orientation=landscape',
      shipName: '散货船 - 82,000 DWT',
      shipYear: '2018年建造'
    },
    {
      type: '竞价',
      title: '集装箱船竞价交易',
      currentBid: '¥1.2亿',
      timeLeft: '2小时15分',
      bidders: 8,
      icon: 'ri-auction-line',
      status: '热门',
      shipImage: 'https://readdy.ai/api/search-image?query=container%20ship%20loaded%20with%20colorful%20containers%20sailing%20on%20blue%20ocean%20aerial%20view%20professional%20photography&width=600&height=400&seq=container-ship-deal-001&orientation=landscape',
      shipName: '集装箱船 - 4,250 TEU',
      shipYear: '2016年建造'
    },
    {
      type: '经纪人撮合',
      title: '油轮推荐',
      broker: '张经纪',
      rating: 4.9,
      deals: 156,
      icon: 'ri-user-star-line',
      status: '推荐',
      shipImage: 'https://readdy.ai/api/search-image?query=oil%20tanker%20ship%20sailing%20on%20calm%20ocean%20side%20view%20professional%20maritime%20photography%20sunset%20lighting&width=600&height=400&seq=oil-tanker-deal-001&orientation=landscape',
      shipName: '成品油轮 - 45,000 DWT',
      shipYear: '2019年建造'
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">热门交易</h2>
          <p className="text-lg text-gray-600">精选优质交易机会</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {deals.map((deal, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100"
            >
              {/* Ship Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={deal.shipImage}
                  alt={deal.shipName}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-teal-500 text-white text-xs font-medium rounded-full">
                    {deal.status}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-lg font-bold">{deal.shipName}</div>
                  <div className="text-sm text-white/90">{deal.shipYear}</div>
                </div>
              </div>

              {/* Deal Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-blue-50 text-blue-600 text-sm font-medium rounded-lg">
                    {deal.type}
                  </span>
                  <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center">
                    <i className={`${deal.icon} text-xl text-teal-600`}></i>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-teal-600 transition-colors">
                  {deal.title}
                </h3>

                {deal.type === '招投标' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">预算金额</span>
                      <span className="font-semibold text-gray-900">{deal.budget}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">截止日期</span>
                      <span className="font-semibold text-gray-900">{deal.deadline}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">参与企业</span>
                      <span className="font-semibold text-gray-900">{deal.participants}家</span>
                    </div>
                  </div>
                )}

                {deal.type === '竞价' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">当前出价</span>
                      <span className="font-semibold text-teal-600 text-lg">{deal.currentBid}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">剩余时间</span>
                      <span className="font-semibold text-orange-600">{deal.timeLeft}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">出价人数</span>
                      <span className="font-semibold text-gray-900">{deal.bidders}人</span>
                    </div>
                  </div>
                )}

                {deal.type === '经纪人撮合' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">推荐经纪人</span>
                      <span className="font-semibold text-gray-900">{deal.broker}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">经纪人评分</span>
                      <div className="flex items-center">
                        <i className="ri-star-fill text-yellow-400 mr-1"></i>
                        <span className="font-semibold text-gray-900">{deal.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">成交记录</span>
                      <span className="font-semibold text-gray-900">{deal.deals}笔</span>
                    </div>
                  </div>
                )}

                <button className="w-full mt-6 py-3 bg-teal-500 text-white font-medium rounded-lg hover:bg-teal-600 transition-colors whitespace-nowrap">
                  查看详情
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

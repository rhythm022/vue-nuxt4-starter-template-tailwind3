
export default function Stats() {
  const stats = [
    {
      icon: 'ri-ship-line',
      title: '日租挂牌',
      value: '2,668宗',
      unit: '艘',
      trend: '+12%',
      color: 'teal'
    },
    {
      icon: 'ri-user-line',
      title: '注册用户',
      value: '150',
      unit: '万',
      trend: '+8%',
      color: 'blue'
    },
    {
      icon: 'ri-file-list-line',
      title: '交易订单',
      value: '33,480个',
      unit: '笔',
      trend: '+15%',
      color: 'orange'
    },
    {
      icon: 'ri-map-pin-line',
      title: '服务港口',
      value: '278',
      unit: '个',
      trend: '+5%',
      color: 'green'
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer border border-gray-100"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 flex items-center justify-center rounded-lg bg-${stat.color}-100`}>
                  <i className={`${stat.icon} text-2xl text-${stat.color}-600`}></i>
                </div>
                <span className="text-green-600 text-sm font-semibold">{stat.trend}</span>
              </div>
              <h3 className="text-gray-600 text-sm mb-2">{stat.title}</h3>
              <div className="flex items-baseline">
                <span className="text-3xl font-bold text-gray-900">{stat.value}</span>
                <span className="text-gray-500 text-sm ml-1">{stat.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

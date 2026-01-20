
export default function Features() {
  const features = [
    {
      icon: 'ri-ship-2-line',
      title: '船舶服务',
      description: '提供各类船舶租赁、买卖、维修等全方位服务，满足不同客户需求',
      color: 'teal'
    },
    {
      icon: 'ri-file-text-line',
      title: '优质协议',
      description: '标准化合同流程，法律保障完善，确保交易安全可靠',
      color: 'blue'
    },
    {
      icon: 'ri-database-2-line',
      title: '数据服务',
      description: '实时市场数据分析，航运信息查询，助力科学决策',
      color: 'purple'
    },
    {
      icon: 'ri-customer-service-2-line',
      title: '技术支持',
      description: '7×24小时专业客服团队，随时解答您的疑问',
      color: 'orange'
    },
    {
      icon: 'ri-shield-check-line',
      title: '质量保证',
      description: '严格的船舶质量检测标准，确保每一艘船舶符合国际规范',
      color: 'green'
    },
    {
      icon: 'ri-global-line',
      title: '遍及全球代理',
      description: '覆盖全球主要港口，提供本地化专业服务',
      color: 'red'
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            特色服务
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            专业的航运服务平台，为您提供全方位的解决方案
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-gray-50 rounded-xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 cursor-pointer border border-transparent hover:border-teal-100"
            >
              <div className={`w-16 h-16 flex items-center justify-center rounded-xl bg-${feature.color}-100 mb-6 group-hover:scale-110 transition-transform`}>
                <i className={`${feature.icon} text-3xl text-${feature.color}-600`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

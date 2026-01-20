
export default function Services() {
  const services = [
    {
      title: '散货船租赁',
      description: '提供各类散货船租赁服务，包括好望角型、巴拿马型、大灵便型等',
      image: 'https://readdy.ai/api/search-image?query=bulk%20carrier%20cargo%20ship%20on%20ocean%20simple%20clean%20background%20professional%20maritime%20photography%20modern%20vessel&width=600&height=400&seq=service-bulk-001&orientation=landscape',
      specs: ['载重: 50,000-200,000 DWT', '航速: 14-16节', '全球航线']
    },
    {
      title: '集装箱船租赁',
      description: '各类集装箱船舶租赁，满足不同规模的货运需求',
      image: 'https://readdy.ai/api/search-image?query=container%20ship%20with%20colorful%20containers%20on%20calm%20ocean%20simple%20clean%20background%20professional%20maritime%20photography%20modern%20vessel&width=600&height=400&seq=service-container-001&orientation=landscape',
      specs: ['容量: 1,000-20,000 TEU', '航速: 18-25节', '定期航线']
    },
    {
      title: '油轮租赁',
      description: '专业的油轮租赁服务，包括原油轮、成品油轮等',
      image: 'https://readdy.ai/api/search-image?query=oil%20tanker%20ship%20sailing%20on%20ocean%20simple%20clean%20background%20professional%20maritime%20photography%20modern%20vessel&width=600&height=400&seq=service-tanker-001&orientation=landscape',
      specs: ['载重: 30,000-300,000 DWT', '双壳设计', '安全认证']
    },
    {
      title: 'LNG运输船',
      description: '液化天然气运输船租赁，配备先进的系统',
      image: 'https://readdy.ai/api/search-image?query=LNG%20carrier%20ship%20with%20spherical%20tanks%20on%20ocean%20simple%20clean%20background%20professional%20maritime%20photography%20modern%20vessel&width=600&height=400&seq=service-lng-001&orientation=landscape',
      specs: ['容量: 125,000-266,000 m³', '低温储存', '环保高效']
    },
    {
      title: '多用途船',
      description: '灵活的多用途船舶，适合各类特殊货物运输',
      image: 'https://readdy.ai/api/search-image?query=multipurpose%20cargo%20ship%20with%20cranes%20on%20ocean%20simple%20clean%20background%20professional%20maritime%20photography%20modern%20vessel&width=600&height=400&seq=service-multi-001&orientation=landscape',
      specs: ['载重: 5,000-30,000 DWT', '配备吊机', '灵活装卸']
    },
    {
      title: '滚装船',
      description: '专业的滚装船服务，适合汽车及重型设备运输',
      image: 'https://readdy.ai/api/search-image?query=ro-ro%20vehicle%20carrier%20ship%20on%20ocean%20simple%20clean%20background%20professional%20maritime%20photography%20modern%20vessel&width=600&height=400&seq=service-roro-001&orientation=landscape',
      specs: ['车位: 2,000-8,000辆', '多层甲板', '快速装卸']
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            服务项目
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            提供多样化的船舶租赁服务，满足您的各类航运需求
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-100"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-white">
                  {service.title}
                </h3>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <div className="space-y-2 mb-4">
                  {service.specs.map((spec, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-500">
                      <i className="ri-check-line text-teal-600 mr-2"></i>
                      {spec}
                    </div>
                  ))}
                </div>
                <button className="w-full bg-teal-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap">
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

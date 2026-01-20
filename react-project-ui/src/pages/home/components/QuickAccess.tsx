
import { Link } from 'react-router-dom';

export default function QuickAccess() {
  const halls = [
    {
      title: '信息大厅',
      description: '浏览全球在售船舶信息',
      icon: 'ri-ship-line',
      path: '/info-hall',
      image: 'https://readdy.ai/api/search-image?query=modern%20cargo%20ship%20sailing%20on%20blue%20ocean%20aerial%20view%20maritime%20vessel%20professional%20photography%20clean%20composition&width=800&height=600&seq=info-hall-card-001&orientation=landscape'
    },
    {
      title: '交易大厅',
      description: '参与船舶交易与竞价',
      icon: 'ri-auction-line',
      path: '/trade-hall',
      image: 'https://readdy.ai/api/search-image?query=business%20handshake%20with%20shipping%20containers%20in%20background%20maritime%20trade%20deal%20professional%20corporate%20photography&width=800&height=600&seq=trade-hall-card-001&orientation=landscape'
    },
    {
      title: '服务大厅',
      description: '获取专业船舶服务',
      icon: 'ri-customer-service-2-line',
      path: '/service-hall',
      image: 'https://readdy.ai/api/search-image?query=professional%20maritime%20services%20ship%20inspection%20and%20maintenance%20port%20operations%20industrial%20photography&width=800&height=600&seq=service-hall-card-001&orientation=landscape'
    },
    {
      title: '资源中心',
      description: '查阅法规与市场资讯',
      icon: 'ri-file-list-3-line',
      path: '/resource-center',
      image: 'https://readdy.ai/api/search-image?query=business%20documents%20and%20charts%20with%20maritime%20theme%20market%20analysis%20professional%20office%20setting&width=800&height=600&seq=resource-center-card-001&orientation=landscape'
    },
  ];

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">快速导航</h2>
          <p className="text-lg text-gray-600">一站式船舶交易服务平台</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {halls.map((hall, index) => (
            <Link
              key={index}
              to={hall.path}
              onClick={handleClick}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={hall.image}
                  alt={hall.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3 border border-white/30">
                    <i className={`${hall.icon} text-3xl text-white`}></i>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                  {hall.title}
                </h3>
                <p className="text-gray-600 text-sm">{hall.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

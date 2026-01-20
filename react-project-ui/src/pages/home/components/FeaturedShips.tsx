import { useNavigate } from 'react-router-dom';

export default function FeaturedShips() {
  const navigate = useNavigate();
  const ships = [
    {
      id: 1,
      name: 'MV OCEAN STAR',
      type: '散货船',
      year: 2018,
      dwt: '82,000',
      price: '面议',
      location: '中国 - 上海',
      image: 'https://readdy.ai/api/search-image?query=modern%20bulk%20carrier%20cargo%20ship%20sailing%20on%20calm%20blue%20ocean%20simple%20clean%20background%20professional%20maritime%20photography%20vessel%20side%20view&width=600&height=400&seq=featured-ship-bulk-001&orientation=landscape',
      status: '热门'
    },
    {
      id: 2,
      name: 'MV PACIFIC GLORY',
      type: '集装箱船',
      year: 2020,
      dwt: '15,000 TEU',
      price: '面议',
      location: '新加坡',
      image: 'https://readdy.ai/api/search-image?query=large%20container%20ship%20with%20colorful%20containers%20sailing%20on%20ocean%20simple%20clean%20background%20professional%20maritime%20photography%20modern%20vessel&width=600&height=400&seq=featured-ship-container-002&orientation=landscape',
      status: '推荐'
    },
    {
      id: 3,
      name: 'MT ENERGY PIONEER',
      type: '油轮',
      year: 2019,
      dwt: '115,000',
      price: '面议',
      location: '阿联酋 - 迪拜',
      image: 'https://readdy.ai/api/search-image?query=oil%20tanker%20ship%20sailing%20on%20blue%20ocean%20simple%20clean%20background%20professional%20maritime%20photography%20modern%20vessel%20side%20view&width=600&height=400&seq=featured-ship-tanker-003&orientation=landscape',
      status: '新上架'
    },
    {
      id: 4,
      name: 'LNG HORIZON',
      type: 'LNG船',
      year: 2021,
      dwt: '174,000 m³',
      price: '面议',
      location: '韩国 - 釜山',
      image: 'https://readdy.ai/api/search-image?query=LNG%20carrier%20ship%20with%20spherical%20tanks%20sailing%20on%20ocean%20simple%20clean%20background%20professional%20maritime%20photography%20modern%20vessel&width=600&height=400&seq=featured-ship-lng-004&orientation=landscape',
      status: '热门'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              精选船舶
            </h2>
            <p className="text-lg text-gray-600">
              为您推荐优质在售船舶
            </p>
          </div>
          <a
            href="/info-hall"
            className="flex items-center text-teal-600 font-semibold hover:text-teal-700 transition-colors cursor-pointer"
          >
            <span>查看全部</span>
            <i className="ri-arrow-right-line ml-1"></i>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ships.map((ship) => (
            <div
              key={ship.id}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={ship.image}
                  alt={ship.name}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-teal-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {ship.status}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 truncate">
                  {ship.name}
                </h3>
                <div className="space-y-1.5 mb-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <i className="ri-ship-line text-teal-600 mr-2 w-4 h-4 flex items-center justify-center"></i>
                    <span>{ship.type} · {ship.year}年</span>
                  </div>
                  <div className="flex items-center">
                    <i className="ri-weight-line text-teal-600 mr-2 w-4 h-4 flex items-center justify-center"></i>
                    <span>{ship.dwt} DWT</span>
                  </div>
                  <div className="flex items-center">
                    <i className="ri-map-pin-line text-teal-600 mr-2 w-4 h-4 flex items-center justify-center"></i>
                    <span className="truncate">{ship.location}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-lg font-bold text-teal-600">{ship.price}</span>
                  <button 
                    onClick={() => navigate(`/trade-hall/ship-detail?id=${ship.id}`)}
                    className="text-sm text-teal-600 font-semibold hover:text-teal-700 cursor-pointer whitespace-nowrap"
                  >
                    查看详情 →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

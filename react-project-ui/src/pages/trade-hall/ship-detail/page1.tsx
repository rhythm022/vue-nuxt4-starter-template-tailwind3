import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../../../components/feature/Navbar';
import Footer from '../../../components/feature/Footer';

// 获取URL参数的函数
const getQueryParam = (key: string, url: string = window.location.href) => {
  const params = new URLSearchParams(new URL(url).search);
  return params.get(key);
};

// 模拟船舶数据 - 与现有页面保持一致的数据结构
const mockShipData = {
  id: 'SS93578',
  name: '718箱集装箱船',
  type: '集装箱船',
  year: 2008,
  dwt: '718 TEU',
  price: '面议',
  location: '中国',
  tag: '平台直营',
  views: 88,
  images: [
    'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    'https://readdy.ai/api/search-image?query=container%20ship%20side%20view%20professional%20maritime%20photography%20clean%20background&width=800&height=600&seq=ship-detail-002&orientation=landscape',
    'https://readdy.ai/api/search-image?query=container%20ship%20deck%20view%20professional%20maritime%20photography%20clean%20background&width=800&height=600&seq=ship-detail-003&orientation=landscape',
    'https://readdy.ai/api/search-image?query=container%20ship%20bridge%20view%20professional%20maritime%20photography%20clean%20background&width=800&height=600&seq=ship-detail-004&orientation=landscape'
  ],
  // 技术参数
  technicalSpecs: {
    length: '128.5米',
    breadth: '22.8米',
    depth: '10.2米',
    draft: '7.8米',
    grossTonnage: '5,800吨',
    netTonnage: '3,200吨',
    engine: 'MAN B&W 6S50MC-C 6缸柴油机',
    power: '7,500马力',
    speed: '12.5节',
    fuelConsumption: '28吨/天',
    crew: '22人'
  },
  // 船舶配置
  configurations: {
    containers: '718 TEU',
    crane: '2台35吨起重机',
    hold: '5个货舱',
    refrigerated: '56个冷藏箱位',
    deck: '全封闭甲板',
    navigation: 'GPS + 雷达 + AIS'
  },
  // 船舶历史
  history: {
    built: '2008年 - 中国某造船厂',
    flag: '中国籍',
    class: 'CCS船级社',
    lastSurvey: '2025年6月',
    lastDryDock: '2024年3月',
    classificationStatus: '正常运营'
  },
  // 证书信息
  certificates: [
    { name: '船舶国籍证书', expiry: '2028-12-31', status: '有效' },
    { name: '船舶检验证书', expiry: '2026-06-30', status: '有效' },
    { name: '船级证书', expiry: '2026-12-31', status: '有效' },
    { name: '安全管理证书', expiry: '2027-03-15', status: '有效' }
  ],
  // 描述信息
  description: '该船为2008年建造的现代化集装箱船，船况良好，维护保养到位。配备先进的导航设备和高效的装卸系统，适合支线集装箱运输业务。船舶各项证书齐全，可立即投入运营。',
  seller: {
    name: '上海海运集团有限公司',
    rating: 4.8,
    deals: 156,
    memberSince: '2020年',
    contactPerson: '张经理',
    phone: '138****8888',
    email: 'zhang@shhy.com'
  }
};

const ShipDetailPage: React.FC = () => {
  const [id, setId] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('overview');
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [modalImageIndex, setModalImageIndex] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const shipId = getQueryParam('id') || getQueryParam('xmid');
    if (shipId) {
      setId(shipId);
      console.log('获取船舶ID:', shipId);
    }
  }, [location.search]);

  // 图片切换
  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === mockShipData.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? mockShipData.images.length - 1 : prev - 1
    );
  };

  // 图片模态框操作
  const openImageModal = (index: number) => {
    setModalImageIndex(index);
    setIsImageModalOpen(true);
  };

  const closeImageModal = () => {
    setIsImageModalOpen(false);
  };

  const nextModalImage = () => {
    setModalImageIndex((prev) => 
      prev === mockShipData.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevModalImage = () => {
    setModalImageIndex((prev) => 
      prev === 0 ? mockShipData.images.length - 1 : prev - 1
    );
  };

  // 仪表盘数据
  const dashboardData = {
    performance: [
      { label: '燃油效率', value: 85, max: 100, color: 'bg-green-500' },
      { label: '维护状态', value: 92, max: 100, color: 'bg-blue-500' },
      { label: '航行稳定性', value: 88, max: 100, color: 'bg-teal-500' },
      { label: '货物适配性', value: 95, max: 100, color: 'bg-purple-500' }
    ],
    market: [
      { label: '同类船舶均价', value: '￥1,200万' },
      { label: '市场价格趋势', value: '↑ 5.2%' },
      { label: '交易热度', value: '高' },
      { label: '投资回报率', value: '8.5%' }
    ]
  };

  // 渲染进度条
  const renderProgressBar = (item: { label: string; value: number; max: number; color: string }) => (
    <div className="mb-4">
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-700">{item.label}</span>
        <span className="font-semibold text-gray-900">{item.value}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className={`${item.color} h-2 rounded-full transition-all duration-500`}
          style={{ width: `${item.value}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
      <Navbar />
      <div className="pt-20 pb-16">
        {/* 面包屑导航 */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <a href="/" className="hover:text-teal-600 transition-colors cursor-pointer">首页</a>
            <i className="ri-arrow-right-s-line"></i>
            <a href="/trade-hall" className="hover:text-teal-600 transition-colors cursor-pointer">交易大厅</a>
            <i className="ri-arrow-right-s-line"></i>
            <span className="text-gray-900">船舶详情</span>
          </nav>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 船舶头部信息 - 卡片式设计 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* 主要信息卡片 */}
            <div className="lg:col-span-2 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <h1 className="text-3xl font-bold text-gray-900">{mockShipData.name}</h1>
                      <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm font-semibold">
                        {mockShipData.tag}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-gray-600">
                      <span className="flex items-center">
                        <i className="ri-ship-line text-teal-600 mr-2"></i>
                        {mockShipData.type}
                      </span>
                      <span className="flex items-center">
                        <i className="ri-calendar-line text-teal-600 mr-2"></i>
                        {mockShipData.year}年建造
                      </span>
                      <span className="flex items-center">
                        <i className="ri-weight-line text-teal-600 mr-2"></i>
                        {mockShipData.dwt}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 lg:mt-0 text-right">
                    <div className="text-sm text-gray-500 mb-1">参考价格</div>
                    <div className="text-3xl font-bold text-teal-600">{mockShipData.price}</div>
                  </div>
                </div>
                
                {/* 图片展示区域 */}
                <div className="relative aspect-video bg-gray-100 rounded-xl overflow-hidden cursor-pointer" onClick={() => openImageModal(currentImageIndex)}>
                  <img
                    src={mockShipData.images[currentImageIndex]}
                    alt={mockShipData.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* 图片放大图标 */}
                  <div className="absolute top-4 right-4 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all cursor-pointer">
                    <i className="ri-fullscreen-line text-lg"></i>
                  </div>
                  
                  {/* 图片导航按钮 */}
                  {mockShipData.images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          prevImage();
                        }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all cursor-pointer"
                      >
                        <i className="ri-arrow-left-s-line text-lg"></i>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          nextImage();
                        }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all cursor-pointer"
                      >
                        <i className="ri-arrow-right-s-line text-lg"></i>
                      </button>
                      
                      {/* 缩略图导航 */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                        {mockShipData.images.map((_, index) => (
                          <button
                            key={index}
                            onClick={(e) => {
                              e.stopPropagation();
                              setCurrentImageIndex(index);
                            }}
                            className={`w-2 h-2 rounded-full transition-all ${
                              index === currentImageIndex 
                                ? 'bg-white w-4' 
                                : 'bg-white/50 hover:bg-white/80'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* 右侧信息卡片组 */}
            <div className="space-y-6">
              {/* 卖家信息 */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4">卖家信息</h3>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mr-3">
                    <i className="ri-store-line text-teal-600"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{mockShipData.seller.name}</div>
                    <div className="flex items-center text-xs text-gray-500">
                      <i className="ri-star-fill text-yellow-400 mr-1"></i>
                      <span>{mockShipData.seller.rating} · {mockShipData.seller.deals}笔交易</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-user-line text-teal-600 mr-2"></i>
                    <span>{mockShipData.seller.contactPerson}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-phone-line text-teal-600 mr-2"></i>
                    <span>{mockShipData.seller.phone}</span>
                  </div>
                </div>
                
                <button className="w-full bg-teal-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors cursor-pointer">
                  <i className="ri-chat-3-line mr-1"></i>
                  立即咨询
                </button>
              </div>

              {/* 市场数据 */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4">市场参考</h3>
                <div className="space-y-3">
                  {dashboardData.market.map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span className="text-gray-600">{item.label}</span>
                      <span className={`font-semibold ${
                        item.value.includes('↑') ? 'text-green-600' : 
                        item.value === '高' ? 'text-orange-600' : 'text-gray-900'
                      }`}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 快捷操作 */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <div className="space-y-2">
                  <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 rounded-lg text-sm font-medium hover:from-orange-600 hover:to-red-600 transition-all cursor-pointer">
                    <i className="ri-heart-line mr-1"></i>
                    收藏
                  </button>
                  <button 
                    onClick={() => navigate('/trade-hall')}
                    className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors cursor-pointer"
                  >
                    <i className="ri-arrow-go-back-line mr-1"></i>
                    返回列表
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 仪表盘和详细信息区域 */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* 左侧导航菜单 */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-md p-4 sticky top-24">
                <h3 className="text-lg font-bold text-gray-900 mb-4">船舶详情</h3>
                <nav className="space-y-1">
                  {[
                    { id: 'overview', name: '概览', icon: 'ri-dashboard-line' },
                    { id: 'performance', name: '性能分析', icon: 'ri-bar-chart-line' },
                    { id: 'specs', name: '技术规格', icon: 'ri-settings-line' },
                    { id: 'config', name: '配置详情', icon: 'ri-apps-line' },
                    { id: 'history', name: '历史记录', icon: 'ri-history-line' },
                    { id: 'certs', name: '证书状态', icon: 'ri-file-shield-2-line' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedCategory(item.id)}
                      className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-all ${
                        selectedCategory === item.id
                          ? 'bg-teal-50 text-teal-700 border-r-2 border-teal-500'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <i className={`${item.icon} mr-3`}></i>
                      <span className="font-medium">{item.name}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* 右侧主要内容 */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-xl shadow-md p-6">
                {/* 概览 */}
                {selectedCategory === 'overview' && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6">船舶概览</h3>
                    <div className="prose max-w-none">
                      <p className="text-gray-700 leading-relaxed mb-6">
                        {mockShipData.description}
                      </p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-lg p-4 text-center">
                          <div className="text-2xl font-bold text-teal-700">{mockShipData.year}</div>
                          <div className="text-sm text-teal-600">建造年份</div>
                        </div>
                        <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-lg p-4 text-center">
                          <div className="text-2xl font-bold text-teal-700">{mockShipData.dwt}</div>
                          <div className="text-sm text-teal-600">载重能力</div>
                        </div>
                        <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-lg p-4 text-center">
                          <div className="text-2xl font-bold text-teal-700">12.5节</div>
                          <div className="text-sm text-teal-600">设计航速</div>
                        </div>
                        <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-lg p-4 text-center">
                          <div className="text-2xl font-bold text-teal-700">{mockShipData.views}</div>
                          <div className="text-sm text-teal-600">浏览次数</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 性能分析 */}
                {selectedCategory === 'performance' && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6">性能分析报告</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-4">综合性能评分</h4>
                        {dashboardData.performance.map(renderProgressBar)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-4">性能优势</h4>
                        <div className="space-y-3">
                          <div className="flex items-start">
                            <i className="ri-check-line text-green-500 mr-2 mt-0.5"></i>
                            <span className="text-gray-700">燃油效率高于同类船舶15%</span>
                          </div>
                          <div className="flex items-start">
                            <i className="ri-check-line text-green-500 mr-2 mt-0.5"></i>
                            <span className="text-gray-700">维护成本低于行业平均20%</span>
                          </div>
                          <div className="flex items-start">
                            <i className="ri-check-line text-green-500 mr-2 mt-0.5"></i>
                            <span className="text-gray-700">航行稳定性评级优秀</span>
                          </div>
                          <div className="flex items-start">
                            <i className="ri-check-line text-green-500 mr-2 mt-0.5"></i>
                            <span className="text-gray-700">货物适配性强，适合多种航线</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 技术规格 */}
                {selectedCategory === 'specs' && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6">技术规格参数</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {Object.entries(mockShipData.technicalSpecs).map(([key, value]) => (
                        <div key={key} className="flex justify-between py-3 border-b border-gray-100 last:border-b-0">
                          <span className="text-gray-600">
                            {key === 'length' && '船长'}
                            {key === 'breadth' && '船宽'}
                            {key === 'depth' && '型深'}
                            {key === 'draft' && '吃水'}
                            {key === 'grossTonnage' && '总吨'}
                            {key === 'netTonnage' && '净吨'}
                            {key === 'engine' && '主机'}
                            {key === 'power' && '功率'}
                            {key === 'speed' && '航速'}
                            {key === 'fuelConsumption' && '油耗'}
                            {key === 'crew' && '船员'}
                          </span>
                          <span className="font-semibold text-gray-900">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 配置详情 */}
                {selectedCategory === 'config' && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6">船舶配置详情</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {Object.entries(mockShipData.configurations).map(([key, value]) => (
                        <div key={key} className="flex justify-between py-3 border-b border-gray-100 last:border-b-0">
                          <span className="text-gray-600">
                            {key === 'containers' && '集装箱容量'}
                            {key === 'crane' && '起重机'}
                            {key === 'hold' && '货舱'}
                            {key === 'refrigerated' && '冷藏箱位'}
                            {key === 'deck' && '甲板'}
                            {key === 'navigation' && '导航设备'}
                          </span>
                          <span className="font-semibold text-gray-900">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 历史记录 */}
                {selectedCategory === 'history' && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6">船舶历史记录</h3>
                    <div className="space-y-4">
                      {Object.entries(mockShipData.history).map(([key, value]) => (
                        <div key={key} className="flex justify-between py-3 border-b border-gray-100 last:border-b-0">
                          <span className="text-gray-600">
                            {key === 'built' && '建造信息'}
                            {key === 'flag' && '船旗国'}
                            {key === 'class' && '船级社'}
                            {key === 'lastSurvey' && '最近检验'}
                            {key === 'lastDryDock' && '最近坞修'}
                            {key === 'classificationStatus' && '船级状态'}
                          </span>
                          <span className="font-semibold text-gray-900">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 证书状态 */}
                {selectedCategory === 'certs' && (
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6">证书状态管理</h3>
                    <div className="space-y-4">
                      {mockShipData.certificates.map((cert, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <div className="font-semibold text-gray-900">{cert.name}</div>
                            <div className="text-sm text-gray-500">有效期至: {cert.expiry}</div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            cert.status === '有效' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {cert.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />

      {/* 图片查看器模态框 */}
      {isImageModalOpen && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={closeImageModal}>
          <div className="relative max-w-6xl max-h-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={closeImageModal}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors cursor-pointer"
            >
              <i className="ri-close-line text-3xl"></i>
            </button>
            
            <div className="relative">
              <img
                src={mockShipData.images[modalImageIndex]}
                alt="船舶大图"
                className="max-w-full max-h-[80vh] object-contain"
              />
              
              {mockShipData.images.length > 1 && (
                <>
                  <button
                    onClick={prevModalImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all cursor-pointer"
                  >
                    <i className="ri-arrow-left-s-line text-2xl"></i>
                  </button>
                  <button
                    onClick={nextModalImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all cursor-pointer"
                  >
                    <i className="ri-arrow-right-s-line text-2xl"></i>
                  </button>
                </>
              )}
            </div>
            
            {/* 缩略图导航 */}
            <div className="flex justify-center mt-4 space-x-2">
              {mockShipData.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setModalImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === modalImageIndex 
                      ? 'bg-white' 
                      : 'bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ShipDetailPage;

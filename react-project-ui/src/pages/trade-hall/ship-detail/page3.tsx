import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Navbar from '../../../components/feature/Navbar';
import Footer from '../../../components/feature/Footer';

export default function ShipDetail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const shipId = searchParams.get('id');
  const [activeTab, setActiveTab] = useState('basic');
  const [showContactModal, setShowContactModal] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  // Mock ship data - in real app, fetch based on shipId
  const shipData = {
    id: shipId || 'SS93578',
    name: '718箱集装箱船',
    type: '集装箱船',
    year: 2008,
    dwt: '718 TEU',
    price: '面议',
    location: '中国 - 上海',
    tag: '平台直营',
    views: 1288,
    favorites: 45,
    status: '在售',
    publishDate: '2025-12-20',
    updateDate: '2026-01-05',
    images: [
      'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
      'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
      'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
      'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    ],
    basicInfo: {
      shipName: '718箱集装箱船',
      imoNumber: 'IMO 9234567',
      mmsiNumber: '413456789',
      callSign: 'BXYZ',
      flag: '中国',
      classification: 'CCS (中国船级社)',
      builder: '江南造船厂',
      buildYear: 2008,
      deliveryDate: '2008-06',
      shipType: '集装箱船',
      subType: '支线集装箱船',
    },
    specifications: {
      length: '99.80 米',
      breadth: '16.40 米',
      depth: '7.50 米',
      draft: '5.80 米',
      dwt: '718 TEU',
      grossTonnage: '4,856 GT',
      netTonnage: '2,456 NT',
      teu: '718 TEU',
      reefer: '40 TEU',
      holds: '2 个货舱',
      hatches: '2 个舱口',
    },
    machinery: {
      mainEngine: 'MAN B&W 6S35MC',
      enginePower: '3,920 kW',
      engineRpm: '167 RPM',
      auxiliaryEngines: '3 x 320 kW',
      boilers: '1 x 废气锅炉',
      propeller: '固定螺距螺旋桨',
      speed: '13.5 节',
      fuelConsumption: '约 18 吨/天 (航行)',
    },
    equipment: {
      cargo: ['2 x 40吨吊机', '冷藏箱插座', '绑扎设备'],
      navigation: ['GPS', '雷达', 'ECDIS电子海图', 'AIS自动识别系统', 'VHF通讯'],
      safety: ['救生艇', '救生筏', '消防系统', 'GMDSS全球海上遇险与安全系统'],
      accommodation: ['船员舱室 20人', '空调系统', '厨房设备', '医疗室'],
    },
    condition: {
      hullCondition: '良好',
      lastDrydock: '2023-08',
      lastSpecialSurvey: '2023-08',
      nextSpecialSurvey: '2028-08',
      classNotation: '有效',
      certificates: [
        '船级证书 (有效至 2028-08)',
        '安全设备证书 (有效至 2027-06)',
        '载重线证书 (有效至 2028-08)',
        '防污染证书 (有效至 2027-12)',
        '船舶保险证书 (有效)',
      ],
      recentMaintenance: [
        '2024-12: 主机大修',
        '2024-10: 舱盖液压系统维护',
        '2024-08: 船体除锈重漆',
        '2024-06: 导航设备升级',
      ],
    },
    seller: {
      type: '船东直售',
      name: '某航运公司',
      contact: '张经理',
      phone: '138****8888',
      email: 'contact@*****.com',
      location: '上海',
      description: '本公司因业务调整，现出售该船舶，船况良好，证书齐全，可随时看船。',
    },
    transaction: {
      priceType: '面议',
      currency: 'USD',
      paymentTerms: '可协商',
      deliveryTime: '签约后 30 天内',
      deliveryLocation: '中国 - 上海港',
      inspectionAllowed: '是',
      inspectionLocation: '船舶当前停泊地',
      deposit: '协商确定',
      commission: '买方佣金 1.25%',
    },
    highlights: [
      '船况良好，维护保养记录完整',
      '证书齐全，可立即投入运营',
      '适合支线集装箱运输',
      '燃油经济性好',
      '船东直售，价格合理',
      '可安排看船验船',
    ],
    notes: [
      '1. 本信息仅供参考，具体以实际船舶为准。',
      '2. 价格不含税费、过户费等相关费用。',
      '3. 买方需自行承担验船费用。',
      '4. 船舶以现状出售，买方需自行核实船况。',
      '5. 最终成交价格以双方协商为准。',
    ],
  };

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const tabs = [
    { id: 'basic', name: '基本信息', icon: 'ri-information-line' },
    { id: 'specs', name: '船舶规格', icon: 'ri-ruler-line' },
    { id: 'machinery', name: '动力系统', icon: 'ri-settings-3-line' },
    { id: 'equipment', name: '设备配置', icon: 'ri-tools-line' },
    { id: 'condition', name: '船况证书', icon: 'ri-file-list-3-line' },
    { id: 'transaction', name: '交易条件', icon: 'ri-hand-coin-line' },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: shipData.name,
        text: `查看这艘${shipData.type} - ${shipData.name}`,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('链接已复制到剪贴板');
    }
  };

  const handleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const handleContact = () => {
    setShowContactModal(true);
  };

  const handleInquiry = () => {
    // In real app, open inquiry form
    alert('询价功能开发中');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      
      <div className="pt-20">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center text-sm text-gray-600">
              <button onClick={() => navigate('/')} className="hover:text-teal-600 transition-colors">
                首页
              </button>
              <i className="ri-arrow-right-s-line mx-2"></i>
              <button onClick={() => navigate('/info-hall')} className="hover:text-teal-600 transition-colors">
                信息大厅
              </button>
              <i className="ri-arrow-right-s-line mx-2"></i>
              <span className="text-gray-900 font-medium">{shipData.name}</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Image Gallery */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="relative h-96 bg-gray-900">
                  <img
                    src={shipData.images[currentImageIndex]}
                    alt={shipData.name}
                    className="w-full h-full object-cover"
                  />
                  {shipData.images.length > 1 && (
                    <>
                      <button
                        onClick={() => setCurrentImageIndex((prev) => (prev - 1 + shipData.images.length) % shipData.images.length)}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all"
                      >
                        <i className="ri-arrow-left-s-line text-2xl"></i>
                      </button>
                      <button
                        onClick={() => setCurrentImageIndex((prev) => (prev + 1) % shipData.images.length)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all"
                      >
                        <i className="ri-arrow-right-s-line text-2xl"></i>
                      </button>
                    </>
                  )}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {shipData.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentImageIndex ? 'bg-white w-8' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2 p-4">
                  {shipData.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`relative h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        index === currentImageIndex ? 'border-teal-600' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <img src={image} alt={`${shipData.name} ${index + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Ship Title and Stats */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        {shipData.tag}
                      </span>
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                        {shipData.status}
                      </span>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{shipData.name}</h1>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>编号: {shipData.id}</span>
                      <span>•</span>
                      <span className="flex items-center">
                        <i className="ri-eye-line mr-1"></i>
                        {shipData.views} 浏览
                      </span>
                      <span>•</span>
                      <span className="flex items-center">
                        <i className="ri-heart-line mr-1"></i>
                        {shipData.favorites} 收藏
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleShare}
                      className="p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                      title="分享"
                    >
                      <i className="ri-share-line text-xl text-gray-700"></i>
                    </button>
                    <button
                      onClick={handleFavorite}
                      className={`p-3 rounded-lg transition-colors ${
                        isFavorite ? 'bg-red-100 hover:bg-red-200' : 'bg-gray-100 hover:bg-gray-200'
                      }`}
                      title="收藏"
                    >
                      <i className={`text-xl ${isFavorite ? 'ri-heart-fill text-red-600' : 'ri-heart-line text-gray-700'}`}></i>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">船舶类型</div>
                    <div className="text-sm font-semibold text-gray-900">{shipData.type}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">建造年份</div>
                    <div className="text-sm font-semibold text-gray-900">{shipData.year}年</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">载重吨位</div>
                    <div className="text-sm font-semibold text-gray-900">{shipData.dwt}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">船舶位置</div>
                    <div className="text-sm font-semibold text-gray-900">{shipData.location}</div>
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <i className="ri-star-line text-teal-600 mr-2"></i>
                  船舶亮点
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {shipData.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start">
                      <i className="ri-check-line text-teal-600 mr-2 mt-0.5 flex-shrink-0"></i>
                      <span className="text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tabs */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="border-b border-gray-200">
                  <div className="flex overflow-x-auto">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-6 py-4 font-semibold whitespace-nowrap transition-all border-b-2 ${
                          activeTab === tab.id
                            ? 'border-teal-600 text-teal-600 bg-teal-50'
                            : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                        }`}
                      >
                        <i className={`${tab.icon} text-lg`}></i>
                        <span>{tab.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6">
                  {/* Basic Info Tab */}
                  {activeTab === 'basic' && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <div className="w-1 h-6 bg-teal-600 mr-3"></div>
                        基本信息
                      </h3>
                      <table className="w-full">
                        <tbody className="divide-y divide-gray-200">
                          {Object.entries(shipData.basicInfo).map(([key, value]) => (
                            <tr key={key}>
                              <td className="py-3 px-4 bg-gray-50 font-semibold text-gray-700 w-1/3">
                                {key === 'shipName' && '船舶名称'}
                                {key === 'imoNumber' && 'IMO编号'}
                                {key === 'mmsiNumber' && 'MMSI编号'}
                                {key === 'callSign' && '呼号'}
                                {key === 'flag' && '船旗'}
                                {key === 'classification' && '船级社'}
                                {key === 'builder' && '建造船厂'}
                                {key === 'buildYear' && '建造年份'}
                                {key === 'deliveryDate' && '交付日期'}
                                {key === 'shipType' && '船舶类型'}
                                {key === 'subType' && '子类型'}
                              </td>
                              <td className="py-3 px-4 text-gray-900">{value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Specifications Tab */}
                  {activeTab === 'specs' && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <div className="w-1 h-6 bg-teal-600 mr-3"></div>
                        船舶规格
                      </h3>
                      <table className="w-full">
                        <tbody className="divide-y divide-gray-200">
                          {Object.entries(shipData.specifications).map(([key, value]) => (
                            <tr key={key}>
                              <td className="py-3 px-4 bg-gray-50 font-semibold text-gray-700 w-1/3">
                                {key === 'length' && '总长'}
                                {key === 'breadth' && '型宽'}
                                {key === 'depth' && '型深'}
                                {key === 'draft' && '吃水'}
                                {key === 'dwt' && '载重吨'}
                                {key === 'grossTonnage' && '总吨位'}
                                {key === 'netTonnage' && '净吨位'}
                                {key === 'teu' && '集装箱容量'}
                                {key === 'reefer' && '冷藏箱容量'}
                                {key === 'holds' && '货舱数量'}
                                {key === 'hatches' && '舱口数量'}
                              </td>
                              <td className="py-3 px-4 text-gray-900">{value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Machinery Tab */}
                  {activeTab === 'machinery' && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <div className="w-1 h-6 bg-teal-600 mr-3"></div>
                        动力系统
                      </h3>
                      <table className="w-full">
                        <tbody className="divide-y divide-gray-200">
                          {Object.entries(shipData.machinery).map(([key, value]) => (
                            <tr key={key}>
                              <td className="py-3 px-4 bg-gray-50 font-semibold text-gray-700 w-1/3">
                                {key === 'mainEngine' && '主机型号'}
                                {key === 'enginePower' && '主机功率'}
                                {key === 'engineRpm' && '主机转速'}
                                {key === 'auxiliaryEngines' && '辅机'}
                                {key === 'boilers' && '锅炉'}
                                {key === 'propeller' && '推进器'}
                                {key === 'speed' && '航速'}
                                {key === 'fuelConsumption' && '燃油消耗'}
                              </td>
                              <td className="py-3 px-4 text-gray-900">{value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Equipment Tab */}
                  {activeTab === 'equipment' && (
                    <div className="space-y-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <div className="w-1 h-6 bg-teal-600 mr-3"></div>
                        设备配置
                      </h3>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          <i className="ri-ship-line text-teal-600 mr-2"></i>
                          货物装卸设备
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {shipData.equipment.cargo.map((item, index) => (
                            <div key={index} className="flex items-center bg-gray-50 px-4 py-2 rounded-lg">
                              <i className="ri-check-line text-teal-600 mr-2"></i>
                              <span className="text-gray-700">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          <i className="ri-navigation-line text-teal-600 mr-2"></i>
                          导航通讯设备
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {shipData.equipment.navigation.map((item, index) => (
                            <div key={index} className="flex items-center bg-gray-50 px-4 py-2 rounded-lg">
                              <i className="ri-check-line text-teal-600 mr-2"></i>
                              <span className="text-gray-700">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          <i className="ri-shield-check-line text-teal-600 mr-2"></i>
                          安全救生设备
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {shipData.equipment.safety.map((item, index) => (
                            <div key={index} className="flex items-center bg-gray-50 px-4 py-2 rounded-lg">
                              <i className="ri-check-line text-teal-600 mr-2"></i>
                              <span className="text-gray-700">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          <i className="ri-home-smile-line text-teal-600 mr-2"></i>
                          生活设施
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {shipData.equipment.accommodation.map((item, index) => (
                            <div key={index} className="flex items-center bg-gray-50 px-4 py-2 rounded-lg">
                              <i className="ri-check-line text-teal-600 mr-2"></i>
                              <span className="text-gray-700">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Condition Tab */}
                  {activeTab === 'condition' && (
                    <div className="space-y-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <div className="w-1 h-6 bg-teal-600 mr-3"></div>
                        船况与证书
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="text-sm text-gray-600 mb-1">船体状况</div>
                          <div className="text-lg font-semibold text-gray-900">{shipData.condition.hullCondition}</div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="text-sm text-gray-600 mb-1">船级符号</div>
                          <div className="text-lg font-semibold text-gray-900">{shipData.condition.classNotation}</div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="text-sm text-gray-600 mb-1">最近坞修</div>
                          <div className="text-lg font-semibold text-gray-900">{shipData.condition.lastDrydock}</div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="text-sm text-gray-600 mb-1">最近特检</div>
                          <div className="text-lg font-semibold text-gray-900">{shipData.condition.lastSpecialSurvey}</div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          <i className="ri-file-list-3-line text-teal-600 mr-2"></i>
                          证书清单
                        </h4>
                        <div className="space-y-2">
                          {shipData.condition.certificates.map((cert, index) => (
                            <div key={index} className="flex items-start bg-green-50 border border-green-200 px-4 py-3 rounded-lg">
                              <i className="ri-checkbox-circle-fill text-green-600 mr-3 mt-0.5"></i>
                              <span className="text-gray-700">{cert}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          <i className="ri-tools-line text-teal-600 mr-2"></i>
                          近期维护记录
                        </h4>
                        <div className="space-y-2">
                          {shipData.condition.recentMaintenance.map((record, index) => (
                            <div key={index} className="flex items-start bg-blue-50 border border-blue-200 px-4 py-3 rounded-lg">
                              <i className="ri-time-line text-blue-600 mr-3 mt-0.5"></i>
                              <span className="text-gray-700">{record}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Transaction Tab */}
                  {activeTab === 'transaction' && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <div className="w-1 h-6 bg-teal-600 mr-3"></div>
                        交易条件
                      </h3>
                      <table className="w-full">
                        <tbody className="divide-y divide-gray-200">
                          {Object.entries(shipData.transaction).map(([key, value]) => (
                            <tr key={key}>
                              <td className="py-3 px-4 bg-gray-50 font-semibold text-gray-700 w-1/3">
                                {key === 'priceType' && '价格类型'}
                                {key === 'currency' && '货币'}
                                {key === 'paymentTerms' && '付款条件'}
                                {key === 'deliveryTime' && '交付时间'}
                                {key === 'deliveryLocation' && '交付地点'}
                                {key === 'inspectionAllowed' && '允许验船'}
                                {key === 'inspectionLocation' && '验船地点'}
                                {key === 'deposit' && '保证金'}
                                {key === 'commission' && '佣金'}
                              </td>
                              <td className="py-3 px-4 text-gray-900">{value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
                        <h4 className="font-semibold text-yellow-900 mb-3 flex items-center">
                          <i className="ri-information-line text-yellow-600 mr-2"></i>
                          重要提示
                        </h4>
                        <div className="space-y-2">
                          {shipData.notes.map((note, index) => (
                            <div key={index} className="text-sm text-yellow-800">
                              {note}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Seller Info */}
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <div className="w-1 h-6 bg-teal-600 mr-3"></div>
                  卖方信息
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">卖方类型</div>
                    <div className="font-semibold text-gray-900">{shipData.seller.type}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">公司名称</div>
                    <div className="font-semibold text-gray-900">{shipData.seller.name}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">所在地</div>
                    <div className="font-semibold text-gray-900">{shipData.seller.location}</div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700">{shipData.seller.description}</p>
                </div>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Price Card */}
                <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl shadow-lg p-6 text-white">
                  <div className="text-sm opacity-90 mb-2">售价</div>
                  <div className="text-4xl font-bold mb-6">{shipData.price}</div>
                  <div className="space-y-3">
                    <button
                      onClick={handleInquiry}
                      className="w-full bg-white text-teal-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-md"
                    >
                      <i className="ri-questionnaire-line mr-2"></i>
                      立即询价
                    </button>
                    <button
                      onClick={handleContact}
                      className="w-full bg-teal-800 text-white py-3 rounded-lg font-semibold hover:bg-teal-900 transition-all"
                    >
                      <i className="ri-phone-line mr-2"></i>
                      联系卖家
                    </button>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="font-bold text-gray-900 mb-4">快速信息</h3>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm">
                      <i className="ri-calendar-line text-teal-600 mr-3 w-5"></i>
                      <div>
                        <div className="text-gray-600">发布时间</div>
                        <div className="font-semibold text-gray-900">{shipData.publishDate}</div>
                      </div>
                    </div>
                    <div className="flex items-center text-sm">
                      <i className="ri-refresh-line text-teal-600 mr-3 w-5"></i>
                      <div>
                        <div className="text-gray-600">更新时间</div>
                        <div className="font-semibold text-gray-900">{shipData.updateDate}</div>
                      </div>
                    </div>
                    <div className="flex items-center text-sm">
                      <i className="ri-map-pin-line text-teal-600 mr-3 w-5"></i>
                      <div>
                        <div className="text-gray-600">船舶位置</div>
                        <div className="font-semibold text-gray-900">{shipData.location}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Safety Tips */}
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                  <h3 className="font-bold text-amber-900 mb-3 flex items-center">
                    <i className="ri-shield-check-line text-amber-600 mr-2"></i>
                    交易安全提示
                  </h3>
                  <ul className="space-y-2 text-sm text-amber-800">
                    <li className="flex items-start">
                      <i className="ri-checkbox-circle-line mr-2 mt-0.5 flex-shrink-0"></i>
                      <span>建议通过平台担保交易</span>
                    </li>
                    <li className="flex items-start">
                      <i className="ri-checkbox-circle-line mr-2 mt-0.5 flex-shrink-0"></i>
                      <span>务必实地验船核实船况</span>
                    </li>
                    <li className="flex items-start">
                      <i className="ri-checkbox-circle-line mr-2 mt-0.5 flex-shrink-0"></i>
                      <span>仔细核对证书文件</span>
                    </li>
                    <li className="flex items-start">
                      <i className="ri-checkbox-circle-line mr-2 mt-0.5 flex-shrink-0"></i>
                      <span>签订正式买卖合同</span>
                    </li>
                    <li className="flex items-start">
                      <i className="ri-checkbox-circle-line mr-2 mt-0.5 flex-shrink-0"></i>
                      <span>谨防低价诈骗陷阱</span>
                    </li>
                  </ul>
                </div>

                {/* Report */}
                <button className="w-full text-gray-600 hover:text-red-600 text-sm py-3 transition-colors flex items-center justify-center">
                  <i className="ri-flag-line mr-2"></i>
                  举报此信息
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 relative">
            <button
              onClick={() => setShowContactModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <i className="ri-close-line text-2xl"></i>
            </button>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-6">联系卖家</h3>
            
            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-600 mb-1">联系人</div>
                <div className="font-semibold text-gray-900">{shipData.seller.contact}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-600 mb-1">联系电话</div>
                <div className="font-semibold text-gray-900 text-lg">{shipData.seller.phone}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-600 mb-1">电子邮箱</div>
                <div className="font-semibold text-gray-900">{shipData.seller.email}</div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-blue-800">
                <i className="ri-information-line mr-2"></i>
                为保护您的权益，建议通过平台消息系统与卖家沟通
              </p>
            </div>

            <button
              onClick={() => setShowContactModal(false)}
              className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition-all"
            >
              我知道了
            </button>
          </div>
        </div>
      )}

    </div>
  );
}


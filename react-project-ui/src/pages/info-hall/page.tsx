import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

export default function InfoHall() {
  const [activeTab, setActiveTab] = useState<'sale' | 'purchase' | 'completed' | 'newbuild'>('sale');
  const [saleSubTab, setSaleSubTab] = useState<'secondhand' | 'newbuild'>('secondhand');
  const [searchQuery, setSearchQuery] = useState('');
  const [isTabSticky, setIsTabSticky] = useState(false);
  const tabRef = useRef<HTMLDivElement>(null);
  const tabOffsetRef = useRef<number>(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (tabRef.current && tabOffsetRef.current === 0) {
        tabOffsetRef.current = tabRef.current.offsetTop;
      }
      
      if (window.scrollY > tabOffsetRef.current - 80) {
        setIsTabSticky(true);
      } else {
        setIsTabSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTabChange = (tab: 'sale' | 'purchase' | 'completed' | 'newbuild') => {
    setActiveTab(tab);
    
    // 如果tab是吸顶状态，滚动到内容区域顶部
    if (isTabSticky && contentRef.current) {
      setTimeout(() => {
        const contentTop = contentRef.current!.offsetTop;
        window.scrollTo({
          top: contentTop - 180, // 180px = 80px(navbar) + 80px(tab height) + 20px(padding)
          behavior: 'smooth'
        });
      }, 50);
    }
  };

  // 二手船舶数据
  const secondhandShips = [
    {
      id: 'SS93578',
      name: '718箱集装箱船',
      type: '集装箱船',
      year: 2008,
      dwt: '718 TEU',
      price: '面议',
      location: '中国',
      tag: '平台直营',
      views: 88,
      image: 'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    },
    {
      id: 'SS93577',
      name: '5200吨散货船',
      type: '散货船',
      year: 2015,
      dwt: '5,200',
      price: '面议',
      location: '中国',
      tag: '平台直营',
      views: 95,
      image: 'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    },
    {
      id: 'SS92294',
      name: '6200吨沥青船',
      type: '沥青船',
      year: 2012,
      dwt: '6,200',
      price: '面议',
      location: '中国',
      tag: '平台直营',
      views: 2579,
      image: 'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    },
    {
      id: 'SS93575',
      name: '2200吨成品油船',
      type: '成品油船',
      year: 2018,
      dwt: '2,200',
      price: '面议',
      location: '中国',
      tag: '平台直营',
      views: 151,
      image: 'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    },
    {
      id: 'SS93573',
      name: '4856吨自卸砂船',
      type: '自卸砂船',
      year: 2016,
      dwt: '4,856',
      price: '面议',
      location: '中国',
      tag: '平台直营',
      views: 176,
      image: 'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    },
    {
      id: 'SS93568',
      name: '10人风电运维船',
      type: '风电运维船',
      year: 2020,
      dwt: 'N/A',
      price: '面议',
      location: '中国',
      tag: '船东',
      views: 192,
      image: 'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    },
  ];

  // 新造船舶数据
  const newbuildShips = [
    {
      id: 'SN1046',
      name: '82000吨散货船',
      type: '散货船',
      year: 2026,
      dwt: '82,000',
      price: '面议',
      location: '中国 - 江苏',
      tag: '在建',
      progress: 65,
      deliveryDate: '2026-Q2',
      image: 'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    },
    {
      id: 'SN1045',
      name: '12000 TEU集装箱船',
      type: '集装箱船',
      year: 2026,
      dwt: '12,000 TEU',
      price: '面议',
      location: '中国 - 上海',
      tag: '在建',
      progress: 45,
      deliveryDate: '2026-Q3',
      image: 'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    },
    {
      id: 'SN1044',
      name: '50000吨成品油船',
      type: '成品油船',
      year: 2027,
      dwt: '50,000',
      price: '面议',
      location: '中国 - 大连',
      tag: '拟建',
      progress: 15,
      deliveryDate: '2027-Q1',
      image: 'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    },
    {
      id: 'SN1043',
      name: '180000 m³ LNG船',
      type: 'LNG船',
      year: 2027,
      dwt: '180,000 m³',
      price: '面议',
      location: '韩国 - 蔚山',
      tag: '拟建',
      progress: 10,
      deliveryDate: '2027-Q4',
      image: 'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    },
  ];

  // 船舶求购数据
  const purchaseRequests = [
    {
      id: 'PQ001',
      type: '散货船',
      dwtRange: '50,000 - 60,000',
      yearRange: '2010-2020',
      budget: '$8M - $12M',
      buyer: '中国买家',
      region: '亚洲',
      publishDate: '2025-12-20',
      status: '求购中',
      requirements: ['船况良好', '单壳或双壳', '有CCS证书'],
    },
    {
      id: 'PQ002',
      type: '集装箱船',
      dwtRange: '1,000 - 2,000 TEU',
      yearRange: '2015-2023',
      budget: '面议',
      buyer: '新加坡买家',
      region: '东南亚',
      publishDate: '2025-12-18',
      status: '求购中',
      requirements: ['适合支线运输', '燃油经济性好', '有ABS或DNV证书'],
    },
    {
      id: 'PQ003',
      type: '成品油船',
      dwtRange: '10,000 - 15,000',
      yearRange: '2012-2022',
      budget: '$15M - $20M',
      buyer: '中东买家',
      region: '中东',
      publishDate: '2025-12-15',
      status: '求购中',
      requirements: ['双壳设计', 'IMO II型', '涂层状况良好'],
    },
    {
      id: 'PQ004',
      type: '多用途船',
      dwtRange: '8,000 - 12,000',
      yearRange: '2008-2018',
      budget: '$6M - $10M',
      buyer: '欧洲买家',
      region: '欧洲',
      publishDate: '2025-12-12',
      status: '求购中',
      requirements: ['配备吊机', '适合项目货运输', '有劳氏证书'],
    },
  ];

  // 成交船舶数据
  const completedDeals = [
    {
      id: 'CD001',
      name: '4560吨成品油船',
      type: '成品油船',
      year: 2015,
      dwt: '4,560',
      price: '$3,200,000',
      buyer: '印度尼西亚买家',
      seller: '中国卖家',
      dealDate: '2025-08',
      listDate: '2025-04',
      image: 'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    },
    {
      id: 'CD002',
      name: '7100吨成品油船',
      type: '成品油船',
      year: 2012,
      dwt: '7,100',
      price: '$2,000,000',
      buyer: '尼日利亚买家',
      seller: '中国卖家',
      dealDate: '2025-11',
      listDate: '2025-08',
      image: 'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    },
    {
      id: 'CD003',
      name: '3120吨化学品船',
      type: '化学品船',
      year: 2018,
      dwt: '3,120',
      price: '$4,600,000',
      buyer: '新加坡买家',
      seller: '中国卖家',
      dealDate: '2025-12',
      listDate: '2025-10',
      image: 'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    },
    {
      id: 'CD004',
      name: '26500吨内贸散货船',
      type: '散货船',
      year: 2016,
      dwt: '26,500',
      price: '¥31,180,000',
      buyer: '中国买家',
      seller: '中国卖家',
      dealDate: '2025-12',
      listDate: '2025-10',
      image: 'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    },
    {
      id: 'CD005',
      name: '5200马力三用拖轮',
      type: '三用拖轮',
      year: 2019,
      dwt: '5,200 HP',
      price: '$5,800,000',
      buyer: '中东买家',
      seller: '中国卖家',
      dealDate: '2025-09',
      listDate: '2025-07',
      image: 'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    },
    {
      id: 'CD006',
      name: '58700吨外贸散货船',
      type: '散货船',
      year: 2010,
      dwt: '58,700',
      price: '$11,700,000',
      buyer: '中国买家',
      seller: '希腊卖家',
      dealDate: '2025-09',
      listDate: '2025-08',
      image: 'https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <div>
        {/* Hero Section */}
        <div className="relative py-20 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://public.readdy.ai/ai/img_res/59fb9d9f32d7ba1305091defad0891bb.jpg"
              alt="信息大厅"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900/95 via-teal-800/90 to-teal-900/95"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white">信息大厅</h1>
              <p className="text-xl md:text-2xl text-white/90">全球船舶交易信息中心 · 透明 · 高效 · 专业</p>
            </div>
            
            {/* Search Bar */}
            <div className="bg-white rounded-2xl p-6 shadow-2xl max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="搜索船名、船型、载重吨、船舶编号..."
                    className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-gray-900"
                  />
                </div>
                <button className="bg-teal-600 text-white px-10 py-4 rounded-xl font-semibold hover:bg-teal-700 transition-all shadow-lg hover:shadow-xl cursor-pointer whitespace-nowrap">
                  <i className="ri-search-line mr-2 text-lg"></i>
                  搜索船舶
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">2,673</div>
                <div className="text-white/80">在售船舶</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">458</div>
                <div className="text-white/80">求购信息</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">1,250+</div>
                <div className="text-white/80">成交记录</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">186</div>
                <div className="text-white/80">在建船舶</div>
              </div>
            </div>
          </div>
        </div>

          {/* Call-to-Action Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 我要卖船 Card */}
            <div className="bg-white rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all cursor-pointer group border-2 border-teal-100 hover:border-teal-300">
              <div className="flex items-start justify-between mb-6">
                <div className="bg-teal-50 p-4 rounded-xl group-hover:bg-teal-100 transition-all">
                  <i className="ri-ship-2-line text-5xl text-teal-600"></i>
                </div>
                <div className="bg-teal-100 px-4 py-2 rounded-full">
                  <span className="text-teal-700 text-sm font-semibold">快速发布</span>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">我要卖船</h3>
              <p className="text-gray-600 text-lg mb-6">发布您的船舶信息，接触全球买家，快速成交</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-gray-700">
                  <i className="ri-check-line text-xl mr-3 bg-teal-100 text-teal-600 rounded-full w-6 h-6 flex items-center justify-center"></i>
                  <span>免费发布船舶信息</span>
                </li>
                <li className="flex items-center text-gray-700">
                  <i className="ri-check-line text-xl mr-3 bg-teal-100 text-teal-600 rounded-full w-6 h-6 flex items-center justify-center"></i>
                  <span>触达34,000+注册买家</span>
                </li>
                <li className="flex items-center text-gray-700">
                  <i className="ri-check-line text-xl mr-3 bg-teal-100 text-teal-600 rounded-full w-6 h-6 flex items-center justify-center"></i>
                  <span>专业交易服务保障</span>
                </li>
              </ul>
              <button className="w-full bg-teal-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-teal-700 transition-all shadow-lg hover:shadow-xl">
                立即发布船舶 <i className="ri-arrow-right-line ml-2"></i>
              </button>
            </div>

            {/* 我要买船 Card */}
            <div className="bg-white rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all cursor-pointer group border-2 border-teal-100 hover:border-teal-300">
              <div className="flex items-start justify-between mb-6">
                <div className="bg-teal-50 p-4 rounded-xl group-hover:bg-teal-100 transition-all">
                  <i className="ri-shopping-cart-2-line text-5xl text-teal-600"></i>
                </div>
                <div className="bg-teal-100 px-4 py-2 rounded-full">
                  <span className="text-teal-700 text-sm font-semibold">精准匹配</span>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-3">我要买船</h3>
              <p className="text-gray-600 text-lg mb-6">发布求购需求，让卖家主动联系您，省时高效</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-gray-700">
                  <i className="ri-check-line text-xl mr-3 bg-teal-100 text-teal-600 rounded-full w-6 h-6 flex items-center justify-center"></i>
                  <span>免费发布求购信息</span>
                </li>
                <li className="flex items-center text-gray-700">
                  <i className="ri-check-line text-xl mr-3 bg-teal-100 text-teal-600 rounded-full w-6 h-6 flex items-center justify-center"></i>
                  <span>智能匹配船舶资源</span>
                </li>
                <li className="flex items-center text-gray-700">
                  <i className="ri-check-line text-xl mr-3 bg-teal-100 text-teal-600 rounded-full w-6 h-6 flex items-center justify-center"></i>
                  <span>多家报价对比选择</span>
                </li>
              </ul>
              <button className="w-full bg-teal-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-teal-700 transition-all shadow-lg hover:shadow-xl">
                发布求购需求 <i className="ri-arrow-right-line ml-2"></i>
              </button>
            </div>
          </div>
        </div>

         {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Tab Navigation */}
          <div ref={tabRef} className="mb-12">
            {/* Placeholder to prevent content jump when tab becomes fixed */}
            {isTabSticky && <div className="h-20"></div>}
            
            <div className={`transition-all duration-300 ${
              isTabSticky 
                ? 'fixed top-20 left-0 right-0 z-40 bg-white/95 backdrop-blur-md shadow-lg py-4' 
                : ''
            }`}>
              <div className="flex flex-wrap gap-3 justify-center max-w-7xl mx-auto px-4">
                <button
                  onClick={() => handleTabChange('sale')}
                  className={`px-8 py-4 rounded-xl font-semibold transition-all cursor-pointer ${
                    activeTab === 'sale'
                      ? 'bg-teal-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
                  }`}
                >
                  <i className="ri-ship-line mr-2"></i>
                  船舶出售
                </button>
                <button
                  onClick={() => handleTabChange('purchase')}
                  className={`px-8 py-4 rounded-xl font-semibold transition-all cursor-pointer ${
                    activeTab === 'purchase'
                      ? 'bg-teal-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
                  }`}
                >
                  <i className="ri-shopping-cart-line mr-2"></i>
                  船舶求购
                </button>
                <button
                  onClick={() => handleTabChange('completed')}
                  className={`px-8 py-4 rounded-xl font-semibold transition-all cursor-pointer ${
                    activeTab === 'completed'
                      ? 'bg-teal-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
                  }`}
                >
                  <i className="ri-check-double-line mr-2"></i>
                  成交船舶
                </button>
                <button
                  onClick={() => handleTabChange('newbuild')}
                  className={`px-8 py-4 rounded-xl font-semibold transition-all cursor-pointer ${
                    activeTab === 'newbuild'
                      ? 'bg-teal-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
                  }`}
                >
                  <i className="ri-hammer-line mr-2"></i>
                  船舶新造
                </button>
              </div>
            </div>
          </div>

          {/* 船舶出售 Tab Content */}
          {activeTab === 'sale' && (
            <div ref={contentRef}>
              {/* Sub Tabs for Sale */}
              <div className="flex gap-3 mb-8">
                <button
                  onClick={() => setSaleSubTab('secondhand')}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all cursor-pointer ${
                    saleSubTab === 'secondhand'
                      ? 'bg-teal-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  二手船舶
                </button>
                <button
                  onClick={() => setSaleSubTab('newbuild')}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all cursor-pointer ${
                    saleSubTab === 'newbuild'
                      ? 'bg-teal-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  新造船舶
                </button>
              </div>

              {/* Secondhand Ships */}
              {saleSubTab === 'secondhand' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">二手船舶</h2>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600">排序：</span>
                      <select className="px-4 py-2 rounded-lg border border-gray-300 text-sm cursor-pointer outline-none bg-white">
                        <option>最新发布</option>
                        <option>浏览量最高</option>
                        <option>船龄由新到旧</option>
                        <option>载重由大到小</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {secondhandShips.map((ship) => (
                      <div key={ship.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all cursor-pointer group">
                        <div className="relative h-56 overflow-hidden">
                          <img
                            src={ship.image}
                            alt={ship.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                            {ship.tag}
                          </div>
                          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-700">
                            <i className="ri-eye-line mr-1"></i>
                            {ship.views}
                          </div>
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                            <div className="text-white font-bold text-xs">{ship.id}</div>
                          </div>
                        </div>
                        <div className="p-6">
                          <h3 className="text-xl font-bold text-gray-900 mb-3">{ship.name}</h3>
                          <div className="space-y-2 mb-4">
                            <div className="flex items-center text-sm text-gray-600">
                              <i className="ri-ship-line text-teal-600 mr-2 w-4"></i>
                              <span>{ship.type} · {ship.year}年建造</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <i className="ri-weight-line text-teal-600 mr-2 w-4"></i>
                              <span>载重: {ship.dwt} DWT</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <i className="ri-map-pin-line text-teal-600 mr-2 w-4"></i>
                              <span>{ship.location}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <div className="text-xl font-bold text-teal-600">{ship.price}</div>
                            <button 
                              onClick={() => navigate(`/trade-hall/ship-detail?id=${ship.id}`)}
                              className="bg-teal-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer"
                            >
                              查看详情
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Newbuild Ships in Sale Tab */}
              {saleSubTab === 'newbuild' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">新造船舶</h2>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600">排序：</span>
                      <select className="px-4 py-2 rounded-lg border border-gray-300 text-sm cursor-pointer outline-none bg-white">
                        <option>最新发布</option>
                        <option>交付时间</option>
                        <option>建造进度</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {newbuildShips.map((ship) => (
                      <div key={ship.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all cursor-pointer group">
                        <div className="relative h-64 overflow-hidden">
                          <img
                            src={ship.image}
                            alt={ship.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute top-4 left-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              ship.tag === '在建' ? 'bg-orange-500 text-white' : 'bg-purple-500 text-white'
                            }`}>
                              {ship.tag}
                            </span>
                          </div>
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                            <div className="text-white font-bold text-xs mb-2">{ship.id}</div>
                            <div className="w-full bg-white/30 rounded-full h-2">
                              <div 
                                className="bg-teal-400 h-2 rounded-full transition-all"
                                style={{ width: `${ship.progress}%` }}
                              ></div>
                            </div>
                            <div className="text-white text-xs mt-1">建造进度: {ship.progress}%</div>
                          </div>
                        </div>
                        <div className="p-6">
                          <h3 className="text-xl font-bold text-gray-900 mb-3">{ship.name}</h3>
                          <div className="space-y-2 mb-4">
                            <div className="flex items-center text-sm text-gray-600">
                              <i className="ri-ship-line text-teal-600 mr-2 w-4"></i>
                              <span>{ship.type} · 预计{ship.year}年交付</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <i className="ri-weight-line text-teal-600 mr-2 w-4"></i>
                              <span>载重: {ship.dwt} DWT</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <i className="ri-map-pin-line text-teal-600 mr-2 w-4"></i>
                              <span>{ship.location}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <i className="ri-calendar-line text-teal-600 mr-2 w-4"></i>
                              <span>交付时间: {ship.deliveryDate}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <div className="text-xl font-bold text-teal-600">{ship.price}</div>
                            <button 
                              onClick={() => navigate(`/trade-hall/ship-detail?id=${ship.id}`)}
                              className="bg-teal-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer"
                            >
                              查看详情
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
               )}
             </div>
           )}

          {/* 船舶求购 Tab Content */}
          {activeTab === 'purchase' && (
            <div ref={contentRef}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">船舶求购信息</h2>
                  <p className="text-gray-600 mt-1">浏览买家需求，精准匹配您的船舶</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-600">排序：</span>
                  <select className="px-4 py-2 rounded-lg border border-gray-300 text-sm cursor-pointer outline-none bg-white">
                    <option>最新发布</option>
                    <option>预算由高到低</option>
                    <option>预算由低到高</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {purchaseRequests.map((request) => (
                  <div key={request.id} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all cursor-pointer border-l-4 border-teal-600">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-xl font-bold text-gray-900">{request.type}</h3>
                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                            {request.status}
                          </span>
                        </div>
                        <div className="text-sm text-gray-500">{request.id} · 发布于 {request.publishDate}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">载重范围</div>
                        <div className="text-sm font-semibold text-gray-900">{request.dwtRange} DWT</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">船龄范围</div>
                        <div className="text-sm font-semibold text-gray-900">{request.yearRange}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">预算范围</div>
                        <div className="text-sm font-semibold text-teal-600">{request.budget}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">目标区域</div>
                        <div className="text-sm font-semibold text-gray-900">{request.region}</div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="text-xs text-gray-500 mb-2">特殊要求</div>
                      <div className="flex flex-wrap gap-2">
                        {request.requirements.map((req, idx) => (
                          <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
                            {req}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center text-sm text-gray-600">
                        <i className="ri-user-line text-teal-600 mr-2"></i>
                        <span>{request.buyer}</span>
                      </div>
                      <button className="bg-teal-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer">
                        我要报价
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 成交船舶 Tab Content */}
          {activeTab === 'completed' && (
            <div ref={contentRef}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">成交船舶</h2>
                  <p className="text-gray-600 mt-1">真实成交案例，价格透明可参考</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-600">排序：</span>
                  <select className="px-4 py-2 rounded-lg border border-gray-300 text-sm cursor-pointer outline-none bg-white">
                    <option>最新成交</option>
                    <option>成交价格由高到低</option>
                    <option>成交价格由低到高</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {completedDeals.map((deal) => (
                  <div key={deal.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group">
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={deal.image}
                        alt={deal.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        已成交
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                        <div className="text-white font-bold text-xs">{deal.id}</div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{deal.name}</h3>
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <i className="ri-ship-line text-teal-600 mr-2 w-4"></i>
                          <span>{deal.type} · {deal.year}年建造</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <i className="ri-weight-line text-teal-600 mr-2 w-4"></i>
                          <span>载重: {deal.dwt} DWT</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <i className="ri-calendar-check-line text-teal-600 mr-2 w-4"></i>
                          <span>成交时间: {deal.dealDate}</span>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 mb-4">
                        <div className="text-xs text-gray-600 mb-1">成交价格</div>
                        <div className="text-2xl font-bold text-green-600">{deal.price}</div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <div className="text-gray-500 mb-1">买家</div>
                          <div className="font-semibold text-gray-900">{deal.buyer}</div>
                        </div>
                        <div>
                          <div className="text-gray-500 mb-1">卖家</div>
                          <div className="font-semibold text-gray-900">{deal.seller}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 船舶新造 Tab Content */}
          {activeTab === 'newbuild' && (
            <div ref={contentRef}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">船舶新造项目</h2>
                  <p className="text-gray-600 mt-1">在建及拟建船舶信息</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-600">筛选：</span>
                  <select className="px-4 py-2 rounded-lg border border-gray-300 text-sm cursor-pointer outline-none bg-white">
                    <option>全部状态</option>
                    <option>在建</option>
                    <option>拟建</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {newbuildShips.map((ship) => (
                  <div key={ship.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all cursor-pointer group">
                    <div className="relative h-72 overflow-hidden">
                      <img
                        src={ship.image}
                        alt={ship.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                          ship.tag === '在建' ? 'bg-orange-500 text-white' : 'bg-purple-500 text-white'
                        }`}>
                          {ship.tag}
                        </span>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                        <div className="text-white font-bold text-sm mb-3">{ship.id}</div>
                        <div className="mb-2">
                          <div className="flex items-center justify-between text-white text-sm mb-1">
                            <span>建造进度</span>
                            <span className="font-bold">{ship.progress}%</span>
                          </div>
                          <div className="w-full bg-white/30 rounded-full h-3">
                            <div 
                              className="bg-gradient-to-r from-teal-400 to-blue-400 h-3 rounded-full transition-all"
                              style={{ width: `${ship.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">{ship.name}</h3>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <div className="text-xs text-gray-500 mb-1">船舶类型</div>
                          <div className="text-sm font-semibold text-gray-900">{ship.type}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500 mb-1">预计交付</div>
                          <div className="text-sm font-semibold text-gray-900">{ship.deliveryDate}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500 mb-1">载重吨位</div>
                          <div className="text-sm font-semibold text-gray-900">{ship.dwt} DWT</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500 mb-1">建造地点</div>
                          <div className="text-sm font-semibold text-gray-900">{ship.location}</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="text-xl font-bold text-teal-600">{ship.price}</div>
                        <button className="bg-teal-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-teal-700 transition-all cursor-pointer">
                          了解详情
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Load More Button */}
          <div className="flex justify-center mt-12">
            <button className="group px-8 py-4 bg-white border-2 border-teal-600 text-teal-600 rounded-xl font-semibold hover:bg-teal-600 hover:text-white transition-all shadow-md hover:shadow-lg cursor-pointer">
              <span>查看更多</span>
              <i className="ri-arrow-down-line ml-2 group-hover:translate-y-1 transition-transform inline-block"></i>
            </button>
          </div>
        </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

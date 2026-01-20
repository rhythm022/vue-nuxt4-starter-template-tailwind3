
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import LoginModal from '../auth/LoginModal';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const { user, logout, isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    // { 
    //   name: '首页', 
    //   path: '/',
    //   icon: 'ri-home-4-line',
    //   subItems: []
    // },
    { 
      name: '信息大厅', 
      path: '/info-hall',
      icon: 'ri-ship-line',
      subItems: [
        { name: '散货船', path: '/info-hall?type=bulk', icon: 'ri-ship-2-line', desc: '浏览全球散货船信息', image: 'https://readdy.ai/api/search-image?query=minimalist%20bulk%20carrier%20ship%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20maritime%20symbol&width=200&height=200&seq=nav-bulk-icon-001&orientation=squarish' },
        { name: '集装箱船', path: '/info-hall?type=container', icon: 'ri-stack-line', desc: '查看集装箱船舶资源', image: 'https://readdy.ai/api/search-image?query=minimalist%20container%20ship%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20maritime%20symbol&width=200&height=200&seq=nav-container-icon-001&orientation=squarish' },
        { name: '油轮', path: '/info-hall?type=tanker', icon: 'ri-oil-line', desc: '油轮交易信息', image: 'https://readdy.ai/api/search-image?query=minimalist%20oil%20tanker%20ship%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20maritime%20symbol&width=200&height=200&seq=nav-tanker-icon-001&orientation=squarish' },
        { name: 'LNG船', path: '/info-hall?type=lng', icon: 'ri-fire-line', desc: 'LNG船舶专区', image: 'https://readdy.ai/api/search-image?query=minimalist%20LNG%20carrier%20ship%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20maritime%20symbol&width=200&height=200&seq=nav-lng-icon-001&orientation=squarish' }
      ]
    },
    // { 
    //   name: '交易大厅', 
    //   path: '/trade-hall',
    //   icon: 'ri-auction-line',
    //   subItems: [
    //     { name: '招投标', path: '/trade-hall?type=bidding', icon: 'ri-file-list-3-line', desc: '参与船舶招投标项目', image: 'https://readdy.ai/api/search-image?query=minimalist%20bidding%20document%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20business%20symbol&width=200&height=200&seq=nav-bidding-icon-001&orientation=squarish' },
    //     { name: '竞价', path: '/trade-hall?type=auction', icon: 'ri-hammer-line', desc: '实时竞价交易', image: 'https://readdy.ai/api/search-image?query=minimalist%20auction%20gavel%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20business%20symbol&width=200&height=200&seq=nav-auction-icon-001&orientation=squarish' },
    //     { name: '国资处理', path: '/trade-hall?type=state-asset', icon: 'ri-government-line', desc: '国有资产处置', image: 'https://readdy.ai/api/search-image?query=minimalist%20government%20building%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20business%20symbol&width=200&height=200&seq=nav-state-icon-001&orientation=squarish' },
    //     { name: '经纪人撮合', path: '/trade-hall?type=broker', icon: 'ri-user-star-line', desc: '专业经纪人服务', image: 'https://readdy.ai/api/search-image?query=minimalist%20broker%20handshake%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20business%20symbol&width=200&height=200&seq=nav-broker-icon-001&orientation=squarish' }
    //   ]
    // },
    // { 
    //   name: '服务大厅', 
    //   path: '/service-hall',
    //   icon: 'ri-customer-service-2-line',
    //   subItems: [
    //     { name: '船舶登记', path: '/service-hall?type=registration', icon: 'ri-file-text-line', desc: '船舶注册登记服务', image: 'https://readdy.ai/api/search-image?query=minimalist%20registration%20document%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20service%20symbol&width=200&height=200&seq=nav-registration-icon-001&orientation=squarish' },
    //     { name: '勘验', path: '/service-hall?type=survey', icon: 'ri-search-eye-line', desc: '专业船舶勘验', image: 'https://readdy.ai/api/search-image?query=minimalist%20inspection%20magnifying%20glass%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20service%20symbol&width=200&height=200&seq=nav-survey-icon-001&orientation=squarish' },
    //     { name: '融资', path: '/service-hall?type=financing', icon: 'ri-money-dollar-circle-line', desc: '船舶融资方案', image: 'https://readdy.ai/api/search-image?query=minimalist%20financing%20money%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20service%20symbol&width=200&height=200&seq=nav-financing-icon-001&orientation=squarish' },
    //     { name: '保险', path: '/service-hall?type=insurance', icon: 'ri-shield-check-line', desc: '船舶保险服务', image: 'https://readdy.ai/api/search-image?query=minimalist%20insurance%20shield%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20service%20symbol&width=200&height=200&seq=nav-insurance-icon-001&orientation=squarish' },
    //     { name: '船级报告', path: '/service-hall?type=class-report', icon: 'ri-file-chart-line', desc: '船级社报告查询', image: 'https://readdy.ai/api/search-image?query=minimalist%20report%20chart%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20service%20symbol&width=200&height=200&seq=nav-report-icon-001&orientation=squarish' },
    //     { name: '评估', path: '/service-hall?type=valuation', icon: 'ri-bar-chart-box-line', desc: '船舶价值评估', image: 'https://readdy.ai/api/search-image?query=minimalist%20valuation%20chart%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20service%20symbol&width=200&height=200&seq=nav-valuation-icon-001&orientation=squarish' },
    //     { name: '跨境结算', path: '/service-hall?type=settlement', icon: 'ri-exchange-dollar-line', desc: '国际结算服务', image: 'https://readdy.ai/api/search-image?query=minimalist%20currency%20exchange%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20service%20symbol&width=200&height=200&seq=nav-settlement-icon-001&orientation=squarish' },
    //     { name: '进出口代理', path: '/service-hall?type=agency', icon: 'ri-global-line', desc: '进出口代理服务', image: 'https://readdy.ai/api/search-image?query=minimalist%20global%20trade%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20service%20symbol&width=200&height=200&seq=nav-agency-icon-001&orientation=squarish' }
    //   ]
    // },
    // { 
    //   name: '资源中心', 
    //   path: '/resource-center',
    //   icon: 'ri-database-2-line',
    //   subItems: [
    //     { name: '法律法规', path: '/resource-center?type=law', icon: 'ri-scales-3-line', desc: '航运法律法规库', image: 'https://readdy.ai/api/search-image?query=minimalist%20law%20scales%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20legal%20symbol&width=200&height=200&seq=nav-law-icon-001&orientation=squarish' },
    //     { name: '市场指数', path: '/resource-center?type=index', icon: 'ri-line-chart-line', desc: '实时市场指数', image: 'https://readdy.ai/api/search-image?query=minimalist%20market%20chart%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20business%20symbol&width=200&height=200&seq=nav-index-icon-001&orientation=squarish' },
    //     { name: '行业报告', path: '/resource-center?type=report', icon: 'ri-file-paper-2-line', desc: '专业行业分析', image: 'https://readdy.ai/api/search-image?query=minimalist%20industry%20report%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20business%20symbol&width=200&height=200&seq=nav-report2-icon-001&orientation=squarish' },
    //     { name: '资讯动态', path: '/resource-center?type=news', icon: 'ri-newspaper-line', desc: '最新行业资讯', image: 'https://readdy.ai/api/search-image?query=minimalist%20news%20newspaper%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20media%20symbol&width=200&height=200&seq=nav-news-icon-001&orientation=squarish' }
    //   ]
    // },
    { 
      name: '会员服务', 
      path: '/member-services',
      icon: 'ri-vip-crown-line',
      subItems: []
    },
    { 
      name: '个人中心', 
      path: '/member-center',
      icon: 'ri-user-settings-line',
      subItems: [
        { name: '我的收藏', path: '/member-center?tab=favorites', icon: 'ri-heart-line', desc: '查看收藏的船舶', image: 'https://readdy.ai/api/search-image?query=minimalist%20heart%20favorite%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20user%20symbol&width=200&height=200&seq=nav-favorites-icon-001&orientation=squarish' },
        { name: '浏览历史', path: '/member-center?tab=history', icon: 'ri-history-line', desc: '浏览记录查询', image: 'https://readdy.ai/api/search-image?query=minimalist%20history%20clock%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20user%20symbol&width=200&height=200&seq=nav-history-icon-001&orientation=squarish' },
        { name: '我的喜好', path: '/member-center?tab=preferences', icon: 'ri-star-line', desc: '个性化偏好设置', image: 'https://readdy.ai/api/search-image?query=minimalist%20star%20preference%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20user%20symbol&width=200&height=200&seq=nav-preferences-icon-001&orientation=squarish' },
        { name: '个人信息', path: '/member-center?tab=profile', icon: 'ri-user-line', desc: '管理个人资料', image: 'https://readdy.ai/api/search-image?query=minimalist%20user%20profile%20icon%20simple%20line%20art%20clean%20white%20background%20professional%20user%20symbol&width=200&height=200&seq=nav-profile-icon-001&orientation=squarish' }
      ]
    },
    // { 
    //   name: '关于我们', 
    //   path: '/about',
    //   icon: 'ri-information-line',
    //   subItems: []
    // },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || !isHomePage ? 'bg-teal-700 shadow-lg' : 'bg-gradient-to-b from-teal-900/95 to-teal-900/80'
      }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src="https://readdy.ai/api/search-image?query=modern%20minimalist%20ship%20anchor%20logo%20icon%20design%20with%20clean%20lines%20professional%20maritime%20symbol%20teal%20turquoise%20and%20white%20color%20scheme%20simple%20geometric%20shapes%20corporate%20identity%20vector%20style%20transparent%20background&width=120&height=120&seq=navbar-logo-teal-001&orientation=squarish" 
                alt="上海国际船舶交易平台" 
                className="h-12 w-12 object-contain"
              />
              <span className="text-xl font-bold whitespace-nowrap text-white">
                上海国际船舶交易平台
              </span>
            </Link>

            {/* Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <div 
                  key={link.path}
                  className="relative"
                  onMouseEnter={() => link.subItems.length > 0 && setActiveDropdown(link.path)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={link.path}
                    className={`flex items-center space-x-1 px-4 py-2 text-sm font-medium whitespace-nowrap transition-all rounded-lg ${
                      location.pathname === link.path
                        ? 'text-white bg-teal-600'
                        : 'text-white/90 hover:text-white hover:bg-teal-600/50'
                    }`}
                  >
                    <i className={`${link.icon} text-base`}></i>
                    <span>{link.name}</span>
                    {link.subItems.length > 0 && (
                      <i className="ri-arrow-down-s-line text-sm"></i>
                    )}
                  </Link>
                  
                  {/* Full Width Mega Dropdown Menu */}
                  {link.subItems.length > 0 && activeDropdown === link.path && (
                    <>
                      {/* Invisible bridge to prevent dropdown from closing */}
                      <div className="absolute left-0 right-0 h-2 top-full"></div>
                      
                      <div className="fixed left-0 right-0 top-20 bg-white shadow-2xl border-t-4 border-teal-500 z-50">
                        <div className="max-w-7xl mx-auto px-6 py-10">
                          <div className={`grid gap-6 ${
                            link.subItems.length <= 4 ? 'grid-cols-4' : 'grid-cols-4'
                          }`}>
                            {link.subItems.map((subItem, index) => (
                              <Link
                                key={index}
                                to={subItem.path}
                                className="group/item bg-white hover:bg-gray-50 rounded-2xl p-8 transition-all duration-300 shadow-md hover:shadow-2xl border border-gray-100 hover:border-gray-200 cursor-pointer"
                              >
                                <div className="flex flex-col items-center text-center space-y-4">
                                  <div className="relative w-24 h-24 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-lg group-hover/item:shadow-xl group-hover/item:scale-105 transition-all duration-300 overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent"></div>
                                    <img 
                                      src={subItem.image} 
                                      alt={subItem.name}
                                      className="w-16 h-16 object-contain relative z-10 opacity-70 group-hover/item:opacity-100 transition-opacity"
                                    />
                                  </div>
                                  <div>
                                    <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover/item:text-teal-600 transition-colors">
                                      {subItem.name}
                                    </h4>
                                    <p className="text-sm text-gray-500 group-hover/item:text-gray-700 leading-relaxed">
                                      {subItem.desc}
                                    </p>
                                  </div>
                                  <div className="flex items-center text-teal-600 text-sm font-medium opacity-0 group-hover/item:opacity-100 transition-opacity pt-2">
                                    <span>了解更多</span>
                                    <i className="ri-arrow-right-line ml-1"></i>
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                          
                          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
                            <Link
                              to={link.path}
                              className="inline-flex items-center space-x-2 text-teal-600 hover:text-teal-700 font-semibold transition-colors cursor-pointer text-base"
                            >
                              <span>查看全部{link.name}</span>
                              <i className="ri-arrow-right-line text-lg"></i>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
              {isAuthenticated ? (
                <div className="ml-4 flex items-center space-x-4">
                  <Link 
                    to="/member-center" 
                    className="text-white hover:text-teal-200 transition-colors"
                  >
                    {user?.accountName || user?.userName}
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      // 可以在这里添加登出成功后的提示
                    }}
                    className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    退出
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="ml-4 px-6 py-2 bg-white text-teal-700 text-sm font-medium rounded-lg hover:bg-teal-50 transition-colors whitespace-nowrap cursor-pointer"
                >
                  登录
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={() => {
          // 登录成功后的处理逻辑
          console.log('登录成功');
        }}
      />
    </>
  );
}

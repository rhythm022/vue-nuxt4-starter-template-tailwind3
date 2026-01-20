import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

export default function About() {
  const milestones = [
    { year: '2010', title: '平台成立', desc: '国际船舶交易平台正式上线运营' },
    { year: '2013', title: '业务拓展', desc: '服务范围扩展至全球50多个国家' },
    { year: '2016', title: '技术升级', desc: '引入AI智能匹配系统' },
    { year: '2020', title: '突破发展', desc: '年交易额突破100亿美元' },
    { year: '2024', title: '行业领先', desc: '成为全球最大的船舶交易平台' }
  ];

  const team = [
    {
      name: '张明',
      position: '创始人 & CEO',
      image: 'https://readdy.ai/api/search-image?query=professional%20asian%20business%20executive%20portrait%20in%20suit%20clean%20white%20background%20corporate%20headshot%20confident%20smile&width=400&height=400&seq=team-ceo-001&orientation=squarish',
      bio: '20年航运行业经验，曾任职于多家国际航运公司'
    },
    {
      name: '李华',
      position: '首席技术官',
      image: 'https://readdy.ai/api/search-image?query=professional%20asian%20tech%20executive%20portrait%20in%20business%20casual%20clean%20white%20background%20corporate%20headshot%20friendly&width=400&height=400&seq=team-cto-002&orientation=squarish',
      bio: '互联网技术专家，专注于航运数字化转型'
    },
    {
      name: '王芳',
      position: '首席运营官',
      image: 'https://readdy.ai/api/search-image?query=professional%20asian%20business%20woman%20executive%20portrait%20clean%20white%20background%20corporate%20headshot%20professional%20smile&width=400&height=400&seq=team-coo-003&orientation=squarish',
      bio: '15年运营管理经验，擅长业务流程优化'
    },
    {
      name: '刘强',
      position: '首席财务官',
      image: 'https://readdy.ai/api/search-image?query=professional%20asian%20finance%20executive%20portrait%20in%20suit%20clean%20white%20background%20corporate%20headshot%20serious&width=400&height=400&seq=team-cfo-004&orientation=squarish',
      bio: '资深财务专家，曾服务于多家上市公司'
    }
  ];

  const values = [
    {
      icon: 'ri-shield-check-line',
      title: '诚信为本',
      desc: '坚持诚信经营，保障每一笔交易的安全可靠'
    },
    {
      icon: 'ri-customer-service-line',
      title: '客户至上',
      desc: '以客户需求为导向，提供优质专业的服务'
    },
    {
      icon: 'ri-lightbulb-line',
      title: '创新驱动',
      desc: '持续技术创新，引领行业数字化转型'
    },
    {
      icon: 'ri-team-line',
      title: '合作共赢',
      desc: '与合作伙伴携手共进，实现互利共赢'
    }
  ];

  const stats = [
    { value: '15+', label: '年行业经验', icon: 'ri-time-line' },
    { value: '5000+', label: '全球合作伙伴', icon: 'ri-global-line' },
    { value: '150亿', label: '注册用户', icon: 'ri-user-line' },
    { value: '33,480个', label: '累计交易订单', icon: 'ri-file-list-line' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      
      <div className="pt-20">
        <div className="relative h-96 overflow-hidden">
          <img
            src="https://readdy.ai/api/search-image?query=modern%20international%20shipping%20port%20aerial%20view%20with%20cargo%20ships%20and%20containers%20at%20golden%20hour%20professional%20maritime%20photography%20clean%20background%20global%20trade&width=1920&height=600&seq=about-hero-001&orientation=landscape"
            alt="About Us"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white max-w-4xl px-4">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">关于我们</h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                连接全球船舶买卖双方，打造最专业的国际船舶交易平台
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">我们的使命</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                我们致力于打造全球最专业、最透明、最高效的船舶交易平台。通过先进的技术和专业的服务，连接全球船舶买卖双方，为客户提供一站式的船舶交易解决方案。
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                我们相信，通过数字化和智能化的手段，可以让船舶交易变得更加简单、透明和高效。我们的目标是成为全球航运业数字化转型的引领者。
              </p>
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-teal-100 mb-3">
                      <i className={`${stat.icon} text-2xl text-teal-600`}></i>
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://readdy.ai/api/search-image?query=modern%20office%20team%20meeting%20discussing%20maritime%20business%20professional%20corporate%20environment%20clean%20background%20collaboration&width=800&height=600&seq=about-mission-001&orientation=landscape"
                alt="Our Mission"
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">核心价值观</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                我们的价值观指引着我们的每一个决策和行动
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all text-center">
                  <div className="w-16 h-16 flex items-center justify-center rounded-xl bg-teal-100 mx-auto mb-4">
                    <i className={`${value.icon} text-3xl text-teal-600`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">发展历程</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                从创立至今，我们不断创新，持续成长
              </p>
            </div>
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-teal-200"></div>
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                      <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all">
                        <div className="text-3xl font-bold text-teal-600 mb-2">{milestone.year}</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{milestone.title}</h3>
                        <p className="text-gray-600">{milestone.desc}</p>
                      </div>
                    </div>
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-teal-600 text-white font-bold text-lg shadow-lg z-10">
                      {index + 1}
                    </div>
                    <div className="w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">管理团队</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                经验丰富的专业团队，引领平台持续发展
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <div key={index} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group">
                  <div className="h-80 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                    <div className="text-teal-600 font-medium mb-3">{member.position}</div>
                    <p className="text-sm text-gray-600 leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">加入我们，共创未来</h2>
            <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
              我们正在寻找充满激情的人才，一起推动航运业的数字化转型
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-teal-600 px-8 py-3 rounded-lg text-base font-semibold hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap">
                <i className="ri-briefcase-line mr-2"></i>
                查看职位
              </button>
              <button className="bg-teal-500 text-white px-8 py-3 rounded-lg text-base font-semibold hover:bg-teal-400 transition-colors cursor-pointer whitespace-nowrap">
                <i className="ri-mail-line mr-2"></i>
                联系我们
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

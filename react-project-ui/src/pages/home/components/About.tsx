
export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              关于我们
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              我们是一家专注于全球航运资源整合的专业平台，致力于为客户提供高效、安全、便捷的船舶交易服务。通过先进的技术和专业的团队，我们连接全球船东与租家，打造透明、可信的航运交易生态。
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              多年来，我们服务了数千家企业客户，累计完成数万笔交易，覆盖全球主要航运市场。我们的使命是让航运交易更简单，让全球贸易更高效。
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="text-3xl font-bold text-teal-600 mb-2">15+</div>
                <div className="text-gray-600 text-sm">年行业经验</div>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="text-3xl font-bold text-teal-600 mb-2">98%</div>
                <div className="text-gray-600 text-sm">客户满意度</div>
              </div>
            </div>

            <button className="bg-teal-600 text-white px-8 py-3 rounded-lg text-base font-semibold hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap">
              了解更多
            </button>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://readdy.ai/api/search-image?query=modern%20shipping%20port%20with%20cargo%20containers%20and%20cranes%20at%20sunset%20professional%20business%20photography%20clean%20background%20maritime%20logistics%20industry%20aerial%20view&width=800&height=600&seq=about-port-001&orientation=landscape"
                alt="About Us"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-teal-600 text-white p-8 rounded-xl shadow-xl max-w-xs">
              <div className="text-4xl font-bold mb-2">5000+</div>
              <div className="text-teal-100">全球合作伙伴</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

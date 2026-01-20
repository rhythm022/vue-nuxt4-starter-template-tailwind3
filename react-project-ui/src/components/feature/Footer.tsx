
export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-teal-700 via-teal-600 to-teal-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <img 
              src="https://public.readdy.ai/ai/img_res/e9047255-4b1e-4a55-a2dd-d7a3dea15f8e.png" 
              alt="Ocean Trade" 
              className="h-12 w-auto mb-4"
            />
            <p className="text-teal-100 text-sm leading-relaxed mb-4">
              专业的全球航运资源整合平台，为您提供高效、安全、便捷的船舶交易服务。
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer">
                <i className="ri-wechat-line text-lg"></i>
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer">
                <i className="ri-weibo-line text-lg"></i>
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer">
                <i className="ri-linkedin-line text-lg"></i>
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer">
                <i className="ri-twitter-line text-lg"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">快速链接</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#home" className="text-teal-100 hover:text-white transition-colors text-sm cursor-pointer">
                  首页
                </a>
              </li>
              <li>
                <a href="#features" className="text-teal-100 hover:text-white transition-colors text-sm cursor-pointer">
                  特色服务
                </a>
              </li>
              <li>
                <a href="#about" className="text-teal-100 hover:text-white transition-colors text-sm cursor-pointer">
                  关于我们
                </a>
              </li>
              <li>
                <a href="#services" className="text-teal-100 hover:text-white transition-colors text-sm cursor-pointer">
                  服务项目
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-teal-100 hover:text-white transition-colors text-sm cursor-pointer">
                  案例展示
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">服务项目</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#" className="text-teal-100 hover:text-white transition-colors text-sm cursor-pointer">
                  散货船租赁
                </a>
              </li>
              <li>
                <a href="#" className="text-teal-100 hover:text-white transition-colors text-sm cursor-pointer">
                  集装箱船租赁
                </a>
              </li>
              <li>
                <a href="#" className="text-teal-100 hover:text-white transition-colors text-sm cursor-pointer">
                  油轮租赁
                </a>
              </li>
              <li>
                <a href="#" className="text-teal-100 hover:text-white transition-colors text-sm cursor-pointer">
                  LNG运输船
                </a>
              </li>
              <li>
                <a href="#" className="text-teal-100 hover:text-white transition-colors text-sm cursor-pointer">
                  多用途船
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">联系方式</h4>
            <ul className="space-y-3">
              <li className="flex items-start text-sm">
                <i className="ri-map-pin-line text-teal-200 mr-2 mt-0.5"></i>
                <span className="text-teal-100">中国上海市浦东新区陆家嘴金融贸易区</span>
              </li>
              <li className="flex items-center text-sm">
                <i className="ri-phone-line text-teal-200 mr-2"></i>
                <span className="text-teal-100">+86 21 1234 5678</span>
              </li>
              <li className="flex items-center text-sm">
                <i className="ri-mail-line text-teal-200 mr-2"></i>
                <span className="text-teal-100">contact@oceantrade.com</span>
              </li>
              <li className="flex items-center text-sm">
                <i className="ri-time-line text-teal-200 mr-2"></i>
                <span className="text-teal-100">周一至周五 9:00-18:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-teal-500/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-teal-100 text-sm">
              © 2024 Ocean Trade. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <a href="#" className="text-teal-100 hover:text-white text-sm transition-colors cursor-pointer">
                隐私政策
              </a>
              <a href="#" className="text-teal-100 hover:text-white text-sm transition-colors cursor-pointer">
                服务条款
              </a>
              <a href="https://readdy.ai/?ref=logo" target="_blank" rel="noopener noreferrer" className="text-teal-100 hover:text-white text-sm transition-colors cursor-pointer">
                Powered by Readdy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

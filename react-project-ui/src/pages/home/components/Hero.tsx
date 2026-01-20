export default function Hero() {
  const handleScrollDown = () => {
    const heroHeight = window.innerHeight;
    window.scrollTo({
      top: heroHeight,
      behavior: 'smooth'
    });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://static.readdy.ai/image/5b08a5fb83dce42611a88d9100d4316b/0a0e7680987c5b80f0e067a4bf82c9dd.jpeg"
          alt="国际航运港口"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 w-full max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          上海国际船舶交易平台
        </h1>
        <p className="text-xl md:text-2xl text-white mb-24 max-w-3xl mx-auto">
          连接买卖双方 · 透明高效交易 · 专业服务保障
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mt-32">
          <div>
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 whitespace-nowrap">2,668宗</div>
            <div className="text-lg text-white whitespace-nowrap">在售船舶</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 whitespace-nowrap">150亿</div>
            <div className="text-lg text-white whitespace-nowrap">成交金额</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 whitespace-nowrap">33,480个</div>
            <div className="text-lg text-white whitespace-nowrap">注册会员</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-white mb-2 whitespace-nowrap">96.8%</div>
            <div className="text-lg text-white whitespace-nowrap">交易成功率</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer hover:scale-110 transition-transform"
        onClick={handleScrollDown}
      >
        <i className="ri-arrow-down-line text-3xl text-white/70"></i>
      </div>
    </div>
  );
}

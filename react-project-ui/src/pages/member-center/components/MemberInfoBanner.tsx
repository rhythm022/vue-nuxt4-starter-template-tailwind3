import { type PersonalInfo } from '../../../components/account/AccountInfoCard';

interface MemberInfoBannerProps {
  memberLevel?: string;
  validityPeriod?: string;
  onRenewClick: () => void;
}

export default function MemberInfoBanner({ 
  memberLevel = '黄金会员', 
  validityPeriod = '2024-01-01 至 2025-01-01',
  onRenewClick
}: MemberInfoBannerProps) {
  return (
    <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">个人中心</h1>
            <p className="text-xl text-teal-100">管理您的账户信息和会员订单</p>
          </div>
          {/* 会员信息卡片 */}
          <div className="bg-gradient-to-r from-orange-600 to-teal-500 rounded-xl p-8 text-white min-w-fit">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-8">
                <div className="flex items-center space-x-3">
                  <i className="ri-vip-crown-line text-2xl"></i>
                  <div>
                    <h3 className="text-lg font-bold">会员标识</h3>
                    <p className="text-teal-100">{memberLevel}</p>
                  </div>
                </div>
                <div className="border-l border-teal-400 pl-8">
                  <h3 className="text-lg font-bold">当前等级</h3>
                  <p className="text-teal-100">VIP Level 3</p>
                </div>
                <div className="border-l border-teal-400 pl-8">
                  <h3 className="text-lg font-bold">有效期</h3>
                  <p className="text-teal-100">{validityPeriod}</p>
                </div>
              </div>
              <div className="flex space-x-4 ml-8">
                <button 
                  onClick={onRenewClick}
                  className="bg-white/20 hover:bg-white/30 px-6 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer"
                >
                  会员续费/升级
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { type PersonalInfo } from '../../../components/account/AccountInfoCard';

interface MembershipOrderSectionProps {
  membershipOrders: Array<{
    id: number;
    orderNumber: string;
    purchaseTime: string;
    orderType: string;
    memberLevel: string;
    coupon: string;
    validityPeriod: string;
    amount: string;
  }>;
}

export default function MembershipOrderSection({ membershipOrders }: MembershipOrderSectionProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">会员订单</h2>
      </div>
      
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          {/* 桌面端表格视图 */}
          <div className="hidden md:block">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-12">#</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">订单号</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">购买时间</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">类型</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">等级</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">优惠券</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">有效期</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">金额</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {membershipOrders.map((order, index) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-sm text-gray-900">{index + 1}</td>
                    <td className="px-4 py-3 text-sm text-gray-900 font-medium">{order.orderNumber}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{order.purchaseTime.split(' ')[0]}<br/><span className="text-xs text-gray-500">{order.purchaseTime.split(' ')[1]}</span></td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        order.orderType === '新购' ? 'bg-blue-100 text-blue-800' :
                        order.orderType === '续费' ? 'bg-green-100 text-green-800' :
                        order.orderType === '升级' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {order.orderType}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">{order.memberLevel}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{order.coupon}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{order.validityPeriod}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-teal-600">{order.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 移动端卡片视图 */}
          <div className="md:hidden space-y-3">
            {membershipOrders.map((order, index) => (
              <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-900">#{index + 1}</span>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    order.orderType === '新购' ? 'bg-blue-100 text-blue-800' :
                    order.orderType === '续费' ? 'bg-green-100 text-green-800' :
                    order.orderType === '升级' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {order.orderType}
                  </span>
                </div>
                <div className="space-y-1 text-sm">
                  <div><span className="text-gray-500">订单号:</span> <span className="font-medium">{order.orderNumber}</span></div>
                  <div><span className="text-gray-500">时间:</span> <span className="text-gray-600">{order.purchaseTime}</span></div>
                  <div><span className="text-gray-500">等级:</span> <span className="text-gray-900">{order.memberLevel}</span></div>
                  <div><span className="text-gray-500">优惠券:</span> <span className="text-gray-600">{order.coupon}</span></div>
                  <div><span className="text-gray-500">有效期:</span> <span className="text-gray-600">{order.validityPeriod}</span></div>
                  <div><span className="text-gray-500">金额:</span> <span className="font-semibold text-teal-600">{order.amount}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {membershipOrders.length === 0 && (
          <div className="text-center py-12">
            <i className="ri-shopping-bag-line text-6xl text-gray-300 mb-4"></i>
            <p className="text-gray-500 text-lg">暂无会员订单记录</p>
          </div>
        )}
      </div>
    </div>
  );
}

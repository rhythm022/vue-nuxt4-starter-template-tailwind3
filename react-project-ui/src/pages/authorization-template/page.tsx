import React from 'react';
import { AuthorizationTemplate } from '../../components/account/AuthorizationTemplate';
import { Timeline } from '../../components/common/Timeline';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

const AuthorizationTemplatePage: React.FC = () => {
  const handleDownload = () => {
    console.log('授权委托书模板已下载');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        {/* Header & Main Content Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          {/* Header Section */}
          <div className="bg-white px-8 py-8 text-center border-b border-gray-200">
            <h1 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-2">
              授权委托书模板
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              下载标准格式的授权委托书模板，用于企业认证申请
            </p>
          </div>

          {/* Main Content */}
          <div className="p-8 lg:p-10">
            {/* Instructions Section */}
            <div className="bg-gray-50 rounded-xl p-6 lg:p-8 border border-gray-200 mb-8">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                <i className="ri-information-line text-teal-600 text-xl mr-3"></i>
                使用说明
              </h3>
              <div className="pt-4">
                <Timeline 
                  items={[
                    {
                      id: 1,
                      title: "下载模板",
                      description: "点击\"下载授权委托书模板\"按钮获取标准格式的授权委托书模板"
                    },
                    {
                      id: 2,
                      title: "填写信息",
                      description: "按照模板要求填写相关信息，确保所有信息真实、准确、完整"
                    },
                    {
                      id: 3,
                      title: "上传认证",
                      description: "在企业认证过程中上传已填写完整的授权委托书"
                    }
                  ]}
                />
              </div>
            </div>

            {/* Important Notes Section */}
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 lg:p-8 mb-8">
              <h4 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
                <i className="ri-alert-line text-orange-600 text-xl mr-3"></i>
                重要注意事项
              </h4>
              <div className="space-y-3">
                <div className="flex items-start">
                  <span className="text-orange-600 font-bold text-lg mr-3 flex-shrink-0">•</span>
                  <p className="text-gray-700">委托代理人必须是当前登录用户本人</p>
                </div>
                <div className="flex items-start">
                  <span className="text-orange-600 font-bold text-lg mr-3 flex-shrink-0">•</span>
                  <p className="text-gray-700">委托书必须由法定代表人与被授权人签字，并加盖企业公章（可扫描或拍照上传）</p>
                </div>
                <div className="flex items-start">
                  <span className="text-orange-600 font-bold text-lg mr-3 flex-shrink-0">•</span>
                  <p className="text-gray-700">委托书文件中的有效期必须与系统中填写的"委托书有效截止日"一致</p>
                </div>
              </div>
            </div>

            <AuthorizationTemplate onDownload={handleDownload} />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AuthorizationTemplatePage;

import React from 'react';
import { Download, FileText } from 'lucide-react';

interface AuthorizationTemplateProps {
  onDownload?: () => void;
}

export const AuthorizationTemplate: React.FC<AuthorizationTemplateProps> = ({ onDownload }) => {
  const downloadTemplate = () => {
    // 创建授权委托书模板内容
    const templateContent = `授权委托书

委托方（甲方）：_________________
法定代表人：___________________
注册地址：_____________________
联系电话：_____________________
电子邮箱：_____________________

受托方（乙方）：_________________
法定代表人：___________________
注册地址：_____________________
联系电话：_____________________
电子邮箱：_____________________

鉴于甲方需要在相关平台进行企业认证，现委托乙方代为办理相关事宜，特订立本授权委托书。

一、委托事项
1. 甲方委托乙方代理办理企业认证相关手续；
2. 乙方有权在委托范围内代表甲方签署相关文件；
3. 乙方应按照甲方要求及法律法规规定履行受托义务。

二、委托权限
1. 代表甲方提交企业认证申请；
2. 代表甲方上传相关证明材料；
3. 代表甲方确认认证信息的真实性；
4. 其他与企业认证相关的必要事项。

三、委托期限
本委托书自签署之日起生效，有效期至____年____月____日止。

四、法律责任
1. 甲方保证所提供的信息真实、准确、完整；
2. 乙方应在委托范围内依法履行职责；
3. 因违反法律法规或本委托书约定造成的损失由违约方承担。

五、其他条款
1. 本委托书一式两份，甲乙双方各执一份；
2. 本委托书未尽事宜，双方协商解决；
3. 本委托书适用中华人民共和国法律。

委托方（盖章）：_______________
法定代表人签字：_____________
日期：______年____月____日

受托方（盖章）：_______________
法定代表人签字：_____________
日期：______年____月____日`;

    // 创建Blob对象
    const blob = new Blob([templateContent], { type: 'text/plain;charset=utf-8' });
    
    // 创建下载链接
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = '授权委托书模板.txt';
    document.body.appendChild(link);
    link.click();
    
    // 清理
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // 触发回调
    if (onDownload) {
      onDownload();
    }
  };

  return (
    <div className="w-full">
      <button
        onClick={downloadTemplate}
        className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-6 py-4 rounded-xl font-semibold hover:from-teal-700 hover:to-cyan-700 transition-all duration-300 cursor-pointer flex items-center justify-center text-base shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
      >
        <Download className="text-xl mr-3" size={20} />
        下载模板
      </button>
      
    </div>
  );
};

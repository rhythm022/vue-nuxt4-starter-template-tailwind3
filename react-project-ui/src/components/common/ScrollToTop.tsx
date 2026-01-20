import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// 创建一个全局函数供其他组件调用
export const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: 'smooth'
  });
};

const ScrollToTop = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    // 滚动到页面顶部
    scrollToTop();
  }, [pathname, search]); // 当路径或查询参数变化时触发

  return null;
};

export default ScrollToTop;

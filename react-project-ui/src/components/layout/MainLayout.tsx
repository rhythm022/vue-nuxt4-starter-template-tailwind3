import { Outlet } from 'react-router-dom';
import ScrollToTop from '../common/ScrollToTop';

export default function MainLayout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

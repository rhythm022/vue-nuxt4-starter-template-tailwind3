import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';

const Home = lazy(() => import('../pages/home/page'));
const InfoHall = lazy(() => import('../pages/info-hall/page'));
const TradeHall = lazy(() => import('../pages/trade-hall/page'));
const ShipDetail1 = lazy(() => import('../pages/trade-hall/ship-detail/page1'));
const ShipDetail2 = lazy(() => import('../pages/trade-hall/ship-detail/page2'));
const ShipDetail3 = lazy(() => import('../pages/trade-hall/ship-detail/page3'));
const ServiceHall = lazy(() => import('../pages/service-hall/page'));
const ResourceCenter = lazy(() => import('../pages/resource-center/page'));
const MemberCenter = lazy(() => import('../pages/member-center/page'));
const MemberServices = lazy(() => import('../pages/member-services/page'));
const MemberActivation = lazy(() => import('../pages/member-activation/page'));
const MemberRenewal = lazy(() => import('../pages/member-renewal/page'));
const About = lazy(() => import('../pages/about/page'));
const AuthorizationTemplatePage = lazy(() => import('../pages/authorization-template/page'));
const NotFound = lazy(() => import('../pages/NotFound'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'info-hall', element: <InfoHall /> },
      { path: 'trade-hall', element: <TradeHall /> },
      { path: 'trade-hall/ship-detail', element: <ShipDetail1 /> },
      { path: 'trade-hall/ship-detail2', element: <ShipDetail2 /> },
      { path: 'trade-hall/ship-detail3', element: <ShipDetail3 /> },
      { path: 'service-hall', element: <ServiceHall /> },
      { path: 'resource-center', element: <ResourceCenter /> },
      { path: 'member-center', element: <MemberCenter /> },
      { path: 'member-services', element: <MemberServices /> },
      { path: 'member-activation', element: <MemberActivation /> },
      { path: 'member-renewal', element: <MemberRenewal /> },
      { path: 'about', element: <About /> },
      { path: 'authorization-template', element: <AuthorizationTemplatePage /> },
      { path: '*', element: <NotFound /> }
    ]
  }
];

export default routes;

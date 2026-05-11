import Home from '../pages/Home';
import AboutUs from '../pages/AboutUs';
import Blog from '../pages/Blog';
import Cart from '../pages/Cart';
import ProductDetail from '../pages/ProductDetail';
import Login from '../pages/Login';
import Product from '../pages/Product';
import AuthLayout from '../components/Layout/AuthLayout';
import Register from '../pages/Register';
import Profile from '../pages/Profile';
import HistoryOrder from '../pages/HistoryOrder';
import NotFound from '../pages/NotFound';
import EmptyLayout from '../components/Layout/EmptyLayout';

const publicRoutes = [
  { path: '/', component: Home },
  { path: '/Home', component: Home },
  { path: '/AboutUs', component: AboutUs },
  { path: '/Blog', component: Blog },
  { path: '/Cart', component: Cart },
  { path: '/product-detail/:id', component: ProductDetail },
  { path: '/Login', component: Login, layout: AuthLayout },
  { path: '/Register', component: Register, layout: AuthLayout },
  { path: '/Product/:columnTitle/:itemName', component: Product },
  { path: '/products', component: Product },
  { path: '/Profile', component: Profile },
  { path: '/HistoryOrder', component: HistoryOrder },
  { path: '*', component: NotFound, layout: EmptyLayout },
];

const privateRoutes = [];

export { publicRoutes, privateRoutes };
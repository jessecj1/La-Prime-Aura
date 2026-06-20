import React, { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import LandingPage from './pages/LandingPage';
import ShopPage from './pages/Shop';
import ProductDetail from './pages/ProductDetail';



  const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => {

  return (
    <div>
<ScrollToTop/>

  <Routes>
   <Route path="/" element={<LandingPage/> } />



     <Route path="*" element={<Navigate to="/" />} />
     <Route path='/shop' element={ <ShopPage/> }/>
      <Route path='/product-detail' element={ <ProductDetail/> }/>
  </Routes>

    </div>
  )
}

export default App
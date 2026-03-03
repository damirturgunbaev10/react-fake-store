import React from 'react';
import Navbar from './components/ui/navbar/Navbar';
import Menu from './components/ui/menu/Menu';
import Intro from './components/ui/intro/Intro';
import Catalog from './components/ui/catalog/Catalog';
import NewSales from './components/ui/new_sales/NewSales';
import PopularProducts from './components/ui/popular_products/PopularProducts';
import NewProducts from './components/ui/new_products/NewProducts';
import AllProducts from './components/ui/all_products/AllProducts';
import Services from './components/ui/services/Services';
import Footer from './components/ui/footer/Footer';
import { ToastContainer } from 'react-toastify';
import './App.css';


function App() {
  return (
    <div>
        <Menu /> 
        <Navbar />
        <Intro />
        <Catalog />
        <NewSales />
        <PopularProducts />
        <NewProducts />
        <AllProducts />
        <Services />
        <Footer />
        

      <ToastContainer />
    </div>
  );
}

export default App;
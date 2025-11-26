import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Iphone from './pages/Iphone'
import Ipad from './pages/Ipad'
import Macbook from './pages/Macbook'
import Watch from './pages/Watch'
import Airpod from './pages/Airpod'
import Navbar from './components/Navbar'
import WishList from './pages/WishList'; 
import Cart from './pages/Cart';
import { ShopContextProvider } from './context/ShopContext';



import ProductDetailsWrapper from './components/ProductDetailsWrapper'
import Footer from './components/Footer'


const App = () => {
  return (
    
    <div className='App'>

           <ShopContextProvider>
      <Navbar />


      <main className="pt-20">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/iphone' element={<Iphone />} />
          <Route path='/ipad' element={<Ipad />} />
          <Route path='/macbook' element={<Macbook />} />
          <Route path='/watch' element={<Watch />} />
          <Route path='/airpod' element={<Airpod />} />
          <Route path="/wishlist" element={<WishList />} />
          <Route path="/cart" element={<Cart />} />


          <Route path='/product/:productId' element={<ProductDetailsWrapper />} />
        </Routes>
      </main>
      <Footer />
      </ShopContextProvider>

    </div>
  )
}

export default App
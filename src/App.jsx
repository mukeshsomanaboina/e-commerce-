import React from 'react';
import './App.css'
import { Routes, Route } from 'react-router-dom';
import LandingPage from './components/pages/LandingPage';
import MobilesPage from './components/pages/MobilesPage';
import ComputersPage from './components/pages/ComputersPage';
import BooksPage from './components/pages/BooksPage';
import WatchesPage from './components/pages/WatchesPage';
import MobileSingle from './components/singles/MobileSingle';
import UserCart from './components/UserCart';
import SignIn from './components/Registration/SignIn';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/mobiles' element={<MobilesPage/>}/>
        <Route path='/computers' element={<ComputersPage/>}/>
        <Route path='/books' element={<BooksPage/>}/>
        <Route path='/watches' element={<WatchesPage/>}/>
        <Route path='/mobiles/:id' element={<MobileSingle/>}/>
        <Route path='/cart' element={<UserCart/>}/>
        <Route path='/signin' element={<SignIn/>}/>
   </Routes>
   </div>
  )
}

export default App
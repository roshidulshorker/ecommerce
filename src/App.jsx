import './App.css'
import Topbar from './components/Topbar'
import Navbar from './components/Navbar'
import SecondaryNav from './components/SecondaryNav'
import { Outlet } from 'react-router-dom'
import ShoppingCart from './components/ShoppingCart'
import { Toaster } from 'sonner';


function App() {

  return (
    <>
    <Toaster position="top-right"/>
    <Topbar/>
    <Navbar/>
    <SecondaryNav/>
    <Outlet/>
    <ShoppingCart/>
    </>
  )
}

export default App

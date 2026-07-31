import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home.jsx'
import { MyProvider } from './components/store.jsx'
import Category from './pages/Category.jsx'
import Checkout from './pages/Checkout.jsx'
import SignIn from './pages/SignIn.jsx'
import SignUp from './pages/SignUp.jsx'
import Profile from './pages/Profile.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <MyProvider><App /></MyProvider>,
    children:[
      {
        path:"/",
        element:<Home/>
      },
      {
        path:"/category/:categoryName",
        element: <Category />
      },
      {
        path:"/checkout",
        element: <Checkout />
      },
      {
        path:"/login",
        element: <SignIn />
      },
      {
        path:"/register",
        element: <SignUp />
      },
      {
        path:"/profile",
        element: <Profile />
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <>
  <RouterProvider router = {router}/>
  </>
)

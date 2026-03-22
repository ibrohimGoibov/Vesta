import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './layout/layout'
import Home from './page/home/home'
import About from './page/about/about'
import Order from './page/order/order'
import Login from './page/login/login'
import Pricing from './page/pricing/pricing'
import Contact from './page/contact/contact'

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: '/about',
          element: <About />
        },
        {
          path: '/order',
          element: <Order />
        },
        {
          path: '/login',
          element: <Login />
        },
        {
          path: '/pricing',
          element: <Pricing />
        },
        {
          path: '/contact',
          element: <Contact />
        }
      ],
    },
  ]);
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
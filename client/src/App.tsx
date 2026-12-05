import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'

import Signup from './auth/Signup'
import Login from './auth/Login'
import ForgotPassword from './auth/ForgotPassword'
import ResetPassword from './auth/ResetPassword'
import VerifyEmail from './auth/VerifyEmail'
import HeroSection from './components/HeroSection'
import MainLayout from './layout/MainLayout'
import Profile from './components/Profile'
import SearchPage from './components/SearchPage'
import RestaurantDetail from './components/RestaurantDetail'
import Cart from './components/Cart'
import Restaurant from './admin/Restaurant'
import AddMenu from './admin/AddMenu'
import Orders from './admin/Orders'
import Success from './components/Success'
import { useUserStore } from './store/useUserStore'
import React, { useEffect } from 'react'
import Loading from './components/Loading'
import { useThemeStore } from './store/useThemeStore'
const ProtectedRoutes = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, user } = useUserStore()
  if (!isAuthenticated) {
    return <Navigate to='/login' replace></Navigate>
  }
  if (!user?.isVerified) {
    return <Navigate to='/verify-email' replace></Navigate>
  }
  return children
}
const AuthenticatedUser = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, user } = useUserStore()
  if (isAuthenticated && user?.isVerified) {
    return <Navigate to='/' replace></Navigate>
  }
  return children
}
const AdminRoute = ({ children }: {children:React.ReactNode}) => {
  const { user, isAuthenticated } = useUserStore()
  if (!isAuthenticated) {
   return <Navigate to='/login' replace></Navigate> 
  }
  if (!user?.admin) {
    return <Navigate to='/' replace></Navigate>
  }
  return children
}
const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <ProtectedRoutes><MainLayout></MainLayout></ProtectedRoutes>,
    children: [
      {
        path: '/',
        element:<HeroSection></HeroSection>
      },
      {
        path: '/profile',
        element:<Profile></Profile>
      },
      {
        path: '/search/:text',
        element:<SearchPage></SearchPage>
      },
      {
        path: '/restaurant/:id',
        element:<RestaurantDetail></RestaurantDetail>
      },
      {
        path: '/cart',
        element:<Cart></Cart>
      },
      {
        path: '/admin/restaurant',
        element:<AdminRoute><Restaurant></Restaurant></AdminRoute>
      },
      {
        path: '/admin/menu',
        element:<AdminRoute><AddMenu></AddMenu></AdminRoute>
      },
      {
        path: '/admin/orders',
        element:<AdminRoute><Orders></Orders></AdminRoute>
      },
      {
        path: '/order/status',
        element:<Success></Success>
      }
    ]
  },
  {
    path: '/login',
   element:<AuthenticatedUser><Login></Login></AuthenticatedUser> 
  },
  {
    path: '/signup',
   element:<AuthenticatedUser><Signup></Signup></AuthenticatedUser> 
  },
  {
    path: '/forgot-password',
    element: <AuthenticatedUser><ForgotPassword></ForgotPassword></AuthenticatedUser>
  },
  {
    path: '/reset-password',
    element:<AuthenticatedUser><ResetPassword></ResetPassword></AuthenticatedUser>
  },
  {
    path: '/verify-email',
    element:<AuthenticatedUser><VerifyEmail></VerifyEmail></AuthenticatedUser>
  }
])
const App = () => {
  const initializeTheme= useThemeStore((state:any)=>state.initializeTheme)
  const { checkAuthentication, isCheckingAuth } = useUserStore()
  useEffect(() => {
    checkAuthentication()
    initializeTheme()
  }, [checkAuthentication])
  if(isCheckingAuth) return <Loading></Loading>
  return (
<main>
      <RouterProvider router={appRouter}>
      </RouterProvider>  
</main>

  )
}

export default App
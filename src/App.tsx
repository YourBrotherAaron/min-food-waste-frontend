import { QueryClient } from '@tanstack/react-query'
import { QueryClientProvider } from '@tanstack/react-query'

import Header from './components/nav-bar/NavBar'
import Footer from './components/footer/Footer'
import HomePage from './pages/home-page/HomePage'
import AuthPage from './pages/auth-pages/AuthPage'
import VerifyEmailPage from './pages/auth-pages/verify-email/VerifyEmailPage'
import ConfirmEmailPage from './pages/auth-pages/confirm-email/ConfirmEmailPage'
import ForgotPasswordPage from './pages/auth-pages/forgot-password/ForgotPasswordPage'
import ResetPasswordPage from './pages/auth-pages/reset-password/ResetPasswordPage'
import GenerateRecipesPage from './pages/recipes-page/GenerateRecipesPage'
import FavoritesPage from './pages/favorites-page/FavoritesPage'
import GroceryOverviewPage from './pages/grocery-overview-page/GroceryOverviewPage'
import MealPlan from './pages/mealplan-page/MealPlan'
import WeekPlans from './pages/week-plans/WeekPlans'
import TastePage from './pages/taste-page/TastePage'
import SettingsPage from './pages/settings-page/SettingsPage'
import PrivacyPage from './pages/legal-pages/PrivacyPage'
import TermsPage from './pages/legal-pages/TermsPage'
import ProtectedRoute from './components/protected-route/ProtectedRoute'

import { Navigate, Route, Routes } from 'react-router-dom'
import NotFoundPage from './pages/error-page/NotFoundPage'
import ServiceUnavailablePage from './pages/error-page/ServiceUnavailablePage'

// Served by us, so that Google doesn't receive the IP address of our visitors
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'

import './App.css'
import './common.css'

// Source
// https://medium.com/@mayank2803sharma/react-query-vs-useeffect-understanding-the-differences-d7ad480a0bab

const queryClient = new QueryClient({ });

declare global {
  interface Window {
    __TANSTACK_QUERY_CLIENT__:
      import("@tanstack/query-core").QueryClient;
  }
}
window.__TANSTACK_QUERY_CLIENT__ = queryClient;

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <div className='app-layout'>
          <Header/>
          
          <div className='main-content'>
            <Routes>
              <Route path='/' element={<HomePage/>}/>
              <Route path='/auth' element={<AuthPage/>}/>
              <Route path='/verify-email' element={<VerifyEmailPage/>}/>
              <Route path='/confirm-email' element={<ConfirmEmailPage/>}/>
              <Route path='/forgot-password' element={<ForgotPasswordPage/>}/>
              <Route path='/reset-password' element={<ResetPasswordPage/>}/>
              <Route path='/privacy' element={<PrivacyPage/>}/>
              <Route path='/terms' element={<TermsPage/>}/>
              <Route path='/503' element={<ServiceUnavailablePage/>}/>

              <Route element={<ProtectedRoute/>}>
                <Route path='/meal-plan' element={<MealPlan/>}/>
                <Route path='/my-weeks' element={<WeekPlans/>}/>
                <Route path='/make-weekplan' element={<GenerateRecipesPage/>}/>
                <Route path='/grocery-overview' element={<GroceryOverviewPage/>}/>
                <Route path='/favorites' element={<FavoritesPage/>}/>
                <Route path='/taste' element={<TastePage/>}/>
                <Route path='/settings/:tab?' element={<SettingsPage/>}/>
              </Route>

              <Route path='/not-found' element={<NotFoundPage/>}/>
              
              <Route path='*' element={<Navigate to="/not-found" replace />}/>
            </Routes>
          </div>

          <Footer/>
        </div>
      </QueryClientProvider>
    </>
  )
}

export default App

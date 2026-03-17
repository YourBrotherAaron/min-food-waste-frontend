// import { useState } from 'react'
import { QueryClient } from '@tanstack/react-query'
import { QueryClientProvider } from '@tanstack/react-query'

import Header from './components/nav-bar/NavBar'
import Footer from './components/footer/footer'
import HomePage from './pages/home-page/HomePage'
import SignUpPage from './pages/sign-up-page/SignUpPage'
import RecipesPage from './pages/recipes-page/RecipesPage'
import GenerateRecipesPage from './pages/recipes-page/GenerateRecipesPage'

import './App.css'
import './common.css'
import { Route, Routes } from 'react-router-dom'

// Source
// https://medium.com/@mayank2803sharma/react-query-vs-useeffect-understanding-the-differences-d7ad480a0bab

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 20,
      refetchOnWindowFocus: false
    }
  }
});
// This code is only for TypeScript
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
              <Route path='/signup' element={<SignUpPage/>}/>
              <Route path='/load-recipes' element={<RecipesPage/>}/>
              <Route path='/make-weekplan' element={<GenerateRecipesPage/>}/>
            </Routes>
          </div>

          <Footer/>
        </div>
      </QueryClientProvider>
    </>
  )
}

export default App

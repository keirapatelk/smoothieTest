import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App'

import  StrictMode  from 'react'
import  createRoot  from 'react-dom/client'
import  { RouterProvider } from 'react-router-dom'
import { router } from "./router.jsx"
import { AuthContextProvider } from "./context/AuthContext.jsx"

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <>
      <h1>
        react supabase auth and context
      </h1>
        <AuthContextProvider>
          <RouterProvider router={router} />
        </AuthContextProvider>
    </>
    
  </React.StrictMode>

  /*
  <React.StrictMode>
    <App />
  </React.StrictMode>
  */
);

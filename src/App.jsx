import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import ProtectedRoute from './routes/ProtectedRoute';
import Login from './pages/Login';
import Products from './pages/Products';
import Dashboard from './pages/Dashboard';
import Unauthorized from './pages/Unauthorized';
import NotFound from './pages/NotFound';
import Shell from './components/Shell';

export default function App(){
  return (
    <AuthProvider>
      <ThemeProvider>
        <BrowserRouter>
          <Shell>
            <Routes>
              <Route path="/login" element={<Login/>}/>
              <Route path="/" element={<ProtectedRoute />}>
                <Route index element={<Products/>}/>
                <Route path="products" element={<Products/>}/>
              </Route>

              <Route path="/manager" element={<ProtectedRoute requiredRole="Manager" />}>
                <Route index element={<Dashboard/>}/>
              </Route>

              <Route path="/unauthorized" element={<Unauthorized/>}/>
              <Route path="*" element={<NotFound/>}/>
            </Routes>
          </Shell>
        </BrowserRouter>
      </ThemeProvider>
    </AuthProvider>
  );
}

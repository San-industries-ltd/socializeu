import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import toast, { Toaster } from 'react-hot-toast'
import App from './App'
import Login from './pages/Login'
import Register from './pages/Register'
import OnboardingPage from './pages/OnboardingPage'
import Dashboard from './pages/Dashboard'
import CarParkingPage from './pages/CarParkingPage'
import SearchPage from './pages/SearchPage'
import ExplorePage from './pages/ExplorePage'
import MessagesPage from './pages/MessagesPage'
import SupportPage from './pages/SupportPage'
import CommunitiesPage from './pages/CommunitiesPage'
import ProfilePage from './pages/ProfilePage'
import ServicesPage from './pages/services'
import ServiceCategoryPage from './pages/services/ServiceCategoryPage'
import SocialUpdatesPage from './pages/SocialUpdatesPage'
import EventsPage from './pages/events'
import FundraisingPage from './pages/fundraising'
import TrendingPage from './pages/TrendingPage'
import MaintenancePage from './pages/MaintenancePage'
import AnnouncementsPage from './pages/AnnouncementsPage'
import SocialPage from './pages/SocialPage'
import BusinessPage from './pages/BusinessPage'
import ProtectedRoute from './components/ProtectedRoute'
import OnboardingChecker from './components/OnboardingChecker'
import ForgotPassword from './pages/ForgotPassword'
import { AuthProvider } from './contexts/AuthContext'
import './index.css'
import './components/onboarding/onboarding.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <OnboardingChecker>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/onboarding" element={
              <ProtectedRoute>
                <OnboardingPage />
              </ProtectedRoute>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <App />
              </ProtectedRoute>
            } />
            <Route path="/car-parking" element={
              <ProtectedRoute>
                <CarParkingPage />
              </ProtectedRoute>
            } />
            <Route path="/search" element={
              <ProtectedRoute>
                <SearchPage />
              </ProtectedRoute>
            } />
            <Route path="/explore" element={
              <ProtectedRoute>
                <ExplorePage />
              </ProtectedRoute>
            } />
            <Route path="/messages" element={
              <ProtectedRoute>
                <MessagesPage />
              </ProtectedRoute>
            } />
            <Route path="/support" element={
              <ProtectedRoute>
                <SupportPage />
              </ProtectedRoute>
            } />
            <Route path="/communities" element={
              <ProtectedRoute>
                <CommunitiesPage />
              </ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } />
            <Route path="/services" element={
              <ProtectedRoute>
                <ServicesPage />
              </ProtectedRoute>
            } />
            <Route path="/services/:category" element={
              <ProtectedRoute>
                <ServiceCategoryPage />
              </ProtectedRoute>
            } />
            <Route path="/social-updates" element={
              <ProtectedRoute>
                <SocialUpdatesPage />
              </ProtectedRoute>
            } />
            <Route path="/events" element={
              <ProtectedRoute>
                <EventsPage />
              </ProtectedRoute>
            } />
            <Route path="/fundraising" element={
              <ProtectedRoute>
                <FundraisingPage />
              </ProtectedRoute>
            } />
            <Route path="/trending" element={
              <ProtectedRoute>
                <TrendingPage />
              </ProtectedRoute>
            } />
            <Route path="/maintenance" element={
              <ProtectedRoute>
                <MaintenancePage />
              </ProtectedRoute>
            } />
            <Route path="/announcements" element={
              <ProtectedRoute>
                <AnnouncementsPage />
              </ProtectedRoute>
            } />
            <Route path="/social" element={
              <ProtectedRoute>
                <SocialPage />
              </ProtectedRoute>
            } />
            <Route path="/business" element={
              <ProtectedRoute>
                <BusinessPage />
              </ProtectedRoute>
            } />
          </Routes>
        </OnboardingChecker>
        <Toaster 
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              style: {
                background: '#10b981',
              },
            },
            error: {
              style: {
                background: '#ef4444',
              },
            },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
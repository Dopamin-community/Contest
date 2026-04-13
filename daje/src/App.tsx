import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import NeighborhoodMap from './pages/NeighborhoodMap';
import Community from './pages/Community';
import Chat from './pages/Chat';
import ChatRoom from './pages/ChatRoom';
import Profile from './pages/Profile';
import TalentDetail from './pages/TalentDetail';
import Schedule from './pages/Schedule';
import FullCalendar from './pages/FullCalendar';
import Notifications from './pages/Notifications';
import Booking from './pages/Booking';
import AppointmentHistory from './pages/AppointmentHistory';
import MyReviews from './pages/MyReviews';
import ReceivedReviews from './pages/ReceivedReviews';
import BottomNav from './components/BottomNav';
import { AnimatePresence, motion } from 'motion/react';

import { ThemeProvider, useTheme } from './context/ThemeContext';
import { WishlistProvider } from './context/WishlistContext';
import Wishlist from './pages/Wishlist';

import Search from './pages/Search';
import CategoryDetail from './pages/CategoryDetail';

function AppContent() {
  const location = useLocation();
  const isChatRoom = location.pathname.startsWith('/chat/');
  const isBooking = location.pathname.startsWith('/booking/');
  const isTalentDetail = location.pathname.startsWith('/talent/');
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'}`}>
      <AnimatePresence mode="wait">
        <Routes location={location}>
          <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="/search" element={<PageWrapper><Search /></PageWrapper>} />
          <Route path="/search/category/:id" element={<PageWrapper><CategoryDetail /></PageWrapper>} />
          <Route path="/map" element={<PageWrapper><NeighborhoodMap /></PageWrapper>} />
          <Route path="/community" element={<PageWrapper><Community /></PageWrapper>} />
          <Route path="/chat" element={<PageWrapper><Chat /></PageWrapper>} />
          <Route path="/chat/:id" element={<ChatRoom />} />
          <Route path="/talent/:id" element={<PageWrapper><TalentDetail /></PageWrapper>} />
          <Route path="/booking/:id" element={<PageWrapper><Booking /></PageWrapper>} />
          <Route path="/schedule" element={<PageWrapper><Schedule /></PageWrapper>} />
          <Route path="/schedule/calendar" element={<PageWrapper><FullCalendar /></PageWrapper>} />
          <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
          <Route path="/profile/wishlist" element={<PageWrapper><Wishlist /></PageWrapper>} />
          <Route path="/profile/history" element={<PageWrapper><AppointmentHistory /></PageWrapper>} />
          <Route path="/profile/my-reviews" element={<PageWrapper><MyReviews /></PageWrapper>} />
          <Route path="/profile/received-reviews" element={<PageWrapper><ReceivedReviews /></PageWrapper>} />
          <Route path="/notifications" element={<PageWrapper><Notifications /></PageWrapper>} />
        </Routes>
      </AnimatePresence>
      {!isChatRoom && !isBooking && !isTalentDetail && <BottomNav />}
    </div>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <WishlistProvider>
        <Router>
          <AppContent />
        </Router>
      </WishlistProvider>
    </ThemeProvider>
  );
}

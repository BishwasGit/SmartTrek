import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Treks from './pages/Treks';
import TrekDetail from './pages/TrekDetail';
import About from './pages/About';
import Onboarding from './pages/Onboarding';
import MyTreks from './pages/MyTreks';
import Preloader from './components/ui/Preloader';
import { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from 'sonner';
import ChatWidget from './components/chat/ChatWidget';

// App Component

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial asset loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Preloader />;

  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="onboarding" element={<Onboarding />} />

          {/* Placeholders */}
          <Route path="treks" element={<Treks />} />
          <Route path="treks/:slug" element={<TrekDetail />} />
          <Route path="about" element={<About />} />
          <Route path="profile" element={<Profile />} />
          <Route path="mytreks" element={<MyTreks />} />
        </Route>
      </Routes>
      <Toaster position="top-center" richColors />
      <ChatWidget />
    </AuthProvider>
  );
}

export default App;

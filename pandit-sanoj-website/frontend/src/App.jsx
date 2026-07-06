import { useState } from 'react';
import Cosmos from './components/Cosmos.jsx';
import Navbar from './components/Navbar.jsx';
import AuthModal from './components/AuthModal.jsx';
import Dashboard from './components/Dashboard.jsx';
import Hero from './sections/Hero.jsx';
import Services from './sections/Services.jsx';
import About from './sections/About.jsx';
import Consult from './sections/Consult.jsx';
import Footer from './sections/Footer.jsx';
import { getStoredUser, clearSession } from './api.js';

export default function App() {
  const [user, setUser] = useState(getStoredUser());
  const [modal, setModal] = useState(null); // null | 'login' | 'signup'
  const [view, setView] = useState('site'); // 'site' | 'dash'

  const handleAuth = (u, opts = {}) => {
    setUser(u);
    if (!opts.keepOpen) setModal(null);
    if (u.isAdmin) setView('dash');
  };

  const handleLogout = () => {
    clearSession();
    setUser(null);
    setView('site');
  };

  return (
    <>
      <Cosmos />
      <Navbar
        user={user}
        onLoginClick={() => setModal('login')}
        onLogout={handleLogout}
        onDashboard={() => setView('dash')}
      />
      <div className="shell">
        {view === 'dash' && user?.isAdmin ? (
          <Dashboard onBack={() => setView('site')} />
        ) : (
          <div className="site">
            <Hero user={user} onCta={() => (user ? (location.hash = '#consult') : setModal('signup'))} />
            <Services />
            <About />
            <Consult user={user} onCta={() => setModal('signup')} />
            <Footer />
          </div>
        )}
      </div>
      {modal && (
        <AuthModal mode={modal} setMode={setModal} onClose={() => setModal(null)} onAuth={handleAuth} />
      )}
    </>
  );
}

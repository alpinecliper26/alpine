
import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClipGrid from './components/ClipGrid';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import FloatingShapes from './components/FloatingShapes';
import EntrancePage from './components/EntrancePage';
import { MOCK_CLIPS } from './constants';
import { Category } from './types';

const App: React.FC = () => {
  const [hasEntered, setHasEntered] = useState(false);
  const [view, setView] = useState<'home' | 'vault'>('home');
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Check if user has already entered in this session to avoid showing intro on every internal navigation
  useEffect(() => {
    const entered = sessionStorage.getItem('alpine_entered');
    if (entered) {
      setHasEntered(true);
    }

    if (window.location.hash === '#vault') {
      setView('vault');
    }
  }, []);

  const handleEnter = () => {
    setHasEntered(true);
    sessionStorage.setItem('alpine_entered', 'true');
  };

  const filteredClips = useMemo(() => {
    return MOCK_CLIPS.filter(clip => {
      const matchesCategory = activeCategory === 'All' || clip.category === activeCategory;
      const matchesSearch = clip.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            clip.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const navigateToVault = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setView('vault');
    window.location.hash = 'vault';
  };

  const navigateToHome = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setView('home');
    window.location.hash = '';
  };

  const handleOpenContact = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setIsContactModalOpen(true);
  };

  if (!hasEntered) {
    return <EntrancePage onEnter={handleEnter} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-red-600 selection:text-white relative animate-fade-in">
      <FloatingShapes />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar 
          onSearch={setSearchQuery} 
          onNavigateHome={navigateToHome}
          onNavigateVault={navigateToVault}
          onContactClick={handleOpenContact}
          currentView={view}
          searchQuery={searchQuery}
        />
        
        <main className="flex-grow">
          {view === 'home' ? (
            <div className="animate-fade-in transition-all duration-500">
              <Hero onStartCreating={navigateToVault} />
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="flex items-center justify-between mb-12">
                  <h2 className="text-4xl font-black text-white border-l-8 border-red-600 pl-6 uppercase tracking-tighter italic">
                    New <span className="text-red-600">Drops</span>
                  </h2>
                  <button 
                    onClick={navigateToVault}
                    className="text-red-600 font-black uppercase tracking-widest text-sm hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    View Full Vault
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </div>
                <ClipGrid clips={filteredClips.slice(0, 3)} />
              </div>
            </div>
          ) : (
            <div className="animate-slide-up transition-all duration-700">
              {/* Vault Header */}
              <div className="bg-black/50 py-20 border-b border-slate-900 relative overflow-hidden backdrop-blur-sm">
                 <div className="absolute inset-0 opacity-20 pointer-events-none">
                   <div className="absolute -top-24 -left-24 w-96 h-96 bg-red-600 rounded-full blur-[120px]"></div>
                 </div>
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                   <h1 className="text-6xl md:text-8xl font-black text-white italic uppercase tracking-tighter mb-4">
                     The <span className="text-red-600">Vault</span>
                   </h1>
                   <p className="text-slate-500 text-lg font-bold tracking-widest uppercase flex items-center gap-3">
                     <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
                     Showing {filteredClips.length} High-Performance Assets
                   </p>
                 </div>
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Filter & Search Bar */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-12 gap-8 bg-slate-900/30 p-6 rounded-2xl border border-slate-800/50 backdrop-blur-sm">
                  <div className="flex flex-wrap gap-3">
                    {['All', 'MARVEL', 'WEBSERIES', 'CARS', 'F1', 'GAMES'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat as Category)}
                        className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 transform active:scale-95 border ${
                          activeCategory === cat 
                            ? 'bg-red-600 text-white shadow-xl shadow-red-900/40 border-red-500 scale-105' 
                            : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  
                  <div className="flex-grow max-w-md relative group">
                    <input
                      type="text"
                      placeholder="Search titles or descriptions..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-black/50 border border-slate-800 rounded-xl py-3 px-5 pl-12 focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all outline-none text-white text-sm font-bold tracking-tight placeholder:text-slate-700"
                    />
                    <svg 
                      className="w-5 h-5 text-slate-600 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-red-600 transition-colors" 
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>

                <ClipGrid clips={filteredClips} />
                
                {filteredClips.length === 0 && (
                  <div className="text-center py-32 animate-fade-in">
                    <h3 className="text-3xl font-black text-white italic uppercase tracking-tight mb-2">No Assets Found</h3>
                    <button 
                      onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
                      className="px-8 py-3 bg-slate-800 hover:bg-red-600 text-white font-black rounded-lg transition-all duration-300 flex items-center gap-2 mx-auto uppercase italic tracking-widest active:scale-95"
                    >
                      Reset All Filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>

        <Footer onContactClick={handleOpenContact} />
      </div>
      
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        .animate-slide-up { animation: slideUp 0.6s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default App;

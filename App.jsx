import React, { useState, useEffect } from 'react';
import { getUser, onAuthChange, handleAuthCallback, logout as identityLogout } from '@netlify/identity';

// Landing Components
import Navbar from './components/Navbar';
import LoginPage from './components/LoginPage';
import Hero from './components/Hero';
import Categories from './components/Categories';
import HowItWorks from './components/HowItWorks';
import FeaturedCreators from './components/FeaturedCreators';
import CreatorModal from './components/CreatorModal';
import WhyHireUp from './components/WhyHireUp';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import { FindWorkModal, HireCreatorModal } from './components/ActionModals';

// Creator Components
import MarketplaceNavbar from './components/marketplace/MarketplaceNavbar';
import JobMarketplace from './components/marketplace/JobMarketplace';
import MyApplications from './components/marketplace/MyApplications';
import MyProfile from './components/marketplace/MyProfile';
import MyLevel from './components/marketplace/MyLevel';

// Client Components
import ClientNavbar from './components/client/ClientNavbar';
import ClientOverview from './components/client/ClientOverview';
import PostJobWizard from './components/client/PostJobWizard';
import ApplicationsView from './components/client/ApplicationsView';
import HiringEscrowModal from './components/client/HiringEscrowModal';
import MyJobsClient from './components/client/MyJobsClient';
import ClientProfileView from './components/client/ClientProfileView';
import MessagesClient from './components/client/MessagesClient';

// Initial Datasets
import { JOBS_DATA, INITIAL_USER_PROFILE } from './data/jobsData';
import { INITIAL_CLIENT_PROFILE, INITIAL_CLIENT_JOBS } from './data/clientData';

export default function App() {
  // Global View State: 'landing' | 'creator' | 'client' | 'login'
  const [currentView, setCurrentView] = useState('landing');

  // Where to return once login succeeds
  const [postLoginView, setPostLoginView] = useState('landing');

  // Authenticated Identity User
  const [currentUser, setCurrentUser] = useState(() => getUser());

  // Process Identity redirect callbacks (confirmation/recovery/invite) & auth state changes
  useEffect(() => {
    handleAuthCallback().catch(() => {});
    const unsubscribe = onAuthChange((event, user) => {
      setCurrentUser(user);
    });
    return unsubscribe;
  }, []);

  const handleOpenLogin = () => {
    setPostLoginView(currentView === 'login' ? 'landing' : currentView);
    setCurrentView('login');
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setCurrentView(postLoginView);
  };

  const handleLogout = async () => {
    await identityLogout();
    setCurrentUser(null);
    setCurrentView('landing');
  };

  // Creator Dashboard Active Tab: 'find-work' | 'my-applications' | 'my-profile' | 'my-level'
  const [creatorTab, setCreatorTab] = useState('find-work');

  // Client Dashboard Active Tab: 'dashboard' | 'post-job' | 'my-jobs' | 'applications' | 'hired-creators' | 'messages' | 'profile'
  const [clientTab, setClientTab] = useState('dashboard');

  // State: Shared Jobs Feed (Combines initial creator jobs & client posted jobs)
  const [jobs, setJobs] = useState(() => {
    try {
      const saved = localStorage.getItem('hireup_jobs');
      return saved ? JSON.parse(saved) : [...INITIAL_CLIENT_JOBS, ...JOBS_DATA];
    } catch (e) {
      return [...INITIAL_CLIENT_JOBS, ...JOBS_DATA];
    }
  });

  // State: Shared Applications (Creator proposals)
  const [applications, setApplications] = useState(() => {
    try {
      const saved = localStorage.getItem('hireup_applications');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // State: Hired Projects & Escrow Payouts
  const [hiredProjects, setHiredProjects] = useState(() => {
    try {
      const saved = localStorage.getItem('hireup_hired_projects');
      return saved ? JSON.parse(saved) : [
        {
          id: 'proj-demo-1',
          jobTitle: 'YouTube Retention Video Editor',
          category: 'Video Editing',
          budget: '$1,200',
          creatorName: 'Alex Rivera',
          creatorAvatarBg: 'from-purple-600 to-indigo-700',
          creatorInitials: 'AR',
          creatorLevel: 'Level 3 • Pro Visual Creator',
          creatorRating: 4.98,
          status: 'Work In Progress',
          escrowStatus: 'Protected',
          deadline: '4 Days',
          startedDate: 'Yesterday'
        }
      ];
    } catch (e) {
      return [];
    }
  });

  // State: Creator Profile & XP Progression
  const [userProfile, setUserProfile] = useState(INITIAL_USER_PROFILE);

  // State: Client Profile
  const [clientProfile, setClientProfile] = useState(INITIAL_CLIENT_PROFILE);

  // Modal Hiring State
  const [hiringCreatorCandidate, setHiringCreatorCandidate] = useState(null);
  const [hiringJobContext, setHiringJobContext] = useState(null);

  // Landing Creator Modal
  const [selectedCreator, setSelectedCreator] = useState(null);
  const [findWorkOpen, setFindWorkOpen] = useState(false);
  const [hireCreatorOpen, setHireCreatorOpen] = useState(false);
  const [preselectedCreatorForHire, setPreselectedCreatorForHire] = useState(null);

  // Sync state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('hireup_jobs', JSON.stringify(jobs));
      localStorage.setItem('hireup_applications', JSON.stringify(applications));
      localStorage.setItem('hireup_hired_projects', JSON.stringify(hiredProjects));
    } catch (e) {
      console.error('Failed storing to localStorage', e);
    }
  }, [jobs, applications, hiredProjects]);

  // Handler: Creator applies for job
  const handleApplyJob = (newApplication) => {
    setApplications(prev => [newApplication, ...prev]);
  };

  // Handler: Client posts a new creative job
  const handleClientPostJob = (newJob) => {
    setJobs(prev => [newJob, ...prev]);
  };

  // Handler: Client hires a creator & locks Escrow
  const handleConfirmEscrow = (projectData) => {
    setHiredProjects(prev => [projectData, ...prev]);
    setHiringCreatorCandidate(null);
    setHiringJobContext(null);
    setClientTab('my-jobs');
  };

  // Handler: Client approves final delivery -> Release Payment & Award XP!
  const handleApproveDelivery = (projectId, ratingGiven, reviewText) => {
    // Update Hired Projects
    setHiredProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return { ...p, status: 'Completed', escrowStatus: 'Released' };
      }
      return p;
    }));

    // Award +250 XP to Creator & Increment completed jobs
    setUserProfile(prev => {
      const newXp = prev.xpCurrent + 250;
      let newLevel = prev.level;
      let newTitle = prev.levelTitle;

      if (newXp >= prev.xpNextLevel) {
        newLevel = prev.level + 1;
        newTitle = 'Master Creator';
      }

      return {
        ...prev,
        xpCurrent: newXp,
        level: newLevel,
        levelTitle: newTitle,
        completedJobs: prev.completedJobs + 1,
        totalEarned: '$16,050'
      };
    });
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 font-sans selection:bg-purple-600 selection:text-white flex flex-col justify-between pt-[36px]">
      
      {/* GLOBAL VIEW SWITCHER BAR */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-[#05070B] border-b border-white/5 py-1.5 px-4 text-center text-xs flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-semibold text-slate-300">HireUp Prototype Mode:</span>
          <span className="text-slate-500 font-mono text-[11px]">Demo Marketplace Loop</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setCurrentView('landing')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              currentView === 'landing' ? 'bg-purple-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Landing Page
          </button>
          <button
            onClick={() => { setCurrentView('creator'); setCreatorTab('find-work'); }}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              currentView === 'creator' ? 'bg-purple-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Creator View
          </button>
          <button
            onClick={() => { setCurrentView('client'); setClientTab('dashboard'); }}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              currentView === 'client' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Client Portal
          </button>
        </div>
      </div>

      {/* ================= VIEW 1: LANDING PAGE ================= */}
      {currentView === 'landing' && (
        <>
          <Navbar
            onOpenFindWork={() => { setCurrentView('creator'); setCreatorTab('find-work'); }}
            onOpenHireCreator={() => { setCurrentView('client'); setClientTab('dashboard'); }}
            currentUser={currentUser}
            onOpenLogin={handleOpenLogin}
            onLogout={handleLogout}
          />

          <main className="flex-grow">
            <Hero 
              onOpenFindWork={() => { setCurrentView('creator'); setCreatorTab('find-work'); }}
              onOpenHireCreator={() => { setCurrentView('client'); setClientTab('dashboard'); }}
            />

            <Categories 
              onSelectCategory={() => { setCurrentView('creator'); setCreatorTab('find-work'); }}
            />

            <HowItWorks 
              onGetStarted={() => { setCurrentView('creator'); setCreatorTab('find-work'); }}
            />

            <FeaturedCreators 
              onSelectCreator={(creator) => setSelectedCreator(creator)}
            />

            <WhyHireUp />

            <CtaBanner 
              onOpenFindWork={() => { setCurrentView('creator'); setCreatorTab('find-work'); }}
              onOpenHireCreator={() => { setCurrentView('client'); setClientTab('dashboard'); }}
            />
          </main>

          <Footer 
            onOpenCategory={() => { setCurrentView('creator'); setCreatorTab('find-work'); }}
          />

          {selectedCreator && (
            <CreatorModal 
              creator={selectedCreator}
              onClose={() => setSelectedCreator(null)}
              onHireDirect={(c) => { setCurrentView('client'); setClientTab('post-job'); }}
            />
          )}

          <FindWorkModal 
            isOpen={findWorkOpen}
            onClose={() => setFindWorkOpen(false)}
            onSelectCategory={() => { setFindWorkOpen(false); setCurrentView('creator'); }}
          />

          <HireCreatorModal 
            isOpen={hireCreatorOpen}
            onClose={() => setHireCreatorOpen(false)}
            preselectedCreator={preselectedCreatorForHire}
          />
        </>
      )}

      {/* ================= VIEW: LOGIN ================= */}
      {currentView === 'login' && (
        <LoginPage
          onLoginSuccess={handleLoginSuccess}
          onBackToHome={() => setCurrentView(postLoginView)}
        />
      )}

      {/* ================= VIEW 2: CREATOR DASHBOARD ================= */}
      {currentView === 'creator' && (
        <div className="min-h-screen flex flex-col justify-between bg-[#07090E]">
          <MarketplaceNavbar 
            activeTab={creatorTab}
            onTabChange={(tab) => setCreatorTab(tab)}
            onBackToHome={() => setCurrentView('landing')}
            applicationsCount={applications.length}
            userProfile={userProfile}
          />

          <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            {creatorTab === 'find-work' && (
              <JobMarketplace 
                applications={applications}
                onApplyJob={handleApplyJob}
              />
            )}

            {creatorTab === 'my-applications' && (
              <MyApplications 
                applications={applications}
                onBrowseJobs={() => setCreatorTab('find-work')}
              />
            )}

            {creatorTab === 'my-profile' && (
              <MyProfile 
                userProfile={userProfile}
              />
            )}

            {creatorTab === 'my-level' && (
              <MyLevel 
                userProfile={userProfile}
              />
            )}
          </main>

          <Footer onOpenCategory={() => setCreatorTab('find-work')} />
        </div>
      )}

      {/* ================= VIEW 3: CLIENT DASHBOARD ================= */}
      {currentView === 'client' && (
        <div className="min-h-screen flex flex-col justify-between bg-[#07090E]">
          <ClientNavbar 
            activeTab={clientTab}
            onTabChange={(tab) => setClientTab(tab)}
            clientProfile={clientProfile}
            onSwitchView={(v) => setCurrentView(v)}
            applicationsCount={applications.length}
          />

          <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            {clientTab === 'dashboard' && (
              <ClientOverview 
                clientProfile={clientProfile}
                jobs={jobs}
                applications={applications}
                hiredCreators={hiredProjects}
                onPostJobClick={() => setClientTab('post-job')}
                onViewJob={(j) => setClientTab('applications')}
              />
            )}

            {clientTab === 'post-job' && (
              <PostJobWizard 
                onJobPosted={handleClientPostJob}
                onViewCreatorProfile={(c) => setSelectedCreator(c)}
                onHireCreatorDirect={(c, j) => {
                  setHiringCreatorCandidate(c);
                  setHiringJobContext(j);
                }}
              />
            )}

            {clientTab === 'applications' && (
              <ApplicationsView 
                applications={applications}
                onViewCreatorProfile={(c) => setSelectedCreator(c)}
                onHireCreator={(c) => setHiringCreatorCandidate(c)}
                onOpenMessage={() => setClientTab('messages')}
              />
            )}

            {clientTab === 'my-jobs' && (
              <MyJobsClient 
                jobs={jobs}
                hiredProjects={hiredProjects}
                onPostJobClick={() => setClientTab('post-job')}
                onApproveDelivery={handleApproveDelivery}
              />
            )}

            {clientTab === 'hired-creators' && (
              <MyJobsClient 
                jobs={jobs}
                hiredProjects={hiredProjects}
                onPostJobClick={() => setClientTab('post-job')}
                onApproveDelivery={handleApproveDelivery}
              />
            )}

            {clientTab === 'messages' && (
              <MessagesClient />
            )}

            {clientTab === 'profile' && (
              <ClientProfileView clientProfile={clientProfile} />
            )}
          </main>

          <Footer onOpenCategory={() => setClientTab('dashboard')} />

          {/* Hiring Escrow Simulation Modal */}
          {hiringCreatorCandidate && (
            <HiringEscrowModal 
              creator={hiringCreatorCandidate}
              job={hiringJobContext}
              isOpen={!!hiringCreatorCandidate}
              onClose={() => setHiringCreatorCandidate(null)}
              onConfirmEscrow={handleConfirmEscrow}
            />
          )}

          {/* Creator Profile Modal */}
          {selectedCreator && (
            <CreatorModal 
              creator={selectedCreator}
              onClose={() => setSelectedCreator(null)}
              onHireDirect={(c) => {
                setSelectedCreator(null);
                setHiringCreatorCandidate(c);
              }}
            />
          )}
        </div>
      )}

    </div>
  );
}

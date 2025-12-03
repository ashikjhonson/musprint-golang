import { UserProvider, useUser } from './context/UserContext';
import WeekSection from './components/WeekSection';
import { roadmapData } from './data/roadmapData';
import './App.css';

function AppContent() {
  const { getCompletedCount } = useUser();

  // Calculate progress based on completed days
  const totalDays = 30;
  const completedDays = getCompletedCount();

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <img 
                src="https://go.dev/blog/go-brand/Go-Logo/PNG/Go-Logo_Blue.png" 
                alt="Go Logo" 
                className="go-logo"
              />
            </div>
            <div className="header-text">
              <h1 className="main-title">{roadmapData.title}</h1>
              <p className="subtitle">{roadmapData.subtitle}</p>
              {/* <div className="outcome-badge">
                <span className="outcome-icon">🎯</span>
                <span>{roadmapData.outcome}</span>
              </div> */}
            </div>
          </div>

          <div className="progress-section">
            <div className="progress-info">
              <span>Your Progress</span>
              <span>{completedDays}/{totalDays} Days</span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${(completedDays / totalDays) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="roadmap-content">
            {roadmapData.weeks.map((week) => (
              <WeekSection key={week.id} week={week} />
            ))}
          </div>
          
          <footer className="app-footer">
            <div className="footer-content">
              <p>🚀 Stay consistent, build projects, and transform into a Go developer!</p>
              <p className="footer-note">Click on any day to expand and see details. Mark days as complete to track your progress.</p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}

export default App;

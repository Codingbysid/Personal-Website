import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import { ThreeProvider } from './components/ThreeToggle';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';
const LabPage = React.lazy(() => import('./pages/LabPage'));

function App() {
  return (
    <Router>
      <ThreeProvider>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/lab"
            element={
              <Suspense fallback={<div className="p-8 text-gray-600">Loading lab…</div>}>
                <LabPage />
              </Suspense>
            }
          />
          </Routes>
          <Footer />
        </div>
      </ThreeProvider>
    </Router>
  );
}

export default App;
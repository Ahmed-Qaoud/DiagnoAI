import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { ReportProvider } from './context/ReportContext';
import ErrorBoundary from './components/ErrorBoundary';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const Upload = lazy(() => import('./pages/Upload'));
const Results = lazy(() => import('./pages/Results'));
const ManualEntry = lazy(() => import('./pages/ManualEntry'));
const About = lazy(() => import('./pages/About'));
const SecurityDashboard = lazy(() => import('./pages/SecurityDashboard'));

function App() {
    return (
        <ErrorBoundary>
            <ThemeProvider>
                <AuthProvider>
                    <ReportProvider>
                        <Router>
                            <div className="min-h-screen flex flex-col transition-colors duration-300">
                                <Navbar />
                                <main className="flex-grow pt-16">
                                    <Suspense fallback={
                                        <div className="flex h-screen items-center justify-center bg-slate-50 dark:bg-navy-950">
                                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-hospital-500"></div>
                                        </div>
                                    }>
                                        <Routes>
                                            <Route path="/" element={<Home />} />
                                            <Route path="/upload" element={
                                                <ProtectedRoute>
                                                    <Upload />
                                                </ProtectedRoute>
                                            } />
                                            <Route path="/results" element={
                                                <ProtectedRoute>
                                                    <Results />
                                                </ProtectedRoute>
                                            } />
                                            <Route path="/manual-entry" element={
                                                <ProtectedRoute>
                                                    <ManualEntry />
                                                </ProtectedRoute>
                                            } />
                                            <Route path="/about" element={<About />} />
                                            <Route path="/security" element={
                                                <ProtectedRoute>
                                                    <SecurityDashboard />
                                                </ProtectedRoute>
                                            } />
                                        </Routes>
                                    </Suspense>
                                </main>
                                <Footer />
                            </div>
                        </Router>
                    </ReportProvider>
                </AuthProvider>
            </ThemeProvider>
        </ErrorBoundary>
    );
}

export default App;

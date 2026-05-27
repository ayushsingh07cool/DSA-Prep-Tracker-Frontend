import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/common/Sidebar';

// Pages
import Dashboard from './pages/Dashboard';
import AllProblems from './pages/AllProblems';
import AddProblem from './pages/AddProblem';
import EditProblem from './pages/EditProblem';
import ProblemDetail from './pages/ProblemDetail';
import RevisionQueue from './pages/RevisionQueue';

function Layout({ children }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-60 p-6 lg:p-8 max-w-7xl">
        {children}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#161d35',
            color: '#e2e8f0',
            border: '1px solid #263054',
            fontFamily: '"DM Sans", sans-serif',
            fontSize: '14px',
          },
          success: { iconTheme: { primary: '#00e5ff', secondary: '#0a0e1a' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#0a0e1a' } },
        }}
      />
      <Routes>
        <Route path="/" element={<Layout><Dashboard /></Layout>} />
        <Route path="/problems" element={<Layout><AllProblems /></Layout>} />
        <Route path="/problems/:id" element={<Layout><ProblemDetail /></Layout>} />
        <Route path="/problems/:id/edit" element={<Layout><EditProblem /></Layout>} />
        <Route path="/add" element={<Layout><AddProblem /></Layout>} />
        <Route path="/revision" element={<Layout><RevisionQueue /></Layout>} />
        {/* 404 */}
        <Route path="*" element={
          <Layout>
            <div className="text-center p-16">
              <div className="text-6xl font-display font-bold text-surface-600 mb-4">404</div>
              <p className="text-slate-500">Page not found</p>
            </div>
          </Layout>
        } />
      </Routes>
    </BrowserRouter>
  );
}

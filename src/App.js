import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/Dashboard';
import ClaimsListPage from './pages/ClaimsList';
import ClaimDetailPage from './pages/ClaimDetail';
import Layout from './components/Layout';
function App() {
  return (
    /* using react router to stop the browser re-loading for every page */
    //every page is wraped in <layout>
    <BrowserRouter> {/* wrapper to activate routing */}
      <Routes> {/* container to hold all the route definitions | Maps a URL path to a component  */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Layout><DashboardPage /></Layout>} />
        <Route path="/claims" element={<Layout><ClaimsListPage /></Layout>} />
        <Route path="/claims/:id" element={<Layout><ClaimDetailPage /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}


export default App;

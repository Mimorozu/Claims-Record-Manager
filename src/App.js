import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/Dashboard';
import ClaimsListPage from './pages/ClaimsList';
import ClaimDetailPage from './pages/ClaimDetail';
import Layout from './components/Layout';
import NewClaimPage from './pages/NewClaimPage';
import { ClaimsProvider } from './context/ClaimsContext'; // DATA PROVIDER
function App() {
  return (
    /* using react router to stop the browser re-loading for every page */
    //every page is wraped in <layout>
    <ClaimsProvider> {/* DATA PROVIDER */}
      <BrowserRouter> {/* wrapper to activate routing */}
        <Routes> {/* container to hold all the route definitions | Maps a URL path to a component  */}
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<Layout><DashboardPage /></Layout>} />
          <Route path="/claims" element={<Layout><ClaimsListPage /></Layout>} />
          <Route path="/claims/new" element={<Layout><NewClaimPage /></Layout>} />
          <Route path="/claims/:id" element={<Layout><ClaimDetailPage /></Layout>} />
          <Route path="/claims/:id/edit" element={<Layout><NewClaimPage /></Layout>} />
        </Routes>
      </BrowserRouter>
    </ClaimsProvider>
  );
}


export default App;

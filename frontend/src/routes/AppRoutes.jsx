import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import { PageLoader } from '../components/ui/Loader';

const HomePage = lazy(() => import('../pages/Home/HomePage'));
const DashboardPage = lazy(() => import('../pages/Dashboard/DashboardPage'));
const UsersPage = lazy(() => import('../pages/Users/UsersPage'));
const AddUserPage = lazy(() => import('../pages/AddUser/AddUserPage'));
const EditUserPage = lazy(() => import('../pages/EditUser/EditUserPage'));
const HealthPage = lazy(() => import('../pages/Health/HealthPage'));
const MetricsPage = lazy(() => import('../pages/Metrics/MetricsPage'));
const SettingsPage = lazy(() => import('../pages/Settings/SettingsPage'));
const NotFoundPage = lazy(() => import('../pages/NotFound/NotFoundPage'));

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader label="Loading page..." />}>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/users/new" element={<AddUserPage />} />
          <Route path="/users/:id/edit" element={<EditUserPage />} />
          <Route path="/health" element={<HealthPage />} />
          <Route path="/metrics" element={<MetricsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

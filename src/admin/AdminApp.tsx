import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AdminUser } from './types';
import { AdminAction, can } from './lib/permissions';
import { authService } from './services/systemService';
import { ToastProvider } from './components/Toast';
import { AdminLayout } from './layout/AdminLayout';
import { LoginPage } from './features/auth/LoginPage';
import { ForgotPasswordPage } from './features/auth/ForgotPasswordPage';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { ApplicationsPage } from './features/applications/ApplicationsPage';
import { ApplicationDetailPage } from './features/applications/ApplicationDetailPage';
import { ApplicationNewPage } from './features/applications/ApplicationNewPage';
import { OpportunitiesPage } from './features/opportunities/OpportunitiesPage';
import { OpportunityFormPage } from './features/opportunities/OpportunityFormPage';
import { CoursesPage } from './features/courses/CoursesPage';
import { CourseFormPage } from './features/courses/CourseFormPage';
import { NewsPage } from './features/content/NewsPage';
import { GalleryPage } from './features/content/GalleryPage';
import { ResourcesPage } from './features/content/ResourcesPage';
import { AboutEditorPage } from './features/site-pages/AboutEditorPage';
import { LegalPagesPage } from './features/site-pages/LegalPagesPage';
import { SiteHomePage } from './features/site-pages/SiteHomePage';
import { MessagesPage } from './features/messages/MessagesPage';
import { SubscribersPage } from './features/messages/SubscribersPage';
import { NotificationsPage } from './features/messages/NotificationsPage';
import { UsersPage } from './features/users/UsersPage';
import { UserDetailPage } from './features/users/UserDetailPage';
import { StaffPage } from './features/staff/StaffPage';
import { SettingsPage } from './features/settings/SettingsPage';
import { ActivityLogPage } from './features/settings/ActivityLogPage';
import { AccessDeniedPage } from './features/AccessDeniedPage';
import { NotFoundAdminPage } from './features/NotFoundAdminPage';

const RequireAuth: React.FC<{ user: AdminUser | null; children: React.ReactNode }> = ({
  user,
  children,
}) => {
  const location = useLocation();
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }
  return <>{children}</>;
};

const RequirePermission: React.FC<{
  user: AdminUser;
  permission: AdminAction;
  children: React.ReactNode;
}> = ({ user, permission, children }) => {
  if (!can(user.role, permission)) {
    return <AccessDeniedPage />;
  }
  return <>{children}</>;
};

export default function AdminApp() {
  const [user, setUser] = useState<AdminUser | null>(() => authService.getCurrentUser());

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'ATIRC Admin Panel';

    let meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    let created = false;
    const prevContent = meta?.getAttribute('content') ?? null;

    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      document.head.appendChild(meta);
      created = true;
    }
    meta.content = 'noindex, nofollow';

    return () => {
      document.title = prevTitle;
      if (created && meta) {
        meta.remove();
      } else if (meta && prevContent !== null) {
        meta.content = prevContent;
      }
    };
  }, []);

  const handleLogin = (loggedInUser: AdminUser) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <ToastProvider>
      <BrowserRouter basename="/weare/admin/secure">
        <Routes>
          <Route
            path="/login"
            element={user ? <Navigate to="/" replace /> : <LoginPage onLogin={handleLogin} />}
          />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          <Route
            element={
              <RequireAuth user={user}>
                {user && <AdminLayout user={user} onLogout={handleLogout} />}
              </RequireAuth>
            }
          >
            <Route
              index
              element={user ? <DashboardPage user={user} /> : null}
            />

            {/* Applications */}
            <Route
              path="applications"
              element={
                user && (
                  <RequirePermission user={user} permission="applications:view">
                    <ApplicationsPage user={user} />
                  </RequirePermission>
                )
              }
            />
            <Route
              path="applications/new"
              element={
                user && (
                  <RequirePermission user={user} permission="applications:add">
                    <ApplicationNewPage />
                  </RequirePermission>
                )
              }
            />
            <Route
              path="applications/:id"
              element={
                user && (
                  <RequirePermission user={user} permission="applications:view">
                    <ApplicationDetailPage user={user} />
                  </RequirePermission>
                )
              }
            />

            {/* Opportunities */}
            <Route
              path="opportunities"
              element={
                user && (
                  <RequirePermission user={user} permission="opportunities:view">
                    <OpportunitiesPage user={user} />
                  </RequirePermission>
                )
              }
            />
            <Route
              path="opportunities/new"
              element={
                user && (
                  <RequirePermission user={user} permission="opportunities:edit">
                    <OpportunityFormPage user={user} />
                  </RequirePermission>
                )
              }
            />
            <Route
              path="opportunities/:id"
              element={
                user && (
                  <RequirePermission user={user} permission="opportunities:edit">
                    <OpportunityFormPage user={user} />
                  </RequirePermission>
                )
              }
            />

            {/* Courses & Enrolments */}
            <Route
              path="courses"
              element={
                user && (
                  <RequirePermission user={user} permission="courses:view">
                    <CoursesPage user={user} />
                  </RequirePermission>
                )
              }
            />
            <Route
              path="courses/new"
              element={
                user && (
                  <RequirePermission user={user} permission="courses:edit">
                    <CourseFormPage user={user} />
                  </RequirePermission>
                )
              }
            />
            <Route
              path="courses/:id"
              element={
                user && (
                  <RequirePermission user={user} permission="courses:edit">
                    <CourseFormPage user={user} />
                  </RequirePermission>
                )
              }
            />

            {/* Content */}
            <Route
              path="content/news"
              element={
                user && (
                  <RequirePermission user={user} permission="content:manage">
                    <NewsPage />
                  </RequirePermission>
                )
              }
            />
            <Route
              path="content/gallery"
              element={
                user && (
                  <RequirePermission user={user} permission="content:manage">
                    <GalleryPage />
                  </RequirePermission>
                )
              }
            />
            <Route
              path="content/resources"
              element={
                user && (
                  <RequirePermission user={user} permission="content:manage">
                    <ResourcesPage />
                  </RequirePermission>
                )
              }
            />

            {/* Website pages */}
            <Route
              path="site/about"
              element={
                user && (
                  <RequirePermission user={user} permission="about:manage">
                    <AboutEditorPage />
                  </RequirePermission>
                )
              }
            />
            <Route
              path="site/legal"
              element={
                user && (
                  <RequirePermission user={user} permission="legal:view">
                    <LegalPagesPage user={user} />
                  </RequirePermission>
                )
              }
            />
            <Route
              path="site/home"
              element={
                user && (
                  <RequirePermission user={user} permission="site:home">
                    <SiteHomePage />
                  </RequirePermission>
                )
              }
            />

            {/* Communication */}
            <Route
              path="messages"
              element={
                user && (
                  <RequirePermission user={user} permission="messages:manage">
                    <MessagesPage />
                  </RequirePermission>
                )
              }
            />
            <Route
              path="subscribers"
              element={
                user && (
                  <RequirePermission user={user} permission="subscribers:manage">
                    <SubscribersPage />
                  </RequirePermission>
                )
              }
            />
            <Route
              path="notifications"
              element={
                user && (
                  <RequirePermission user={user} permission="notifications:send">
                    <NotificationsPage />
                  </RequirePermission>
                )
              }
            />

            {/* People */}
            <Route
              path="users"
              element={
                user && (
                  <RequirePermission user={user} permission="users:manage">
                    <UsersPage />
                  </RequirePermission>
                )
              }
            />
            <Route
              path="users/:id"
              element={
                user && (
                  <RequirePermission user={user} permission="users:manage">
                    <UserDetailPage />
                  </RequirePermission>
                )
              }
            />
            <Route
              path="staff"
              element={
                user && (
                  <RequirePermission user={user} permission="staff:manage">
                    <StaffPage user={user} />
                  </RequirePermission>
                )
              }
            />

            {/* System */}
            <Route
              path="settings"
              element={
                user && (
                  <RequirePermission user={user} permission="settings:view">
                    <SettingsPage user={user} />
                  </RequirePermission>
                )
              }
            />
            <Route
              path="activity"
              element={
                user && (
                  <RequirePermission user={user} permission="activity:view">
                    <ActivityLogPage />
                  </RequirePermission>
                )
              }
            />

            <Route path="*" element={<NotFoundAdminPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}

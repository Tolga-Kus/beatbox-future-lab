import { Routes, Route, Navigate } from 'react-router-dom'
import { ProtectedRoute } from './ProtectedRoute'
import { RoleBasedRoute } from './RoleBasedRoute'

// Layouts
import { PublicLayout } from '@/components/layout/PublicLayout'
import { DashboardLayout } from '@/components/layout/DashboardLayout'

// Public pages
import { HomePage } from '@/pages/public/HomePage'
import { PricingPage } from '@/pages/public/PricingPage'
import { FridayLivePublicPage } from '@/pages/public/FridayLivePublicPage'
import { PilotPage } from '@/pages/public/PilotPage'
import { YouthCentersPage } from '@/pages/public/YouthCentersPage'
import { SchoolsPage } from '@/pages/public/SchoolsPage'
import { ParentsPage } from '@/pages/public/ParentsPage'
import { SafetyPage } from '@/pages/public/SafetyPage'
import { ContactPage } from '@/pages/public/ContactPage'
import { LoginPage } from '@/pages/public/LoginPage'
import { ResetPasswordPage } from '@/pages/public/ResetPasswordPage'

// App pages
import { DashboardPage } from '@/pages/app/DashboardPage'
import { FridayLiveLabPage } from '@/pages/app/FridayLiveLabPage'
import { WeeklyModulesPage } from '@/pages/app/WeeklyModulesPage'
import { ModuleDetailPage } from '@/pages/app/ModuleDetailPage'
import { CreativePathsPage } from '@/pages/app/CreativePathsPage'
import { ChallengesPage } from '@/pages/app/ChallengesPage'
import { AiLabPage } from '@/pages/app/AiLabPage'
import { SocialLabPage } from '@/pages/app/SocialLabPage'
import { GalleryPage } from '@/pages/app/GalleryPage'
import { UploadProjectPage } from '@/pages/app/UploadProjectPage'
import { RankingPage } from '@/pages/app/RankingPage'
import { BadgesPage } from '@/pages/app/BadgesPage'
import { CertificatesPage } from '@/pages/app/CertificatesPage'
import { GroupRoomPage } from '@/pages/app/GroupRoomPage'
import { ForumPage } from '@/pages/app/ForumPage'
import { FacilitatorPage } from '@/pages/app/FacilitatorPage'
import { OrganizationHomePage } from '@/pages/app/OrganizationHomePage'

// Admin pages
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage'
import { AdminOrganizationsPage } from '@/pages/admin/AdminOrganizationsPage'
import { AdminModulesPage } from '@/pages/admin/AdminModulesPage'
import { AdminLiveSessionsPage } from '@/pages/admin/AdminLiveSessionsPage'
import { AdminChallengesPage } from '@/pages/admin/AdminChallengesPage'
import { AdminUploadsPage } from '@/pages/admin/AdminUploadsPage'
import { AdminContactsPage } from '@/pages/admin/AdminContactsPage'

export function AppRoutes() {
  return (
    <Routes>
      {/* ===================== PUBLIC ===================== */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/preise" element={<PricingPage />} />
        <Route path="/friday-live" element={<FridayLivePublicPage />} />
        <Route path="/pilot" element={<PilotPage />} />
        <Route path="/fuer-jugendzentren" element={<YouthCentersPage />} />
        <Route path="/fuer-schulen" element={<SchoolsPage />} />
        <Route path="/fuer-eltern" element={<ParentsPage />} />
        <Route path="/sicherheit" element={<SafetyPage />} />
        <Route path="/kontakt" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Route>

      {/* ===================== APP ======================== */}
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/app/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="friday-live" element={<FridayLiveLabPage />} />
        <Route path="module" element={<WeeklyModulesPage />} />
        <Route path="module/:id" element={<ModuleDetailPage />} />
        <Route path="kreativpfade" element={<CreativePathsPage />} />
        <Route path="challenges" element={<ChallengesPage />} />
        <Route path="ki-lab" element={<AiLabPage />} />
        <Route path="social-lab" element={<SocialLabPage />} />
        <Route path="galerie" element={<GalleryPage />} />
        <Route path="upload" element={<UploadProjectPage />} />
        <Route path="ranking" element={<RankingPage />} />
        <Route path="badges" element={<BadgesPage />} />
        <Route path="zertifikate" element={<CertificatesPage />} />
        <Route path="gruppenraum" element={<GroupRoomPage />} />
        <Route path="forum" element={<ForumPage />} />
        <Route path="jugendzentrum" element={<OrganizationHomePage />} />

        {/* Facilitator-only */}
        <Route
          path="betreuer"
          element={
            <RoleBasedRoute allowedRoles={['admin', 'facilitator']}>
              <FacilitatorPage />
            </RoleBasedRoute>
          }
        />

        {/* Admin-only */}
        <Route
          path="admin"
          element={
            <RoleBasedRoute allowedRoles={['admin']}>
              <AdminDashboardPage />
            </RoleBasedRoute>
          }
        />
        <Route
          path="admin/organisationen"
          element={
            <RoleBasedRoute allowedRoles={['admin']}>
              <AdminOrganizationsPage />
            </RoleBasedRoute>
          }
        />
        <Route
          path="admin/module"
          element={
            <RoleBasedRoute allowedRoles={['admin']}>
              <AdminModulesPage />
            </RoleBasedRoute>
          }
        />
        <Route
          path="admin/live-sessions"
          element={
            <RoleBasedRoute allowedRoles={['admin']}>
              <AdminLiveSessionsPage />
            </RoleBasedRoute>
          }
        />
        <Route
          path="admin/challenges"
          element={
            <RoleBasedRoute allowedRoles={['admin']}>
              <AdminChallengesPage />
            </RoleBasedRoute>
          }
        />
        <Route
          path="admin/uploads"
          element={
            <RoleBasedRoute allowedRoles={['admin']}>
              <AdminUploadsPage />
            </RoleBasedRoute>
          }
        />
        <Route
          path="admin/kontakte"
          element={
            <RoleBasedRoute allowedRoles={['admin']}>
              <AdminContactsPage />
            </RoleBasedRoute>
          }
        />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

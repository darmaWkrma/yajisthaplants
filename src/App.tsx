import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { I18nProvider } from "./contexts/i18n";
import { AuthProvider } from "./contexts/AuthProvider";
import SharedLayout from "./components/SharedLayout";
import LoginPage from "./pages/Login";
import ServicesPage from "./pages/Services";
import ProjectsPage from "./pages/Projects";
import ContactPage from "./pages/Contact";
import CollectionPage from "./pages/Collection";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminServicesPage from "./pages/admin/Services";
import AdminProjectsPage from "./pages/admin/Projects";
import AdminSettingsPage from "./pages/admin/Settings";
import AdminMessagesPage from "./pages/admin/Messages";
import AdminCollectionPage from "./pages/admin/Collection";
import ErrorBoundary from "./components/ErrorBoundary";

const queryClient = new QueryClient();

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <I18nProvider>
            <AuthProvider>
              <Routes>
                <Route path="/" element={<SharedLayout />}>
                  <Route index element={<Index />} />
                  <Route path="services" element={<ServicesPage />} />
                  <Route path="projects" element={<ProjectsPage />} />
                  <Route path="collection" element={<CollectionPage />} />
                  <Route path="contact" element={<ContactPage />} />
                </Route>
                <Route path="/login" element={<LoginPage />} />
                
                <Route path="/admin" element={<ProtectedRoute />}>
                  <Route element={<AdminLayout />}>
                    <Route index element={<Navigate to="/admin/dashboard" replace />} />
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="services" element={<AdminServicesPage />} />
                    <Route path="projects" element={<AdminProjectsPage />} />
                    <Route path="collection" element={<AdminCollectionPage />} />
                    <Route path="messages" element={<AdminMessagesPage />} />
                    <Route path="settings" element={<AdminSettingsPage />} />
                  </Route>
                </Route>

                <Route path="*" element={<NotFound />} />
              </Routes>
            </AuthProvider>
          </I18nProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AdminLayout } from "./components/admin/AdminLayout";
import { ArticlesProvider } from "@/contexts/ArticlesContext";
import { lazy, Suspense } from "react";

// --- COMPONENTE LAZY ---
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center text-gray-500 pt-20">
    Se încarcă...
  </div>
);

const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const News = lazy(() => import("./pages/News"));
const Contact = lazy(() => import("./pages/Contact"));
const Login = lazy(() => import("./pages/Login"));
const PracticeAreaDetail = lazy(() => import("./pages/PracticeAreaDetail"));
const DomeniiDePractica = lazy(() => import("./pages/Services"));

const ArticleDetail = lazy(() =>
  import("./pages/ArticleDetail").then((module) => ({
    default: module.ArticleDetail,
  }))
);
const AdminArticles = lazy(() =>
  import("./pages/admin/AdminArticles").then((module) => ({
    default: module.AdminArticles,
  }))
);
const AdminArticleNew = lazy(() =>
  import("./pages/admin/AdminArticleNew").then((module) => ({
    default: module.AdminArticleNew,
  }))
);
const AdminArticleEdit = lazy(() =>
  import("./pages/admin/AdminArticleEdit").then((module) => ({
    default: module.AdminArticleEdit,
  }))
);

const queryClient = new QueryClient();

// --- LAYOUT-URI ---

// Layout pentru site (Navbar + Conținut + Footer)
const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

const App = () => {
  const { language } = useLanguage();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <ArticlesProvider>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* --- TOATE RUTELE CARE AU NAVBAR ȘI FOOTER --- */}
                  <Route element={<MainLayout />}>
                    {/* Pagini Publice */}
                    <Route
                      path="/"
                      element={
                        <Navigate
                          to={language === "ro" ? "/despre" : "/about"}
                          replace
                        />
                      }
                    />
                    <Route path="/despre" element={<About />} />
                    <Route path="/about" element={<About />} />
                    <Route
                      path="/domenii-de-practica"
                      element={<DomeniiDePractica />}
                    />
                    <Route
                      path="/domenii-de-practica/:id"
                      element={<PracticeAreaDetail />}
                    />
                    <Route path="/legal-services" element={<Services />} />
                    <Route
                      path="/legal-services/:id"
                      element={<PracticeAreaDetail />}
                    />
                    <Route path="/noutati" element={<News />} />
                    <Route path="/noutati/:slug" element={<ArticleDetail />} />
                    <Route path="/news" element={<News />} />
                    <Route path="/news/:slug" element={<ArticleDetail />} />
                    <Route path="/contact" element={<Contact />} />

                    {/* --- ADMIN (Mutat aici pentru a păstra Navbar-ul principal) --- */}
                    <Route
                      path="/admin"
                      element={
                        <ProtectedRoute>
                          <Navigate to="/admin/articles" replace />
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/admin/articles"
                      element={
                        <ProtectedRoute>
                          <AdminLayout>
                            <AdminArticles />
                          </AdminLayout>
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/admin/articles/new"
                      element={
                        <ProtectedRoute>
                          <AdminLayout>
                            <AdminArticleNew />
                          </AdminLayout>
                        </ProtectedRoute>
                      }
                    />

                    <Route
                      path="/admin/articles/edit/:id"
                      element={
                        <ProtectedRoute>
                          <AdminLayout>
                            <AdminArticleEdit />
                          </AdminLayout>
                        </ProtectedRoute>
                      }
                    />
                  </Route>

                  {/* --- PAGINI FĂRĂ NAVBAR (Login, 404) --- */}
                  <Route path="/login" element={<Login />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </ArticlesProvider>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import About from "./pages/About";
import Services from "./pages/Services";
import News from "./pages/News";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import PracticeAreaDetail from "./pages/PracticeAreaDetail";
import DomeniiDePractica from "./pages/Services";
import { useLanguage } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AdminLayout } from "./components/admin/AdminLayout";
import { AdminArticles } from "./pages/admin/AdminArticles";
import { ArticlesProvider } from "@/contexts/ArticlesContext";

// --- IMPORTĂ COMPONENTELE LIPSĂ (Dacă nu le ai, trebuie create!) ---
import { AdminArticleEdit } from "./pages/admin/AdminArticleEdit";
import { ArticleDetail } from "./pages/ArticleDetail";

// PENTRU TEST, poți folosi componente dummy temporar:

const queryClient = new QueryClient();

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
              <Navbar />
              <Routes>
                {/* --- 1. RUTE PUBLICE --- */}

                <Route
                  path="/"
                  element={
                    <Navigate
                      to={language === "ro" ? "/despre" : "/about"}
                      replace
                    />
                  }
                />

                {/* --- RUTE PUBLICE RO --- */}
                <Route path="/despre" element={<About />} />
                <Route
                  path="/domenii-de-practica"
                  element={<DomeniiDePractica />}
                />
                <Route
                  path="/domenii-de-practica/:id"
                  element={<PracticeAreaDetail />}
                />

                {/* LISTA DE ȘTIRI */}
                <Route path="/noutati" element={<News />} />
                {/* ⚠️ ADĂUGAT: VIZUALIZARE ARTICOL INDIVIDUAL RO */}
                <Route path="/noutati/:slug" element={<ArticleDetail />} />

                {/* --- RUTE PUBLICE EN --- */}
                <Route path="/about" element={<About />} />
                <Route path="/legal-services" element={<Services />} />
                <Route
                  path="/legal-services/:id"
                  element={<PracticeAreaDetail />}
                />

                {/* LISTA DE ȘTIRI EN */}
                <Route path="/news" element={<News />} />
                {/* ⚠️ ADĂUGAT: VIZUALIZARE ARTICOL INDIVIDUAL EN */}
                <Route path="/news/:slug" element={<ArticleDetail />} />

                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />

                {/* --- 2. RUTE ADMIN (PROTEJATE) --- */}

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

                {/* ⚠️ ADĂUGAT: RUTA PENTRU CREARE ARTICOL */}
                <Route
                  path="/admin/articles/new"
                  element={
                    <ProtectedRoute>
                      <AdminLayout>
                        {/* Aici vine componenta cu formularul gol */}
                        <AdminArticleEdit />
                      </AdminLayout>
                    </ProtectedRoute>
                  }
                />

                {/* ⚠️ ADĂUGAT: RUTA PENTRU EDITARE ARTICOL (cu ID dinamic) */}
                <Route
                  path="/admin/articles/edit/:id"
                  element={
                    <ProtectedRoute>
                      <AdminLayout>
                        {/* Aici vine componenta cu formularul pre-completat */}
                        <AdminArticleEdit />
                      </AdminLayout>
                    </ProtectedRoute>
                  }
                />

                {/* --- 3. RUTA 404 --- */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
              <Footer />
            </ArticlesProvider>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

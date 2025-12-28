import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock, Mail, ArrowRight, ShieldCheck, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

import officeImage from "@/assets/login2.webp";
import logo from "@/assets/logo.webp";

export default function Login() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const { toast } = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/admin/articles", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await login(email, password);

    if (success) {
      toast({
        title: t("Bun venit!", "Welcome back!"),
        description: t("Autentificare reușită.", "Login successful."),
        className: "bg-green-50 border-green-200 text-green-900",
      });
      navigate("/admin/articles");
    } else {
      toast({
        title: t("Eroare de autentificare", "Authentication Error"),
        description: t(
          "Email sau parolă incorectă",
          "Invalid email or password"
        ),
        variant: "destructive",
      });
    }
    setLoading(false);
  };

  const inputContainerClass = "relative group";
  const iconClass =
    "absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-primary transition-colors";
  const inputClass =
    "pl-12 h-14 bg-gray-50 border-gray-200 rounded-xl transition-all duration-300 placeholder:text-gray-400 focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary focus:ring-2 focus:ring-primary focus:border-primary";

  return (
    // Folosim z-[9999] pentru a fi siguri că suntem peste orice footer rezidual
    <div className="fixed inset-0 z-[9999] w-full h-full flex font-sans bg-white overflow-hidden">
      {/* --- PARTEA STÂNGĂ (Desktop) --- */}
      <div className="hidden lg:flex lg:w-[55%] relative bg-gray-900 items-center justify-center overflow-hidden">
        <img
          src={officeImage}
          alt="Office Background"
          className="absolute inset-0 w-full h-full object-cover opacity-40 transform scale-105"
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-black/80 to-black/90 mix-blend-multiply" />

        <div className="relative z-10 max-w-lg text-center px-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* LOGO DESKTOP */}
            <img
              src={logo}
              alt="Logo"
              width="150"
              height="112"
              className="h-28 w-auto mx-auto mb-10 object-contain"
            />

            <h2 className="text-4xl font-serif font-bold text-white mb-6 tracking-tight">
              Portal Administrativ
            </h2>
            <p className="text-gray-200/80 text-lg leading-relaxed mb-10 font-light">
              {t(
                "Platformă securizată pentru gestionarea conținutului juridic și a resurselor firmei Frunză & Asociații.",
                "Secure platform for managing legal content and resources for Frunză & Asociații firm."
              )}
            </p>

            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-white/70 text-sm">
              <ShieldCheck className="h-4 w-4 text-primary-foreground" />
              <span className="tracking-wide uppercase text-xs font-bold">
                Secure Environment
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* --- PARTEA DREAPTĂ (Mobil + Form) --- */}
      <div className="w-full lg:w-[45%] flex flex-col justify-center items-center p-8 lg:p-24 bg-white relative shadow-2xl">
        <Link
          to="/"
          className="absolute top-8 left-8 lg:top-12 lg:left-12 flex items-center text-sm font-medium text-gray-500 hover:text-primary transition-colors group"
        >
          <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center mr-3 group-hover:bg-primary/10 transition-colors">
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          </div>
          {t("Înapoi la site", "Back to website")}
        </Link>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md space-y-10"
        >
          <div className="text-center lg:text-left">
            <div className="lg:hidden flex justify-center mb-8">
              {/* --- FIX CRITIC AICI --- */}
              {/* HTML height="64" trebuie să fie EGAL cu Tailwind h-16 (64px) */}
              <img
                src={logo}
                alt="Logo"
                width="85" // 64 * 1.33 aspect ratio
                height="64" // FIXAT LA 64PX
                className="h-16 w-auto object-contain"
              />
            </div>

            <h1 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 tracking-tight mb-3">
              {t("Autentificare", "Sign In")}
            </h1>

            {/* Wrapper pentru a stabiliza textul */}
            <div className="min-h-[48px]">
              <p className="text-gray-500 text-sm lg:text-base">
                {t(
                  "Introduceți credențialele pentru a accesa panoul.",
                  "Enter your credentials to access the dashboard."
                )}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1 uppercase tracking-wider text-[11px]">
                  {t("Email", "Email")}
                </label>
                <div className={inputContainerClass}>
                  <div className={iconClass}>
                    <Mail className="h-5 w-5" />
                  </div>
                  <Input
                    type="email"
                    placeholder="nume@frunza-asociatii.ro"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider text-[11px]">
                    {t("Parolă", "Password")}
                  </label>
                  <a
                    href="#"
                    className="text-xs font-medium text-gray-400 hover:text-primary transition-colors"
                  >
                    {t("Ai uitat parola?", "Forgot password?")}
                  </a>
                </div>
                <div className={inputContainerClass}>
                  <div className={iconClass}>
                    <Lock className="h-5 w-5" />
                  </div>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-14 bg-primary hover:bg-primary/90 text-white text-lg font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 rounded-xl flex items-center justify-center gap-3 group"
              disabled={loading}
            >
              {loading ? (
                <div className="h-6 w-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  {t("Accesează Contul", "Access Account")}
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </form>

          <div className="pt-4 text-center">
            <p className="text-xs text-gray-400 font-medium">
              © {new Date().getFullYear()} Frunză & Asociații.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Scale,
  Home,
  Building,
  FileText,
  Users,
  Gavel,
  AlertCircle,
  HeartPulse,
  ChevronRight,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

// Import Imagine Banner
import bannerImage from "@/assets/bannerImage2.webp";

export default function DomeniiDePractica() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const basePath =
    language === "ro" ? "/domenii-de-practica" : "/legal-services";

  const services = [
    {
      icon: Scale,
      title: language === "ro" ? "Drept civil" : "Civil Law",
      path: `${basePath}/${language === "ro" ? "drept-civil" : "civil-law"}`,
    },
    {
      icon: Building,
      title: language === "ro" ? "Drept societar" : "Corporate Law",
      path: `${basePath}/${
        language === "ro" ? "drept-societar" : "corporate-law"
      }`,
    },
    {
      icon: FileText,
      title: language === "ro" ? "Drept fiscal" : "Fiscal Law",
      path: `${basePath}/${language === "ro" ? "drept-fiscal" : "fiscal-law"}`,
    },
    {
      icon: Gavel,
      title: language === "ro" ? "Drept penal" : "Criminal Law",
      path: `${basePath}/${language === "ro" ? "drept-penal" : "criminal-law"}`,
    },
    {
      icon: Users,
      title: language === "ro" ? "Dreptul muncii" : "Labor Law",
      path: `${basePath}/${language === "ro" ? "drept-munca" : "labor-law"}`,
    },
    {
      icon: Home,
      title: language === "ro" ? "Fundații și asociații" : "NGOs",
      path: `${basePath}/${
        language === "ro" ? "fundatii-asociatii" : "foundations-associations"
      }`,
    },
    {
      icon: AlertCircle,
      title: language === "ro" ? "Proceduri speciale" : "Special Procedures",
      path: `${basePath}/${
        language === "ro" ? "proceduri-speciale" : "special-procedures"
      }`,
    },
    {
      icon: HeartPulse,
      title: language === "ro" ? "Malpraxis" : "Malpractice",
      path: `${basePath}/${language === "ro" ? "malpraxis" : "malpractice"}`,
    },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 container mx-auto px-4">
        <Skeleton className="w-full h-[50vh] mb-12 rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    // MODIFICARE 1: 'flex flex-col' asigură că layout-ul ocupă corect spațiul
    <div className="min-h-screen flex flex-col bg-white font-sans">
      {/* 1. HERO SECTION */}
      <HeroSection
        backgroundImage={bannerImage}
        category={language === "ro" ? "EXPERTIZĂ JURIDICĂ" : "LEGAL EXPERTISE"}
        categoryEn="LEGAL EXPERTISE"
        title={language === "ro" ? "Domenii de Practică" : "Practice Areas"}
        titleEn="Practice Areas"
        subtitle={
          language === "ro"
            ? "Soluții juridice specializate, adaptate nevoilor dumneavoastră complexe."
            : "Specialized legal solutions tailored to your complex needs."
        }
        subtitleEn="Specialized legal solutions tailored to your complex needs."
        language={language}
        align="center"
        customStyle={{
          backgroundPosition: "center 10%",
        }}
      />

      {/* 2. MAIN SERVICES GRID */}
      {/* MODIFICARE 2: 'flex-grow' întinde secțiunea gri până jos */}
      <section className="flex-grow py-20 lg:py-28 px-4 bg-gray-50">
        <div className="container mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {language === "ro" ? "Serviciile Noastre" : "Our Services"}
            </h2>
            <div className="h-1 w-24 bg-primary mx-auto mb-6" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => navigate(service.path)}
                className="group bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-pointer flex items-center gap-4"
              >
                {/* Iconiță în cerc */}
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-50 group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                  <service.icon className="h-5 w-5 text-gray-600 group-hover:text-primary transition-colors" />
                </div>

                {/* Titlu */}
                <div className="flex-grow">
                  <h3 className="font-serif font-semibold text-gray-900 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                </div>

                {/* Săgeată dreapta */}
                <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-primary opacity-0 group-hover:opacity-100 transition-all" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

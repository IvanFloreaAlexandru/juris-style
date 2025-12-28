import { useState, useEffect, useMemo, useCallback } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";
import HeroSection from "@/components/HeroSection";
import {
  Users,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Scale,
  Building,
  FileText,
  Gavel,
  Home,
  AlertCircle,
  HeartPulse,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

// --- IMPORTURI IMAGINI (WEBP) ---
import heroBg from "@/assets/Property_Contract_Law_and_Mortgages.webp";

// 1. TRIBUNAL
import tribunalulLarge from "@/assets/Tribunalul_București_3.webp";
import tribunalulSmall from "@/assets/Tribunalul_București_3Mobil.webp"; // <--- Decomentează când ai fișierul

// 2. PALAT
import palatulLarge from "@/assets/PalatulJustiei.webp";
import palatulSmall from "@/assets/PalatulJustitieiMobil.webp"; // <--- Decomentează când ai fișierul

// 3. ALTA POZA
import altaPozaLarge from "@/assets/AltaPozaDespreNoi.webp";
import altaPozaSmall from "@/assets/AltaPozaDespreNoiMobil.webp"; // <--- Decomentează când ai fișierul

export default function About() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  // Fără întârzieri artificiale (loading state scos)
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // --- CONFIGURARE CARUSEL (RESPONSIVE) ---
  const galleryImages = useMemo(
    () => [
      {
        // LOGICA RESPONSIVE:
        // 600w = imaginea mică pentru mobil
        // 1200w = imaginea mare pentru desktop
        srcSet: `${tribunalulSmall} 600w, ${tribunalulLarge} 1200w`,
        src: tribunalulLarge, // Fallback
        title: language === "ro" ? "Tribunalul București" : "Bucharest Court",
        desc:
          language === "ro"
            ? "Reprezentare în instanță."
            : "Court representation.",
        credit: {
          name: "kallerna",
          link: "https://commons.wikimedia.org/wiki/File:Tribunalul_Bucure%C8%99ti_3.jpg",
          license: "CC BY-SA 4.0",
        },
      },
      {
        srcSet: `${palatulSmall} 600w, ${palatulLarge} 1200w`,
        src: palatulLarge,
        title: language === "ro" ? "Palatul de Justiție" : "Palace of Justice",
        desc:
          language === "ro"
            ? "Sediul Curții de Apel București."
            : "Seat of the Bucharest Court of Appeal.",
        credit: {
          name: "Ștefan Jurcă",
          link: "https://commons.wikimedia.org/wiki/File:Bucharest_-_Palace_of_Justice_(Justizpalast)_-_no_filter_(29340923631).jpg",
          license: "CC BY 2.0",
        },
      },
      {
        srcSet: `${altaPozaSmall} 600w, ${altaPozaLarge} 1200w`,
        src: altaPozaLarge,
        title:
          language === "ro" ? "Justiție și Echitate" : "Justice and Equity",
        desc:
          language === "ro"
            ? "Valorile fundamentale care ne ghidează activitatea."
            : "The core values guiding our activity.",
        credit: null,
      },
    ],
    [language]
  );

  // --- ARII DE PRACTICĂ ---
  const practiceAreas = useMemo(
    () => [
      {
        icon: Scale,
        title: language === "ro" ? "Drept Civil" : "Civil Law",
        id: "drept-civil",
      },
      {
        icon: Building,
        title: language === "ro" ? "Drept Societar" : "Corporate Law",
        id: "drept-societar",
      },
      {
        icon: FileText,
        title: language === "ro" ? "Drept Fiscal" : "Fiscal Law",
        id: "drept-fiscal",
      },
      {
        icon: Gavel,
        title: language === "ro" ? "Drept penal" : "Criminal Law",
        id: "drept-penal",
      },
      {
        icon: Users,
        title: language === "ro" ? "Dreptul Muncii" : "Labor Law",
        id: "drept-munca",
      },
      {
        icon: Home,
        title:
          language === "ro"
            ? "Fundații & Asociații"
            : "Foundations & Associations",
        id: "fundatii-asociatii",
      },
      {
        icon: AlertCircle,
        title: language === "ro" ? "Proceduri Speciale" : "Special Procedures",
        id: "proceduri-speciale",
      },
      {
        icon: HeartPulse,
        title: language === "ro" ? "Malpraxis" : "Malpractice",
        id: "malpraxis",
      },
    ],
    [language]
  );

  // --- LOGICĂ CARUSEL ---
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
  }, [galleryImages.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
    );
  }, [galleryImages.length]);

  useEffect(() => {
    const slideTimer = setInterval(nextSlide, 5000);
    return () => clearInterval(slideTimer);
  }, [nextSlide]);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="min-h-screen bg-white font-sans overflow-hidden">
      {/* 1. HERO SECTION */}
      {/* Imaginea Hero are prioritate maximă (LCP) */}
      <HeroSection
        backgroundImage={heroBg}
        category={t("CINE SUNTEM", "WHO WE ARE")}
        categoryEn="WHO WE ARE"
        title={t("Frunză și Asociații", "Frunza & Associates")}
        subtitle={t(
          "Partenerul juridic strategic pentru afacerea și familia ta.",
          "The strategic legal partner for your business and family."
        )}
        subtitleEn="The strategic legal partner for your business and family."
        language={language}
        align="center"
        // Poziționare fină a imaginii
        customStyle={{
          objectPosition: "center 40%",
        }}
      />

      {/* Notă Copyright (Minimală) */}
      <div className="w-full bg-gray-50 text-[10px] text-gray-400 text-center py-1 border-b border-gray-100">
        Hero Image:{" "}
        <a
          href="https://commons.wikimedia.org/wiki/File:Property_Contract_Law_and_Mortgages.jpg"
          target="_blank"
          rel="noreferrer"
          className="hover:text-gray-600"
        >
          advokatsmart.no
        </a>{" "}
        (CC BY 2.0)
      </div>

      {/* 2. INTRO & STORY SECTION */}
      <section className="py-20 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* CARUSEL IMAGINI RESPONSIVE */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-2 lg:order-1 h-[400px] lg:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl group border border-gray-100"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-0"
                >
                  <img
                    // AICI ESTE OPTIMIZAREA RESPONSIVE:
                    srcSet={galleryImages[currentSlide].srcSet}
                    src={galleryImages[currentSlide].src}
                    // "sizes" spune browserului cât spațiu ocupă poza în layout
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    
                    alt={galleryImages[currentSlide].title}
                    className="w-full h-full object-cover"
                    
                    // 'eager' pentru că e în viewport sau foarte aproape
                    loading="eager"
                    width="800"
                    height="600"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

                  {/* Text Overlay */}
                  <div className="absolute bottom-0 left-0 w-full p-8 text-white z-20">
                    <h3 className="text-2xl font-serif font-bold mb-2 text-white drop-shadow-md">
                      {galleryImages[currentSlide].title}
                    </h3>
                    <div className="text-gray-200 text-sm md:text-base drop-shadow-sm">
                      <p>{galleryImages[currentSlide].desc}</p>
                      {galleryImages[currentSlide].credit && (
                        <span className="text-[10px] md:text-xs opacity-70 mt-2 block font-light leading-tight">
                          Foto:{" "}
                          <a
                            href={galleryImages[currentSlide].credit.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline hover:text-white transition-colors"
                          >
                            {galleryImages[currentSlide].credit.name}
                          </a>
                          , {galleryImages[currentSlide].credit.license}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Butoane Navigare (Accessibility: aria-label adăugat) */}
              <button
                onClick={prevSlide}
                aria-label={t("Imaginea anterioară", "Previous image")}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-primary backdrop-blur-md flex items-center justify-center text-white transition-all duration-300 opacity-0 group-hover:opacity-100 z-30"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextSlide}
                aria-label={t("Imaginea următoare", "Next image")}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-primary backdrop-blur-md flex items-center justify-center text-white transition-all duration-300 opacity-0 group-hover:opacity-100 z-30"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </motion.div>

            {/* TEXT DESCRIERE */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <div className="flex items-center gap-2 mb-6">
                <span className="h-px w-8 bg-primary"></span>
                <span className="text-primary font-bold tracking-widest text-xs uppercase">
                  {t("Povestea Noastră", "Our Story")}
                </span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {t(
                  "Societatea Frunză & Asociații a fost înființată în anul 2011, prin contribuția doamnei avocat Carmen Frunză, un profesionist extrem de dedicat și integru.",
                  "Frunză & Asociații was founded in 2011 by attorney Carmen Frunză, a highly dedicated and honest professional."
                )}
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg mb-6">
                {t(
                  "Echipa Frunză & Asociații este formată din avocați cu peste 25 ani vechime în profesie, abili atât în arta negocierii cât și în litigii. Misiunea echipei noastre este de a ne reprezenta clienții cu seriozitate, promptitudine și devotament.",
                  "The Frunză & Asociații team is made up of lawyers with over 25 years of experience, skilled in both negotiation and litigation. Our mission is to represent our clients with seriousness, promptness, and dedication."
                )}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => navigate("/contact")}
                  className="bg-primary hover:bg-red-700 text-white h-12 px-8"
                >
                  {t("Contactează-ne", "Get in Touch")}
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. EXPERTISE / PRACTICE AREAS */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                {t("Arii de Expertiză", "Areas of Expertise")}
              </h2>
              <div className="h-1 w-20 bg-primary mb-6" />
              <p className="text-gray-600 text-lg">
                {t(
                  "Oferim o gamă completă de servicii juridice, acoperind cele mai complexe ramuri ale dreptului.",
                  "We offer a full range of legal services, covering the most complex branches of law."
                )}
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate("/domenii-de-practica")}
              className="hidden md:flex border-primary text-primary hover:bg-primary hover:text-white"
            >
              {t("Vezi toate serviciile", "View All Services")}{" "}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {practiceAreas.map((area, idx) => (
              <motion.div
                key={area.id}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => navigate(`/domenii-de-practica/${area.id}`)}
                className="group bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-pointer flex items-center gap-4"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-50 group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                  <area.icon className="h-5 w-5 text-gray-600 group-hover:text-primary transition-colors" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-serif font-semibold text-gray-900 group-hover:text-primary transition-colors">
                    {area.title}
                  </h3>
                </div>
                <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-primary opacity-0 group-hover:opacity-100 transition-all" />
              </motion.div>
            ))}
          </div>

          <div className="mt-8 md:hidden text-center">
            <Button
              variant="outline"
              onClick={() => navigate("/domenii-de-practica")}
              className="w-full border-primary text-primary"
            >
              {t("Vezi toate serviciile", "View All Services")}
            </Button>
          </div>
        </div>
      </section>

      {/* 4. CTA SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-gray-50 rounded-2xl p-10 md:p-16 text-center border border-gray-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/5 rounded-full -ml-12 -mb-12 pointer-events-none" />
            <div className="relative z-10">
              <CheckCircle2 className="h-12 w-12 text-primary mx-auto mb-6 opacity-80" />
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {language === "ro"
                  ? "Ai nevoie de asistență juridică?"
                  : "Need Legal Assistance?"}
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto mb-8 text-lg">
                {language === "ro"
                  ? "Contactează-ne pentru o evaluare inițială a cazului tău."
                  : "Contact us for an initial assessment of your case."}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => navigate("/contact")}
                  size="lg"
                  className="bg-primary text-white hover:bg-red-700 shadow-lg px-8"
                >
                  {language === "ro" ? "Contactează-ne" : "Contact Us"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
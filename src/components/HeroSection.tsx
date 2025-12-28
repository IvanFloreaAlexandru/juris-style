import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";

interface HeroSectionProps {
  backgroundImage: string;
  mobileBackgroundImage?: string; // <--- PROP NOU (Opțional)
  category: string;
  categoryEn: string;
  title: string;
  titleEn?: string;
  subtitle: string;
  subtitleEn?: string;
  language: string;
  align?: "left" | "center";
  height?: string;
  customStyle?: React.CSSProperties;
}

const HeroSection = ({
  backgroundImage,
  mobileBackgroundImage, // <--- Îl primim aici
  category,
  categoryEn,
  title,
  titleEn,
  subtitle,
  subtitleEn,
  language,
  align = "left",
  height = "h-[40vh] min-h-[400px]",
  customStyle = {},
}: HeroSectionProps) => {
  const { t } = useLanguage();

  const isCentered = align === "center";

  const alignmentClasses = isCentered
    ? "items-center text-center mx-auto"
    : "items-start text-left";

  return (
    <section className={`relative w-full ${height} overflow-hidden font-sans`}>
      {/* OPTIMIZARE RESPONSIVE:
          Dacă avem imagine de mobil, folosim <picture> sau srcSet.
          Aici folosim srcSet direct pe img pentru simplitate și performanță.
      */}
      <img
        // Dacă avem imagine de mobil, îi spunem browserului:
        // "Folosește poza mobilă dacă ecranul e sub 768px, altfel folosește-o pe cea mare."
        srcSet={
          mobileBackgroundImage
            ? `${mobileBackgroundImage} 768w, ${backgroundImage} 1280w`
            : undefined
        }
        sizes="100vw" // Imaginea ocupă mereu toată lățimea ecranului
        src={backgroundImage} // Fallback
        alt={language === "ro" ? title : titleEn || title}
        fetchPriority="high"
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover object-center transform scale-105"
        style={customStyle}
      />

      {/* Overlay-uri */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

      {/* Content */}
      <div className="container relative z-10 h-full mx-auto px-4 flex flex-col justify-center pt-16 md:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`flex flex-col ${alignmentClasses} max-w-4xl w-full`}
        >
          <div
            className={`inline-flex items-center gap-2 mb-3 md:mb-4 ${
              isCentered ? "" : "pl-1"
            }`}
          >
            <span className="h-px w-6 md:w-8 bg-red-600"></span>
            <span className="text-red-500 font-bold tracking-[0.2em] text-xs md:text-sm uppercase">
              {language === "ro" ? category : categoryEn}
            </span>
            {isCentered && <span className="h-px w-6 md:w-8 bg-red-600"></span>}
          </div>

          <h1 className="text-white font-serif font-bold text-3xl md:text-4xl lg:text-5xl mb-4 leading-tight drop-shadow-lg">
            {language === "ro" ? title : titleEn || title}
          </h1>

          <p className="text-gray-200 text-base md:text-lg font-light max-w-2xl leading-relaxed drop-shadow-md">
            {language === "ro" ? subtitle : subtitleEn || subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

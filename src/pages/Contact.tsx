import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Loader2,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function Contact() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Eroare la server");
      }

      setSubmitStatus("success");
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });

      toast({
        title: t("Mesaj trimis!", "Message sent!"),
        description: t(
          "Vă vom contacta în curând.",
          "We will contact you shortly."
        ),
        className: "bg-green-600 text-white border-none",
      });
    } catch (error) {
      console.error("Error sending message:", error);
      setSubmitStatus("error");

      toast({
        title: "Eroare",
        description: t(
          "Nu s-a putut trimite mesajul. Încercați din nou.",
          "Could not send message. Try again."
        ),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // CLASA COMUNĂ PENTRU INPUT-URI (Styling Fix)
  // Am adăugat focus-visible:ring-primary și focus-visible:border-primary
  // pentru a suprascrie albastrul default.
  const inputClassName =
    "h-12 bg-gray-50 border-gray-200 rounded-xl transition-all duration-300 " +
    "placeholder:text-gray-400 " +
    "focus:bg-white " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary " +
    "focus:ring-2 focus:ring-primary focus:border-primary"; // Fallback pentru browsere vechi

  if (loading) {
    return (
      <div className="min-h-screen pt-20 container mx-auto px-4">
        <Skeleton className="h-64 w-full mb-12 rounded-xl" />
        <div className="grid lg:grid-cols-2 gap-8">
          <Skeleton className="h-[500px] rounded-xl" />
          <Skeleton className="h-[500px] rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white animate-fade-in font-sans">
      <section className="pt-64 pb-20 bg-white relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 max-w-6xl mx-auto flex flex-col lg:flex-row mb-24">
            {/* PARTEA STÂNGĂ: FORMULAR */}
            <div className="w-full lg:w-3/5 p-8 lg:p-16 bg-white order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="mb-8">
                  <h2 className="font-serif text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    {t("Formular de contact", "Contact Form")}
                  </h2>
                  <div className="h-1.5 w-24 bg-primary rounded-full mb-4" />
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 ml-1 uppercase tracking-wider">
                        {t("Nume", "Name")}
                      </label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ion Popescu"
                        required
                        className={inputClassName}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 ml-1 uppercase tracking-wider">
                        {t("Email", "Email")}
                      </label>
                      <Input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        type="email"
                        placeholder="email@exemplu.ro"
                        required
                        className={inputClassName}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 ml-1 uppercase tracking-wider">
                        {t("Telefon", "Phone")}
                      </label>
                      <Input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        type="tel"
                        placeholder="+40 7xx xxx xxx"
                        required
                        className={inputClassName}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 ml-1 uppercase tracking-wider">
                        {t("Subiect", "Subject")}
                      </label>
                      <Input
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder={t(
                          "Motivul contactului",
                          "Reason for contact"
                        )}
                        required
                        className={inputClassName}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1 uppercase tracking-wider">
                      {t("Mesaj", "Message")}
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t(
                        "Descrieți pe scurt situația juridică...",
                        "Briefly describe the legal situation..."
                      )}
                      rows={5}
                      required
                      className={`${inputClassName} resize-none p-4 h-auto`}
                    />
                  </div>

                  {submitStatus === "success" && (
                    <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg text-sm font-medium">
                      <CheckCircle className="h-5 w-5" />
                      {t("Mesajul a fost trimis!", "Message sent!")}
                    </div>
                  )}
                  {submitStatus === "error" && (
                    <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg text-sm font-medium">
                      <XCircle className="h-5 w-5" />
                      {t("Eroare la trimitere.", "Sending error.")}
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white px-10 h-14 text-lg font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all rounded-xl mt-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        {t("Se trimite...", "Sending...")}
                      </>
                    ) : (
                      <>
                        {t("Trimite", "Send")}
                        <Send className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </form>
              </motion.div>
            </div>

            {/* PARTEA DREAPTĂ: INFO PANEL */}
            <div className="w-full lg:w-3/5 bg-primary text-white p-8 lg:p-16 relative overflow-hidden flex flex-col justify-between order-1 lg:order-2">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none mix-blend-overlay" />
              <div className="absolute top-[-50%] right-[-50%] w-[100%] h-[100%] bg-white/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-[-50%] left-[-50%] w-[100%] h-[100%] bg-black/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <h3 className="font-serif text-2xl lg:text-3xl font-bold mb-10 text-white">
                  {t("Detalii contact", "Contact Details")}
                </h3>

                <div className="space-y-10">
                  {/* ADRESA */}
                  <div className="flex items-start gap-6 group">
                    <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0 backdrop-blur-sm group-hover:bg-white group-hover:text-primary transition-all duration-300 shadow-lg">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white/70 uppercase tracking-widest mb-2">
                        {t("Locație", "Location")}
                      </h4>
                      <p className="text-lg leading-relaxed text-white font-medium">
                        Strada Pictor Barbu Iscovescu Nr. 40,
                        <br />
                        Et. 1, Ap. 2, Sector 1,
                        <br />
                        București
                      </p>
                    </div>
                  </div>

                  {/* TELEFON */}
                  <div className="flex items-start gap-6 group">
                    <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0 backdrop-blur-sm group-hover:bg-white group-hover:text-primary transition-all duration-300 shadow-lg">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white/70 uppercase tracking-widest mb-2">
                        {t("Telefon", "Phone")}
                      </h4>
                      <a
                        href="tel:+40723360063"
                        className="text-xl text-white hover:underline decoration-2 underline-offset-4 transition-all font-bold block"
                      >
                        +40 723 360 063
                      </a>
                      <div className="flex items-center gap-2 mt-2 text-white/80 text-sm bg-white/10 px-3 py-1 rounded-full w-fit">
                        <Clock className="h-3 w-3" />
                        <span>09:00 - 18:00</span>
                      </div>
                    </div>
                  </div>

                  {/* EMAIL */}
                  <div className="flex items-start gap-6 group">
                    <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0 backdrop-blur-sm group-hover:bg-white group-hover:text-primary transition-all duration-300 shadow-lg">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white/70 uppercase tracking-widest mb-2">
                        Email
                      </h4>
                      <a
                        href="mailto:contact@frunza-asociatii.ro"
                        className="text-lg text-white hover:underline decoration-2 underline-offset-4 transition-all font-medium break-all"
                      >
                        contact@frunza-asociatii.ro
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-12 pt-8 border-t border-white/20">
                <p className="text-sm text-white/90 leading-relaxed font-light italic"></p>
              </div>
            </div>
          </div>

          {/* MAP SECTION */}
          <div className="max-w-6xl mx-auto mb-20">
            <div className="text-center mb-8">
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-gray-900">
                {t("Unde ne găsiți", "Where to find us")}
              </h3>
            </div>

            <div className="relative h-[400px] md:h-[500px] w-full rounded-3xl overflow-hidden shadow-lg border border-gray-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2849.738104706734!2d26.091927776639037!3d44.41516497107234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1ff5219e2cd7b%3A0xe2cd88b231b0a448!2sStrada%20Pictor%20Barbu%20Iscovescu%2040%2C%20Bucure%C8%99ti%20011577!5e0!3m2!1sen!2sro!4v1731618710000!5m2!1sen!2sro"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(0%)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location"
              ></iframe>

              <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/20 max-w-xs">
                <div className="flex items-center gap-3 mb-1">
                  <div className="p-2 bg-primary rounded-lg text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">
                      Sediul Central
                    </p>
                    <p className="text-xs text-gray-500">Deschis acum</p>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full mt-3 text-xs h-8 border-primary text-primary hover:bg-primary hover:text-white"
                  asChild
                >
                  <a
                    href="https://www.google.com/maps/dir//Strada+Pictor+Barbu+Iscovescu+40,+București+011577"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("Navighează", "Navigate")}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

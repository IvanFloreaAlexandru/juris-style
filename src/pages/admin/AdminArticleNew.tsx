import React from "react";
import { useNavigate } from "react-router-dom";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { useToast } from "@/hooks/use-toast";
import { Article } from "@/contexts/ArticlesContext";

export const AdminArticleNew: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

  // --- FUNCȚIE AJUTĂTOARE: Convertim Base64 în Fișier pentru Upload ---
  const base64ToBlob = async (base64Data: string) => {
    const base64Response = await fetch(base64Data);
    const blob = await base64Response.blob();
    return blob;
  };

  const handleSubmit = async (articleData: Partial<Article>) => {
    const token = localStorage.getItem("jwt_token");

    if (!token) {
      toast({
        title: "Sesiune expirată",
        description: "Trebuie să te autentifici pentru a publica.",
        variant: "destructive",
      });
      navigate("/login");
      return;
    }

    try {
      // ---------------------------------------------------------
      // PASUL 1: OPTIMIZARE IMAGINE (UPLOAD SEPARAT)
      // ---------------------------------------------------------
      if (
        articleData.coverImage &&
        articleData.coverImage.startsWith("data:")
      ) {
        const imageBlob = await base64ToBlob(articleData.coverImage);
        const formData = new FormData();
        formData.append("file", imageBlob, "cover_image.webp");

        const uploadRes = await fetch(`${API_URL}/upload`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        });

        if (!uploadRes.ok) {
          throw new Error("Eroare la încărcarea imaginii pe server.");
        }

        const uploadData = await uploadRes.json();
        articleData.coverImage = uploadData.location;
      }

      // ---------------------------------------------------------
      // PASUL 2: SALVAREA ARTICOLULUI
      // ---------------------------------------------------------
      const response = await fetch(`${API_URL}/articles`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(articleData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        if (response.status === 401) throw new Error("Unauthorized");
        throw new Error(errorData.detail || "Eroare la crearea articolului");
      }

      toast({
        title: "Succes!",
        description: "Articolul a fost creat și imaginea optimizată.",
        className: "bg-green-600 text-white",
      });

      navigate("/admin/articles");
    } catch (error: any) {
      console.error("Create Error:", error);
      if (error.message === "Unauthorized") navigate("/login");

      toast({
        title: "Eroare",
        description: error.message,
        variant: "destructive",
      });

      throw error;
    }
  };

  return (
    // RESPONSIVE FIX:
    // 1. px-4: Adaugă spațiu stânga-dreapta pe mobil.
    // 2. sm:px-6: Mărește spațiul pe tablete/desktop.
    // 3. w-full: Asigură că ocupă toată lățimea disponibilă.
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 w-full">
      <div className="mb-6 sm:mb-8">
        {/* RESPONSIVE TEXT: text-2xl pe mobil, text-3xl pe ecrane mai mari */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
          Articol Nou
        </h2>
        <p className="text-sm sm:text-base text-gray-500 mt-2">
          Imaginile vor fi optimizate și stocate automat pe server pentru
          performanță maximă.
        </p>
      </div>

      {/* Containerul formularului */}
      <div className="bg-white rounded-lg shadow-sm sm:shadow-md border border-gray-100 p-0 sm:p-1">
        <ArticleForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
};

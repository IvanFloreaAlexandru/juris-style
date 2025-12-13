import React, { createContext, useContext, useState } from "react";
import {
  getArticlesAPI,
  getArticleAPI,
  createArticleAPI,
  updateArticleAPI,
  deleteArticleAPI,
} from "@/lib/api";
import { toast } from "@/hooks/use-toast";

export interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: string;
  tags: string[];
  status: "Draft" | "Published";
  author: string;
  coverImage?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

interface ArticlesContextType {
  articles: Article[];
  loading: boolean;
  fetchArticles: (filters?: {
    category?: string;
    tag?: string;
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) => Promise<void>;
  getArticle: (id: string) => Article | undefined;
  createArticle: (
    article: Omit<Article, "id" | "createdAt" | "updatedAt">
  ) => Promise<Article>;
  updateArticle: (id: string, article: Partial<Article>) => Promise<void>;
  deleteArticle: (id: string) => Promise<void>;
  pagination: {
    current_page: number;
    total_pages: number;
    total_items: number;
    items_per_page: number;
    has_next: boolean;
    has_prev: boolean;
  };
}

const ArticlesContext = createContext<ArticlesContextType | undefined>(
  undefined
);

// Interfața pentru Props
interface ArticlesProviderProps {
  children: React.ReactNode;
}

export const ArticlesProvider = ({ children }: ArticlesProviderProps) => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    current_page: 1,
    total_pages: 1,
    total_items: 0,
    items_per_page: 6,
    has_next: false,
    has_prev: false,
  });

  const fetchArticles = async (filters?: {
    category?: string;
    tag?: string;
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) => {
    setLoading(true);
    try {
      // 1. Apelăm API-ul
      const response = await getArticlesAPI(
        filters?.page || 1,
        filters?.limit || 100, // Mărim limita pentru a vedea tot în admin dacă nu e paginare
        filters?.search
      );

      console.log("📢 Răspuns API Articole:", response); // <--- VERIFICĂ CONSOLA BROWSERULUI

      // 2. Extragem datele corect (FIX: suportă ambele formate)
      let rawData: Article[] = [];

      if (Array.isArray(response)) {
        // Cazul 1: API-ul returnează direct array-ul
        rawData = response;
      } else if (response && Array.isArray(response.data)) {
        // Cazul 2: API-ul returnează { data: [...] }
        rawData = response.data;
      } else {
        console.warn("Format răspuns necunoscut:", response);
        rawData = [];
      }

      let filteredArticles = rawData;

      // 3. Aplicăm filtre locale suplimentare (doar dacă e nevoie)
      if (filters?.status && filters.status !== "all") {
        filteredArticles = filteredArticles.filter(
          (article: any) => article.status === filters.status
        );
      }

      if (filters?.category && filters.category !== "all") {
        filteredArticles = filteredArticles.filter(
          (article: any) => article.category === filters.category
        );
      }

      if (filters?.tag) {
        filteredArticles = filteredArticles.filter((article: any) =>
          article.tags?.includes(filters.tag)
        );
      }

      // 4. Setăm starea
      setArticles(filteredArticles);

      // 5. Gestionăm paginarea (dacă există în răspuns)
      if (!Array.isArray(response) && response.pagination) {
        setPagination(response.pagination);
      }
    } catch (error) {
      console.error("❌ Eroare la încărcarea articolelor:", error);
      toast({
        title: "Eroare conexiune",
        description: "Nu s-au putut încărca articolele. Verifică consola.",
        variant: "destructive",
      });
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  const getArticle = (id: string) => {
    return articles.find((article) => article.id === id);
  };

  const createArticle = async (
    article: Omit<Article, "id" | "createdAt" | "updatedAt">
  ): Promise<Article> => {
    try {
      const articleData = {
        title: article.title,
        slug: article.slug,
        category: article.category,
        tags: article.tags,
        excerpt: article.excerpt || "",
        coverImage: article.coverImage || "",
        content: article.content,
        status: article.status || "Published",
      };

      const response = await createArticleAPI(articleData);

      const newArticle: Article = {
        ...article,
        id: response.article?.id?.toString() || Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await fetchArticles();

      toast({
        title: "Articol creat",
        description: "Articolul a fost creat și publicat cu succes!",
      });

      return newArticle;
    } catch (error) {
      console.error("Error creating article:", error);
      toast({
        title: "Eroare",
        description: "Nu s-a putut crea articolul",
        variant: "destructive",
      });
      throw error;
    }
  };

  const updateArticle = async (id: string, updates: Partial<Article>) => {
    try {
      await updateArticleAPI(parseInt(id), updates);
      await fetchArticles();
      toast({
        title: "Articol actualizat",
        description: "Modificările au fost salvate.",
      });
    } catch (error) {
      console.error("Error updating article:", error);
      toast({
        title: "Eroare",
        description: "Nu s-a putut actualiza articolul",
        variant: "destructive",
      });
      throw error;
    }
  };

  const deleteArticle = async (id: string) => {
    try {
      await deleteArticleAPI(parseInt(id));
      await fetchArticles();
      toast({
        title: "Articol șters",
        description: "Articolul a fost șters definitiv.",
      });
    } catch (error) {
      console.error("Error deleting article:", error);
      toast({
        title: "Eroare",
        description: "Nu s-a putut șterge articolul",
        variant: "destructive",
      });
      throw error;
    }
  };

  return (
    <ArticlesContext.Provider
      value={{
        articles,
        loading,
        fetchArticles,
        getArticle,
        createArticle,
        updateArticle,
        deleteArticle,
        pagination,
      }}
    >
      {children}
    </ArticlesContext.Provider>
  );
};

export const useArticles = () => {
  const context = useContext(ArticlesContext);
  if (!context) {
    throw new Error("useArticles must be used within an ArticlesProvider");
  }
  return context;
};

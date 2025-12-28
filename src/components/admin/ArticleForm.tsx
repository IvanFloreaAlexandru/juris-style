import React, { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import {
  Save,
  Eye,
  Upload,
  Image as ImageIcon,
  X,
  ArrowLeft,
  Globe,
  Loader2,
} from "lucide-react";
import { RichTextEditor } from "./RichTextEditor";
import { ArticlePreview } from "./ArticlePreview";

// --- TIPURI ---
export interface Article {
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  category: string;
  tags?: string[];
  coverImage?: string;
  status: "Draft" | "Published";
  author: string;
}

interface ArticleFormProps {
  article?: Article;
  onSubmit: (article: Partial<Article>) => Promise<void>;
}

const CATEGORIES = [
  "Noutăți Legislative",
  "Comentarii Juridice",
  "Jurisprudență",
  "Doctrină",
  "Practică",
];

export const ArticleForm: React.FC<ArticleFormProps> = ({
  article,
  onSubmit,
}) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- STATE ---
  const [loading, setLoading] = useState(false);
  // Folosim un singur obiect pentru state pentru a reduce re-render-urile multiple
  const [formData, setFormData] = useState({
    title: article?.title || "",
    slug: article?.slug || "",
    content: article?.content || "",
    excerpt: article?.excerpt || "",
    category: article?.category || "Noutăți Legislative",
    tags: article?.tags?.join(", ") || "",
    coverImage: article?.coverImage || "",
    status: article?.status || ("Draft" as const),
  });

  const [showPreviewMobile, setShowPreviewMobile] = useState(false);

  // --- EFECTE ---
  // Auto-generate slug (doar la creare)
  useEffect(() => {
    if (!article && formData.title) {
      const slug = formData.title
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // Elimină diacritice
        .replace(/[^a-z0-9]+/g, "-") // Înlocuiește caractere non-alphanum cu -
        .replace(/^-|-$/g, ""); // Trim dash
      setFormData((prev) => ({ ...prev, slug }));
    }
  }, [formData.title, article]);

  // --- HANDLERS ---
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validare simplă mărime (ex: max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "Fișier prea mare",
          description: "Imaginea trebuie să aibă sub 5MB.",
          variant: "destructive",
        });
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          coverImage: reader.result as string,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (status: "Draft" | "Published") => {
    if (!formData.title.trim()) {
      toast({
        title: "Titlu lipsă",
        description: "Te rugăm să adaugi un titlu articolului.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      await onSubmit({
        ...formData,
        status,
        tags: formData.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        author: "Admin", // Sau preluat din AuthContext
      });

      toast({
        title: status === "Published" ? "Publicat!" : "Salvat!",
        description: "Articolul a fost procesat cu succes.",
        className: "bg-green-600 text-white border-none",
      });

      // Navigare imediată pentru UX rapid
      navigate("/admin/articles");
    } catch (error: any) {
      console.error(error);
      toast({
        title: "Eroare",
        description: error.message || "Nu s-a putut salva articolul.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Memoize preview props pentru a evita re-randarea inutilă a preview-ului
  const previewProps = useMemo(
    () => ({
      title: formData.title || "Titlu Articol",
      content:
        formData.content ||
        "<p class='text-gray-400'>Conținutul va apărea aici...</p>",
      excerpt: formData.excerpt,
      category: formData.category,
      tags: formData.tags,
      coverImage: formData.coverImage,
      author: "Admin",
    }),
    [formData]
  );

  return (
    <div className="flex flex-col h-[calc(100vh-60px)] md:h-screen bg-gray-50/50">
      {/* --- HEADER TOOLBAR (FIXED TOP) --- */}
      <header className="bg-white border-b px-4 py-3 flex items-center justify-between shrink-0 sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/admin/articles")}
            className="hover:bg-gray-100 rounded-full"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </Button>
          <div>
            <h1 className="font-bold text-gray-900 leading-tight">
              {article ? "Editare" : "Articol Nou"}
            </h1>
            <p className="text-xs text-gray-500 hidden sm:block">
              {formData.slug ? `/noutati/${formData.slug}` : "Draft nesalvat"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Mobile Preview Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setShowPreviewMobile(!showPreviewMobile)}
          >
            <Eye
              className={`h-5 w-5 ${
                showPreviewMobile ? "text-primary" : "text-gray-500"
              }`}
            />
          </Button>

          <Button
            variant="outline"
            onClick={() => handleSubmit("Draft")}
            disabled={loading}
            className="hidden sm:flex"
          >
            <Save className="mr-2 h-4 w-4" /> Ciornă
          </Button>

          <Button
            onClick={() => handleSubmit("Published")}
            disabled={loading}
            className="bg-primary hover:bg-red-700 text-white min-w-[100px]"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <Globe className="mr-2 h-4 w-4" /> Publică
              </>
            )}
          </Button>
        </div>
      </header>

      {/* --- MAIN LAYOUT (GRID) --- */}
      <main className="flex-1 overflow-hidden relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
          {/* --- LEFT: EDITOR FORM (SCROLLABLE) --- */}
          <div
            className={`
            h-full overflow-y-auto p-4 sm:p-6 lg:p-8 bg-white 
            ${showPreviewMobile ? "hidden lg:block" : "block"}
          `}
          >
            <div className="max-w-2xl mx-auto space-y-8 pb-20">
              {/* 1. Titlu Principal */}
              <div className="space-y-2">
                <Input
                  value={formData.title}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="Titlul articolului aici..."
                  className="text-3xl sm:text-4xl font-serif font-bold border-none px-0 shadow-none focus-visible:ring-0 placeholder:text-gray-300 bg-transparent h-auto py-2 leading-tight"
                />
              </div>

              {/* 2. Cover Image */}
              <Card className="border-dashed border-2 shadow-none bg-gray-50/50">
                <CardContent className="p-0">
                  {formData.coverImage ? (
                    <div className="relative group aspect-video w-full overflow-hidden rounded-lg">
                      <img
                        src={formData.coverImage}
                        alt="Cover"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => {
                            setFormData((prev) => ({
                              ...prev,
                              coverImage: "",
                            }));
                            if (fileInputRef.current)
                              fileInputRef.current.value = "";
                          }}
                        >
                          <X className="mr-2 h-4 w-4" /> Șterge
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="h-40 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      <div className="bg-white p-3 rounded-full shadow-sm mb-2">
                        <ImageIcon className="h-6 w-6 text-gray-400" />
                      </div>
                      <p className="text-sm font-medium text-gray-600">
                        Adaugă imagine de copertă
                      </p>
                      <p className="text-xs text-gray-400">
                        Click pentru upload (max 5MB)
                      </p>
                    </div>
                  )}
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                </CardContent>
              </Card>

              {/* 3. Rich Text Editor */}
              <div className="prose-container min-h-[300px]">
                <Label className="mb-2 block text-gray-500 uppercase text-xs tracking-wider font-bold">
                  Conținut
                </Label>
                <RichTextEditor
                  content={formData.content}
                  onChange={(content) =>
                    setFormData((prev) => ({ ...prev, content }))
                  }
                />
              </div>

              {/* 4. Metadata Settings */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t">
                <div className="space-y-2">
                  <Label>Categorie</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(v) =>
                      setFormData((prev) => ({ ...prev, category: v }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>
                    Tag-uri{" "}
                    <span className="text-gray-400 font-normal">
                      (separate prin virgulă)
                    </span>
                  </Label>
                  <Input
                    value={formData.tags}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, tags: e.target.value }))
                    }
                    placeholder="ex: civil, lege, 2024"
                  />
                </div>

                <div className="col-span-1 sm:col-span-2 space-y-2">
                  <Label>
                    Rezumat (Excerpt){" "}
                    <span className="text-gray-400 font-normal">
                      - apare în listă
                    </span>
                  </Label>
                  <Textarea
                    value={formData.excerpt}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        excerpt: e.target.value,
                      }))
                    }
                    placeholder="Scurtă descriere a articolului..."
                    className="resize-none h-20"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* --- RIGHT: LIVE PREVIEW (SCROLLABLE) --- */}
          <div
            className={`
            h-full overflow-y-auto bg-gray-100/50 p-4 sm:p-8 border-l
            ${
              showPreviewMobile
                ? "block fixed inset-0 z-20 bg-white pt-20"
                : "hidden lg:block"
            }
          `}
          >
            <div className="max-w-2xl mx-auto h-full flex flex-col">
              <div className="flex items-center justify-between mb-6 shrink-0">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                  <Eye className="h-4 w-4" /> Live Preview
                </h3>
                {showPreviewMobile && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPreviewMobile(false)}
                  >
                    Închide Preview
                  </Button>
                )}
              </div>

              {/* Preview Container - Scaled down slightly to fit nicely */}
              <div className="bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden ring-1 ring-black/5 flex-1 min-h-[500px]">
                <ArticlePreview {...previewProps} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

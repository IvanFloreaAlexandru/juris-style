import React from "react";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, Tag, Image as ImageIcon } from "lucide-react";

// 1. Definim ce date așteaptă componenta
interface ArticlePreviewProps {
  title: string;
  content: string;
  excerpt?: string;
  category: string;
  tags?: string | string[]; // Poate fi string (din input) sau array (din DB)
  coverImage?: string;
  author?: string;
  date?: string | Date;
  status?: string;
}

export const ArticlePreview: React.FC<ArticlePreviewProps> = ({
  title,
  content,
  excerpt,
  category,
  tags,
  coverImage,
  author = "Admin",
  date = new Date(),
  status = "Draft",
}) => {
  // 2. Procesăm tag-urile (să funcționeze și dacă e string "a, b", și dacă e array ["a", "b"])
  const tagsArray = Array.isArray(tags)
    ? tags
    : tags
    ? tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  // Formatăm data
  const formattedDate = new Date(date).toLocaleDateString("ro-RO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="bg-white min-h-full">
      {/* Article Content Container */}
      <article className="max-w-4xl mx-auto px-6 py-12">
        {/* Header: Status & Category */}
        <div className="flex justify-between items-center mb-6">
          <Badge
            variant={status === "Published" ? "default" : "secondary"}
            className={
              status === "Published"
                ? "bg-green-600 hover:bg-green-700"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }
          >
            {status === "Published" ? "Publicat" : "Ciornă (Draft)"}
          </Badge>
          <span className="text-sm font-bold text-primary tracking-wide uppercase">
            {category || "Categorie"}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-gray-900">
          {title || "Titlul Articolului..."}
        </h1>

        {/* Excerpt */}
        {excerpt && (
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed border-l-4 border-primary/20 pl-4 italic">
            {excerpt}
          </p>
        )}

        {/* Meta Information */}
        <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-gray-100">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <User className="h-4 w-4" />
            <span>{author}</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{formattedDate}</span>
          </div>
        </div>

        {/* Cover Image */}
        {coverImage ? (
          <div className="mb-12 rounded-xl overflow-hidden shadow-sm border border-gray-100">
            <img
              src={coverImage}
              alt={title}
              className="w-full h-auto max-h-[500px] object-cover"
            />
          </div>
        ) : (
          // Placeholder dacă nu e imagine (doar în preview)
          <div className="mb-12 rounded-xl overflow-hidden bg-gray-50 border border-dashed border-gray-200 h-64 flex items-center justify-center text-gray-400">
            <div className="flex flex-col items-center gap-2">
              <ImageIcon className="h-8 w-8 opacity-50" />
              <span>Fără imagine de copertă</span>
            </div>
          </div>
        )}

        {/* Article Content HTML */}
        <div
          className="prose prose-lg prose-slate max-w-none
            prose-headings:font-bold prose-headings:tracking-tight
            prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4
            prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-3
            prose-p:text-base prose-p:leading-relaxed prose-p:mb-4
            prose-a:text-primary prose-a:no-underline hover:prose-a:underline
            prose-strong:text-foreground prose-strong:font-semibold
            prose-ul:my-6 prose-ol:my-6
            prose-li:my-2
            prose-blockquote:border-l-4 prose-blockquote:border-primary 
            prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-muted-foreground
            prose-img:rounded-lg prose-img:shadow-md"
          // AICI ESTE CHEIA: Injectăm HTML-ul primit din editor
          dangerouslySetInnerHTML={{
            __html:
              content ||
              "<p class='text-gray-400'>Conținutul articolului va apărea aici...</p>",
          }}
        />

        {/* Tags Footer */}
        {tagsArray.length > 0 && (
          <div className="mt-12 pt-6 border-t border-gray-100">
            <div className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
              <Tag className="h-4 w-4" />
              {tagsArray.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
};

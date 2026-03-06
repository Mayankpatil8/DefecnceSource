import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { articles } from "@/data/blogData";

const BlogArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <Layout>
        <section className="py-32 bg-background text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground mb-4">Article Not Found</h1>
          <Link to="/blog">
            <Button variant="outline">Back to Insights</Button>
          </Link>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Image */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-navy-dark/70" />
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-4 lg:px-8 pb-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="inline-block bg-gold/90 text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full mb-4">
                {article.category}
              </span>
              <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground max-w-3xl">
                {article.title}
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-5 text-sm text-muted-foreground mb-10 pb-6 border-b border-border">
              <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" />{article.date}</span>
              <span className="flex items-center gap-1.5"><User className="h-4 w-4" />{article.author}</span>
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{article.readTime}</span>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="prose prose-lg max-w-none
                prose-headings:font-heading prose-headings:text-foreground
                prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
                prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                prose-p:text-muted-foreground prose-p:leading-relaxed
                prose-li:text-muted-foreground
                prose-strong:text-foreground
                prose-ul:my-4 prose-ol:my-4"
            >
              {article.content.split("\n").map((line, i) => {
                const trimmed = line.trim();
                if (!trimmed) return null;
                if (trimmed.startsWith("## ")) return <h2 key={i}>{trimmed.slice(3)}</h2>;
                if (trimmed.startsWith("### ")) return <h3 key={i}>{trimmed.slice(4)}</h3>;
                if (trimmed.startsWith("- **")) {
                  const match = trimmed.match(/^- \*\*(.+?)\*\*:?\s*(.*)$/);
                  if (match) return <p key={i}><strong>{match[1]}:</strong> {match[2]}</p>;
                }
                if (trimmed.match(/^\d+\.\s\*\*/)) {
                  const match = trimmed.match(/^\d+\.\s\*\*(.+?)\*\*:?\s*(.*)$/);
                  if (match) return <p key={i}><strong>{match[1]}:</strong> {match[2]}</p>;
                }
                return <p key={i}>{trimmed}</p>;
              })}
            </motion.div>

            <div className="mt-14 pt-8 border-t border-border">
              <Link to="/blog">
                <Button variant="outline" className="gap-2">
                  <ArrowLeft className="h-4 w-4" /> Back to Insights
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BlogArticle;

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, User, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Layout from "@/components/Layout";
import { articles, categories } from "@/data/blogData";
import insights1 from "@/assets/insights.jpg";


const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const featured = articles.find((a) => a.featured);
  const rest = articles.filter((a) => !a.featured);
  const filtered = selectedCategory
    ? rest.filter((a) => a.category === selectedCategory)
    : rest;

  return (
    <Layout>
      {/* Hero */}
<section
  className="relative py-32 text-center text-white"
  style={{
    backgroundImage: `url(${insights1})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/35"></div>

  {/* Content */}
  <div className="relative z-10 container mx-auto px-4 lg:px-8">

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >

      <h1 className="font-heading text-4xl md:text-5xl font-bold text-gold mb-4">
        Industry Insights
      </h1>

      <p className="text-white/80 max-w-2xl mx-auto">
        Expert perspectives on defence industry trends, procurement strategies, and market developments
      </p>

    </motion.div>

  </div>

</section>

      {/* Featured Article */}
      {featured && (
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <span className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-6 block">
              Featured Article
            </span>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 items-center"
            >
              <Link to={`/blog/${featured.slug}`} className="block overflow-hidden rounded-xl">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-72 md:h-80 object-cover rounded-xl hover:scale-105 transition-transform duration-500"
                />
              </Link>
              <div>
                <span className="inline-block bg-gold/20 text-gold-dark text-xs font-semibold px-3 py-1 rounded-full mb-4">
                  {featured.category}
                </span>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-3">
                  <Link to={`/blog/${featured.slug}`} className="hover:text-navy transition-colors">
                    {featured.title}
                  </Link>
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">{featured.preview}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-6">
                  <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{featured.date}</span>
                  <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" />{featured.author}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{featured.readTime}</span>
                </div>
                <Link to={`/blog/${featured.slug}`}>
                  <Button className="bg-gold hover:bg-gold-dark text-accent-foreground font-semibold">
                    Read Article <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Articles + Sidebar */}
      <section className="py-16 bg-secondary/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Articles List */}
            <div className="lg:col-span-2">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-8">Latest Articles</h2>
              <div className="space-y-8">
                {filtered.map((a, i) => (
                  <motion.article
                    key={a.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="flex flex-col sm:flex-row gap-5 bg-card border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <Link to={`/blog/${a.slug}`} className="sm:w-48 flex-shrink-0">
                      <img src={a.image} alt={a.title} className="w-full h-44 sm:h-full object-cover" />
                    </Link>
                    <div className="p-5 flex flex-col justify-center">
                      <span className="inline-block w-fit bg-gold/20 text-gold-dark text-[10px] font-semibold px-2.5 py-0.5 rounded-full mb-2 uppercase tracking-wide">
                        {a.category}
                      </span>
                      <h3 className="font-heading text-lg font-semibold text-foreground mb-1.5">
                        <Link to={`/blog/${a.slug}`} className="hover:text-navy transition-colors">{a.title}</Link>
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3 line-clamp-2">{a.preview}</p>
                      <div className="flex items-center gap-3 text-[11px] text-muted-foreground mb-3">
                        <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{a.date}</span>
                        <span className="flex items-center gap-1"><User className="h-3 w-3" />{a.author}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{a.readTime}</span>
                      </div>
                      <Link to={`/blog/${a.slug}`} className="text-navy text-sm font-semibold hover:text-navy-light transition-colors inline-flex items-center gap-1">
                        Read More <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.article>
                ))}
                {filtered.length === 0 && (
                  <p className="text-muted-foreground text-center py-10">No articles in this category yet.</p>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Categories */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-heading text-lg font-bold text-foreground mb-5">Categories</h3>
                <ul className="space-y-3">
                  <li>
                    <button
                      onClick={() => setSelectedCategory(null)}
                      className={`flex items-center justify-between w-full text-sm transition-colors ${
                        !selectedCategory ? "text-navy font-semibold" : "text-muted-foreground hover:text-navy"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <ChevronRight className="h-3.5 w-3.5" /> All Articles
                      </span>
                      <span className="text-xs">({rest.length})</span>
                    </button>
                  </li>
                  {categories.map((c) => (
                    <li key={c.name}>
                      <button
                        onClick={() => setSelectedCategory(c.name)}
                        className={`flex items-center justify-between w-full text-sm transition-colors ${
                          selectedCategory === c.name ? "text-navy font-semibold" : "text-muted-foreground hover:text-navy"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <ChevronRight className="h-3.5 w-3.5" /> {c.name}
                        </span>
                        <span className="text-xs">({c.count})</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Newsletter */}
              <div className="bg-navy rounded-xl p-6">
                <h3 className="font-heading text-lg font-bold text-primary-foreground mb-2">Subscribe to Our Newsletter</h3>
                <p className="text-primary-foreground/60 text-sm mb-4">
                  Get the latest industry insights and market updates delivered to your inbox.
                </p>
                <form onSubmit={(e) => { e.preventDefault(); alert("Thank you for subscribing!"); }} className="space-y-3">
                  <Input
                    type="email"
                    required
                    placeholder="Your email address"
                    className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40"
                  />
                  <Button type="submit" className="w-full bg-gold hover:bg-gold-dark text-accent-foreground font-semibold">
                    Subscribe
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;

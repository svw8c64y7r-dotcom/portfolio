import React, { useState } from 'react';
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  Tag, 
  ArrowRight, 
  X, 
  Terminal, 
  CheckCircle2, 
  Copy, 
  Check, 
  Shield, 
  Share2,
  ArrowUpRight
} from 'lucide-react';
import { blogPostsData, BlogPost } from '../data/blogPosts';

export const Blog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);
  const [copiedSnippetId, setCopiedSnippetId] = useState<string | null>(null);

  const categories = ['All', 'VAPT', 'SOC', 'DFIR', 'GRC'];

  const filteredPosts = blogPostsData.filter(post => {
    if (selectedCategory === 'All') return true;
    return post.category === selectedCategory;
  });

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSnippetId(id);
    setTimeout(() => setCopiedSnippetId(null), 2000);
  };

  return (
    <section id="blog" className="py-24 bg-cream relative border-t border-navy/10 text-navy">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
              <BookOpen className="w-3.5 h-3.5 text-forest" />
              <span>Technical Research & Notes</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold font-editorial text-navy tracking-tight">
              Cybersecurity Blog & Research
            </h2>
            <p className="text-navy/70 text-base sm:text-lg mt-3 max-w-2xl font-sans">
              In-depth technical walkthroughs, attack recreation methodologies, detection engineering rules, and digital forensic teardowns.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none self-start md:self-end">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-forest text-cream font-bold shadow-sm'
                    : 'bg-white text-navy/70 hover:text-navy border border-navy/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => setReadingPost(post)}
              className="rounded-3xl bg-white border border-navy/10 hover:border-forest/40 p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 cursor-pointer group shadow-soft hover:shadow-card-hover"
            >
              <div>
                {/* Meta Header */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono font-semibold px-3 py-0.5 rounded-full bg-forest/[0.08] text-forest border border-forest/15">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-4 text-xs font-sans text-navy/60">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-forest" />
                      {post.publishedDate}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-navy/50" />
                      {post.readTime}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold font-editorial text-navy group-hover:text-forest transition-colors leading-snug mb-3">
                  {post.title}
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-navy/75 leading-relaxed line-clamp-3 mb-6">
                  {post.summary}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-navy/[0.07]">
                  {post.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-beige-50 border border-navy/10 text-xs font-mono text-navy/75"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-8 pt-4 border-t border-navy/[0.07] flex items-center justify-between text-xs font-sans">
                <span className="text-navy/60 font-medium">By {post.author}</span>
                <span className="text-forest font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>Read Article</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Full Article Reader Modal */}
        {readingPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-3xl max-h-[90vh] bg-cream border border-navy/15 rounded-3xl shadow-2xl overflow-y-auto font-sans flex flex-col text-navy">
              
              {/* Reader Header */}
              <div className="sticky top-0 bg-white px-6 py-5 border-b border-navy/10 flex items-center justify-between z-10">
                <div>
                  <span className="text-xs font-mono font-bold text-forest uppercase tracking-wider">
                    {readingPost.category} • {readingPost.readTime}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold font-editorial text-navy mt-1">
                    {readingPost.title}
                  </h3>
                </div>
                <button
                  onClick={() => setReadingPost(null)}
                  className="p-2 rounded-full text-navy/60 hover:text-navy hover:bg-beige-50 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Reader Body */}
              <div className="p-6 sm:p-8 space-y-6 text-sm text-navy/80">
                <div className="flex items-center gap-4 text-xs font-sans text-navy/60 border-b border-navy/10 pb-4">
                  <span>Published on {readingPost.publishedDate}</span>
                  <span>•</span>
                  <span>Author: {readingPost.author}</span>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-navy/10 text-sm font-sans text-navy/85 leading-relaxed shadow-soft-sm space-y-4">
                  <p className="font-medium text-navy text-base leading-relaxed">
                    {readingPost.content.introduction}
                  </p>

                  {readingPost.content.sections.map((section, sIdx) => (
                    <div key={sIdx} className="space-y-2 pt-4 border-t border-navy/10">
                      <h4 className="font-editorial text-lg font-bold text-navy">
                        {section.heading}
                      </h4>
                      <p className="text-navy/80 leading-relaxed text-sm">
                        {section.body}
                      </p>
                      {section.codeSnippet && (
                        <div>
                          <div className="flex items-center justify-between mb-1.5 mt-3">
                            <span className="text-[11px] font-mono font-bold text-forest uppercase">
                              {section.codeSnippet.language}
                            </span>
                            <button
                              onClick={() => handleCopyCode(section.codeSnippet!.code, `${readingPost.id}-${sIdx}`)}
                              className="flex items-center gap-1.5 text-xs font-sans text-navy/70 hover:text-forest transition-colors"
                            >
                              {copiedSnippetId === `${readingPost.id}-${sIdx}` ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-forest" />
                                  <span className="text-forest font-semibold">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy Snippet</span>
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="p-4 rounded-2xl bg-navy-950 border border-navy-800 text-xs font-mono text-lime-accent overflow-x-auto whitespace-pre shadow-soft">
                            {section.codeSnippet.code}
                          </pre>
                        </div>
                      )}
                      {section.callout && (
                        <div className="p-4 rounded-xl bg-forest/[0.06] border border-forest/15 text-xs text-navy/85">
                          <strong>Note:</strong> {section.callout}
                        </div>
                      )}
                    </div>
                  ))}

                  <div className="p-4 rounded-xl bg-beige-50 border border-navy/10 text-xs sm:text-sm text-navy/85">
                    <strong className="text-forest uppercase font-mono tracking-wider block mb-1">Key Remediation & Takeaway:</strong>
                    {readingPost.content.remediationOrTakeaway}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-4">
                  {readingPost.tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg bg-beige-50 border border-navy/10 text-xs font-mono text-navy">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Reader Footer */}
              <div className="sticky bottom-0 bg-white px-6 py-4 border-t border-navy/10 flex items-center justify-between">
                <span className="text-xs font-sans text-navy/60">Sri Ragav Surya • Cybersecurity Research</span>
                <button
                  onClick={() => setReadingPost(null)}
                  className="px-6 py-2 rounded-full text-xs font-semibold bg-forest text-cream hover:bg-forest-900 transition-colors"
                >
                  Close Article
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

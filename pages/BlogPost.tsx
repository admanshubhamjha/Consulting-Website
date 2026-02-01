
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BLOGS } from '../data/blogs';
import { ArrowLeft, Calendar, Clock, Tag, Share2 } from 'lucide-react';

const BlogPostPage: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = BLOGS.find(b => b.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Post not found</h1>
          <Link to="/blog" className="text-emerald-500 font-bold hover:underline">Back to blog</Link>
        </div>
      </div>
    );
  }

  // Simple Markdown-style rendering logic
  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      if (line.startsWith('# ')) return <h1 key={i} className="text-4xl md:text-5xl font-black text-white mt-12 mb-8 tracking-tighter">{line.replace('# ', '')}</h1>;
      if (line.startsWith('## ')) return <h2 key={i} className="text-3xl font-bold text-white mt-10 mb-6 tracking-tight border-l-4 border-emerald-500 pl-4">{line.replace('## ', '')}</h2>;
      if (line.startsWith('### ')) return <h3 key={i} className="text-2xl font-bold text-emerald-400 mt-8 mb-4">{line.replace('### ', '')}</h3>;
      if (line.startsWith('- ')) return <li key={i} className="text-slate-300 ml-6 list-disc mb-2 leading-relaxed">{line.replace('- ', '')}</li>;
      if (line.trim() === '') return <br key={i} />;
      return <p key={i} className="text-slate-400 text-lg leading-relaxed mb-6">{line}</p>;
    });
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <button 
        onClick={() => navigate('/blog')}
        className="flex items-center text-slate-500 hover:text-emerald-500 mb-12 font-medium transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Insights
      </button>

      <header className="mb-16">
        <div className="flex items-center space-x-4 mb-6">
          <span className="bg-emerald-500/10 text-emerald-400 text-xs font-black px-3 py-1 rounded uppercase tracking-widest">
            {post.category}
          </span>
          <div className="flex items-center text-slate-500 text-xs">
            <Calendar className="w-3.5 h-3.5 mr-1.5" />
            {post.date}
          </div>
          <div className="flex items-center text-slate-500 text-xs">
            <Clock className="w-3.5 h-3.5 mr-1.5" />
            {post.readTime}
          </div>
        </div>
        
        <h1 className="text-5xl lg:text-7xl font-black text-white mb-8 tracking-tighter leading-none">
          {post.title}
        </h1>
        
        <div className="flex flex-wrap gap-2 mb-10">
          {post.keywords.map((kw, idx) => (
            <span key={idx} className="bg-slate-900 border border-slate-800 text-slate-400 text-[10px] px-2 py-1 rounded uppercase">
              #{kw.replace(/\s/g, '')}
            </span>
          ))}
        </div>

        <div className="flex items-center border-y border-slate-900 py-6 mb-12">
          <img src="https://picsum.photos/seed/shubham/100/100" alt="Shubham Jha" className="w-12 h-12 rounded-full border-2 border-emerald-500/20 mr-4" />
          <div className="flex-grow">
            <div className="text-white font-bold">Shubham Jha</div>
            <div className="text-slate-500 text-sm">Growth & Performance Consultant</div>
          </div>
          <button className="p-3 bg-slate-900 hover:bg-slate-800 rounded-full text-slate-400 transition-all">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="prose prose-invert prose-emerald max-w-none">
        {renderContent(post.content)}
      </div>

      <div className="mt-24 bg-slate-900/50 border border-slate-800 rounded-3xl p-12 text-center">
        <h3 className="text-3xl font-black text-white mb-4">Want more growth insights?</h3>
        <p className="text-slate-400 mb-8 max-w-lg mx-auto">Join 5,000+ B2B marketers getting my weekly breakdown of high-performance strategies.</p>
        <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
          <input 
            type="email" 
            placeholder="Work email..." 
            className="flex-grow bg-slate-950 border border-slate-800 rounded-xl px-5 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-8 py-3 rounded-xl transition-all">
            Join Now
          </button>
        </div>
      </div>
    </article>
  );
};

export default BlogPostPage;

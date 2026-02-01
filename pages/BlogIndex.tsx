
import React from 'react';
import { Link } from 'react-router-dom';
import { BLOGS } from '../data/blogs';
import { Clock, Tag, ArrowRight } from 'lucide-react';

const BlogIndex: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-3xl mb-16">
        <h1 className="text-5xl lg:text-7xl font-black text-white mb-6 tracking-tighter">Growth <span className="text-emerald-500">Insights.</span></h1>
        <p className="text-xl text-slate-400">
          The technical side of marketing. Weekly deep dives into ABM, B2B SaaS demand generation, and omnichannel D2C performance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BLOGS.map((post) => (
          <Link 
            key={post.id} 
            to={`/blog/${post.slug}`} 
            className="group bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden hover:border-emerald-500/50 transition-all duration-300 flex flex-col"
          >
            <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-950 p-8 flex flex-col justify-end">
              <div className="bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded w-fit mb-4">
                {post.category}
              </div>
              <h2 className="text-2xl font-bold text-white leading-tight group-hover:text-emerald-500 transition-colors">
                {post.title}
              </h2>
            </div>
            
            <div className="p-8 flex-grow flex flex-col">
              <p className="text-slate-400 text-sm mb-6 line-clamp-3 leading-relaxed">
                {post.description}
              </p>
              
              <div className="mt-auto flex items-center justify-between text-xs text-slate-500 border-t border-slate-800 pt-6">
                <div className="flex items-center">
                  <Clock className="w-3.5 h-3.5 mr-1.5" />
                  {post.readTime}
                </div>
                <div className="flex items-center text-emerald-500 font-bold group-hover:translate-x-1 transition-transform">
                  Read Article <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BlogIndex;

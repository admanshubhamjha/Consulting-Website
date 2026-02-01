
import React from 'react';
import { Target, TrendingUp, BarChart, Settings, Search, Megaphone, Zap, BarChart2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ title, description, icon: Icon, features }: { title: string, description: string, icon: any, features: string[] }) => (
  <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl hover:border-emerald-500/50 transition-all duration-500 group">
    <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
      <Icon className="w-8 h-8 text-emerald-500" />
    </div>
    <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
    <p className="text-slate-400 mb-8 leading-relaxed">{description}</p>
    <ul className="space-y-3 mb-8">
      {features.map((f, i) => (
        <li key={i} className="flex items-start text-sm text-slate-300">
          <Zap className="w-4 h-4 text-sky-500 mr-2 shrink-0 mt-0.5" />
          {f}
        </li>
      ))}
    </ul>
    <Link to="/contact" className="inline-flex items-center text-emerald-500 font-bold hover:text-emerald-400">
      Consult on {title.split(' ')[0]} <TrendingUp className="ml-2 w-4 h-4" />
    </Link>
  </div>
);

const Services: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-3xl mb-20">
        <h1 className="text-5xl lg:text-7xl font-black text-white mb-6 tracking-tighter">Marketing Consulting <span className="text-emerald-500">Services.</span></h1>
        <p className="text-xl text-slate-400">
          Tailored growth systems for businesses that value data over guesswork. I specialize in complex sales cycles and high-scale consumer acquisition.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ServiceCard 
          icon={Target}
          title="B2B Demand Gen & ABM"
          description="For iPaaS and SaaS companies looking to penetrate enterprise accounts through hyper-targeted paid media."
          features={[
            'Intent-based Search Strategy',
            'LinkedIn Account-Based Targeting',
            'SDR-Marketing Feedback Loops',
            'C-Suite Persona Content Mapping'
          ]}
        />
        <ServiceCard 
          icon={BarChart2}
          title="D2C Performance Scaling"
          description="Aggressive omnichannel scaling for brands moving $100k+ in monthly GMV across major ad platforms."
          features={[
            'Facebook/Meta Scaling Models',
            'Google Shopping & PMax Opti',
            'Quick Commerce Ads (Zepto/Blinkit)',
            'Retention & LTV Optimization'
          ]}
        />
        <ServiceCard 
          icon={Settings}
          title="Marketing Audit & Strategy"
          description="A deep technical dive into your existing MarTech stack, tracking, and campaign performance."
          features={[
            'Pixel & API Tracking Cleanup',
            'Attribution Model Analysis',
            'Competitor Media Buying Intel',
            '30-60-90 Day Roadmap'
          ]}
        />
      </div>

      <div className="mt-32 bg-gradient-to-r from-emerald-500 to-sky-500 p-[1px] rounded-3xl">
        <div className="bg-slate-950 p-12 md:p-20 rounded-3xl text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Ready for a Zero-Waste <span className="text-emerald-500">Marketing Audit?</span></h2>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-10">
            I'll tear apart your current funnel and show you exactly where you're bleeding ROI. No fluff, just technical growth levers.
          </p>
          <Link to="/contact" className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-10 py-5 rounded-2xl font-bold text-xl transition-all shadow-lg shadow-emerald-500/20">
            Secure Your Audit Slot
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;


import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BarChart3, Target, Rocket, ShieldCheck, Globe, Trophy } from 'lucide-react';
import LeadMagnet from '../components/LeadMagnet';

const MetricCard = ({ label, value, subtext }: { label: string, value: string, subtext: string }) => (
  <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-2xl hover:border-emerald-500/30 transition-all duration-300">
    <div className="text-sm font-bold text-emerald-500 mb-2 uppercase tracking-widest">{label}</div>
    <div className="text-5xl font-black text-white mb-2">{value}</div>
    <div className="text-slate-400 text-sm leading-relaxed">{subtext}</div>
  </div>
);

const Home: React.FC = () => {
  return (
    <div className="space-y-32 mb-20">
      {/* Hero Section */}
      <section className="relative pt-20 lg:pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <div className="inline-flex items-center space-x-2 bg-slate-900 border border-slate-800 px-4 py-2 rounded-full text-sm font-medium text-emerald-400 animate-pulse">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Available for Q2 Consulting</span>
              </div>
              <h1 className="text-6xl lg:text-8xl font-black tracking-tighter text-white leading-none">
                B2B Growth <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-400">Architect.</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-xl leading-relaxed">
                Specializing in high-ticket <span className="text-white font-semibold">iPaaS & SaaS</span> scaling. I turn complex technical value into measurable pipeline velocity through ABM and performance marketing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center group"
                >
                  Book Strategy Audit
                  <ArrowUpRight className="ml-2 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/blog"
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all text-center"
                >
                  View Case Studies
                </Link>
              </div>
            </div>
            
            <div className="flex-1 relative">
              <div className="w-full aspect-square bg-gradient-to-tr from-emerald-500/20 to-sky-500/20 rounded-full absolute blur-[120px] -z-10"></div>
              <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-8 rounded-3xl relative">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: BarChart3, title: 'Data Driven', text: 'Proprietary ROI modeling for every channel.' },
                    { icon: Target, title: 'ABM Expert', text: 'Targeted account penetration for enterprise.' },
                    { icon: Rocket, title: 'Growth Ops', text: 'Full-stack marketing automation & lead scoring.' },
                    { icon: ShieldCheck, title: 'Scale Ready', text: 'Managing $4M+ in monthly media budget.' },
                  ].map((item, idx) => (
                    <div key={idx} className="p-6 bg-slate-950/50 rounded-2xl border border-slate-800/50 hover:border-emerald-500/20 transition-all">
                      <item.icon className="w-8 h-8 text-emerald-500 mb-4" />
                      <h3 className="text-white font-bold mb-1">{item.title}</h3>
                      <p className="text-slate-500 text-xs leading-tight">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="bg-slate-950 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <MetricCard 
              label="Experience" 
              value="8+ Years" 
              subtext="Deep expertise in Performance Marketing & Growth Strategy for global brands." 
            />
            <MetricCard 
              label="Ad Spend Managed" 
              value="$4M/mo" 
              subtext="Managing high-scale media budgets with strict ROI accountability and pacing." 
            />
            <MetricCard 
              label="Pipeline Generated" 
              value="$120M+" 
              subtext="Total attributable revenue generated for B2B SaaS and D2C portfolios." 
            />
          </div>
        </div>
      </section>

      {/* Lead Magnet Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <LeadMagnet 
          title="The 2025 ABM Technical Pre-Flight Checklist" 
          description="Don't spend a single dollar on LinkedIn until you've checked these 27 technical integration points between your CRM and Ad accounts." 
        />
      </section>

      {/* Trust Logos / Social Proof */}
      <section className="bg-slate-950 py-24 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-slate-500 font-bold text-sm uppercase tracking-[0.3em] mb-12">Trusted By Industry Leaders</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 items-center opacity-40 hover:opacity-100 transition-opacity">
            {['CloudGen', 'Dentsu', 'WomensCo', 'Omnicom', 'ScaleUp', 'Nexus'].map((brand, idx) => (
              <div key={idx} className="text-2xl font-black text-white italic tracking-tighter">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

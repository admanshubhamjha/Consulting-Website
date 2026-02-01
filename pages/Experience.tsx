
import React from 'react';
import { EXPERIENCE } from '../data/experience';
import { Calendar, Briefcase, CheckCircle2 } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="mb-20">
        <h1 className="text-5xl lg:text-7xl font-black text-white mb-6 tracking-tighter">Career <span className="text-sky-500">Proof.</span></h1>
        <p className="text-xl text-slate-400">
          8+ years of hands-on experience at top-tier agencies and high-growth startups. I bridge the gap between media buying and business revenue.
        </p>
      </div>

      <div className="space-y-12 relative">
        <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-800 md:block hidden"></div>
        
        {EXPERIENCE.map((exp, idx) => (
          <div key={idx} className="relative pl-0 md:pl-20 group">
            <div className="absolute left-6 top-8 w-4 h-4 bg-emerald-500 rounded-full border-4 border-slate-950 z-10 md:block hidden group-hover:scale-150 transition-transform"></div>
            
            <div className="bg-slate-900/30 border border-slate-800/50 p-8 rounded-3xl hover:bg-slate-900/50 transition-all duration-300">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                  <div className="flex items-center text-emerald-400 font-semibold">
                    <Briefcase className="w-4 h-4 mr-2" />
                    {exp.company}
                  </div>
                </div>
                <div className="flex items-center text-slate-500 text-sm bg-slate-950 px-4 py-2 rounded-full border border-slate-800">
                  <Calendar className="w-4 h-4 mr-2" />
                  {exp.period}
                </div>
              </div>

              <ul className="space-y-4">
                {exp.highlights.map((item, i) => (
                  <li key={i} className="flex items-start text-slate-400 leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-sky-500 mr-3 shrink-0 mt-1" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 p-8 bg-slate-900/20 border border-slate-800 rounded-2xl flex items-center justify-between">
        <div>
          <h4 className="text-white font-bold text-lg mb-1">Looking for a full CV?</h4>
          <p className="text-slate-500 text-sm">Download the comprehensive breakdown of my technical projects.</p>
        </div>
        <button className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-xl font-bold transition-all text-sm">
          Download PDF
        </button>
      </div>
    </div>
  );
};

export default Experience;

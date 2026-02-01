
import React from 'react';
import { Mail, ArrowRight, CheckCircle2 } from 'lucide-react';

interface LeadMagnetProps {
  title: string;
  description: string;
}

const LeadMagnet: React.FC<LeadMagnetProps> = ({ title, description }) => {
  const [email, setEmail] = React.useState('');
  const [isSubscribed, setIsSubscribed] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      // Simulate API call
      setTimeout(() => setEmail(''), 2000);
    }
  };

  return (
    <div className="bg-slate-900/50 border border-emerald-500/20 rounded-2xl p-8 md:p-12 overflow-hidden relative group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] -z-10 group-hover:bg-emerald-500/20 transition-all duration-700"></div>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-xl text-center md:text-left">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            <span>Free Technical Asset</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            {title}
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            {description}
          </p>
          
          <ul className="space-y-3 mb-8 text-left inline-block">
            {['HubSpot/Salesforce integration', 'LinkedIn Insight Tag blueprint', 'SDR handoff protocol'].map((item, idx) => (
              <li key={idx} className="flex items-center text-slate-300 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full md:w-[400px]">
          {isSubscribed ? (
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-8 text-center animate-in fade-in zoom-in duration-300">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Check your inbox!</h3>
              <p className="text-slate-400 text-sm">The checklist is on its way to your technical setup.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-2xl">
              <label className="block text-slate-400 text-xs font-semibold mb-2 uppercase tracking-widest">
                Business Email
              </label>
              <div className="relative mb-4">
                <Mail className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-4 rounded-xl flex items-center justify-center group transition-all"
              >
                Send Me The Checklist
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-center text-slate-500 text-[10px] mt-4 uppercase tracking-tighter">
                No spam. Only high-performance marketing insights.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default LeadMagnet;

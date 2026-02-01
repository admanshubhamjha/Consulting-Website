
import React from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Linkedin, Twitter, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h1 className="text-5xl lg:text-7xl font-black text-white mb-8 tracking-tighter">Scale <span className="text-emerald-500">Faster.</span></h1>
          <p className="text-xl text-slate-400 mb-12 leading-relaxed">
            Stop guessing and start growing. Whether you need a technical ABM setup or high-scale D2C media buying, let's talk about ROI.
          </p>

          <div className="space-y-8">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mr-6 shrink-0">
                <Mail className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">Direct Email</h4>
                <p className="text-slate-400">consulting@shubhamjha.com</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-12 h-12 bg-sky-500/10 rounded-xl flex items-center justify-center mr-6 shrink-0">
                <Linkedin className="w-6 h-6 text-sky-500" />
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">Professional DM</h4>
                <p className="text-slate-400">linkedin.com/in/shubham-jha</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mr-6 shrink-0">
                <MapPin className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">Location</h4>
                <p className="text-slate-400">Bengaluru, India (Remote Global)</p>
              </div>
            </div>
          </div>

          <div className="mt-16 p-8 bg-slate-900/40 border border-slate-800 rounded-3xl">
            <div className="flex items-center mb-6">
              <div className="flex -space-x-2 mr-4">
                {[1, 2, 3].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i+10}/50/50`} className="w-10 h-10 rounded-full border-2 border-slate-950" />
                ))}
              </div>
              <div className="text-sm font-bold text-white">Joined by 50+ Growth Heads</div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              "Shubham's audit was the turning point for our SaaS pipeline. We saw a 30% reduction in CAC within the first 60 days."
              <span className="block mt-2 text-emerald-500 font-bold">— Head of Growth, Nexus iPaaS</span>
            </p>
          </div>
        </div>

        <div>
          {submitted ? (
            <div className="bg-emerald-500/10 border border-emerald-500/30 p-12 rounded-3xl text-center animate-in zoom-in duration-500">
              <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-emerald-500/20">
                <CheckCircle className="w-10 h-10 text-slate-950" />
              </div>
              <h2 className="text-3xl font-black text-white mb-4 text-emerald-400">Strategy Session Requested!</h2>
              <p className="text-slate-400 text-lg mb-8">
                I'll review your details and get back to you within 24 hours with a suggested audit agenda.
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="text-emerald-500 font-bold hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-slate-900/60 border border-slate-800 p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[60px]"></div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-slate-400 text-xs font-black uppercase tracking-widest mb-2">Full Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all" 
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-xs font-black uppercase tracking-widest mb-2">Work Email</label>
                    <input 
                      required
                      type="email" 
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all" 
                      placeholder="jane@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 text-xs font-black uppercase tracking-widest mb-2">Service Needed</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none transition-all">
                    <option>B2B Demand Gen / ABM</option>
                    <option>D2C Performance Scaling</option>
                    <option>Technical Marketing Audit</option>
                    <option>Full-Stack Growth Ops</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 text-xs font-black uppercase tracking-widest mb-2">Monthly Ad Spend Range</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {['<$10k', '$10k-50k', '$50k-250k', '$250k+'].map((range) => (
                      <label key={range} className="relative cursor-pointer group">
                        <input type="radio" name="spend" className="peer sr-only" />
                        <div className="text-[10px] font-bold py-3 text-center border border-slate-800 rounded-lg bg-slate-950 text-slate-500 peer-checked:bg-emerald-500/10 peer-checked:border-emerald-500 peer-checked:text-emerald-400 transition-all">
                          {range}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 text-xs font-black uppercase tracking-widest mb-2">How can I help you grow?</label>
                  <textarea 
                    rows={4} 
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    placeholder="Briefly describe your current marketing challenges..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black py-5 rounded-2xl transition-all shadow-xl shadow-emerald-500/10 flex items-center justify-center text-lg"
                >
                  Request Strategy Call
                  <Send className="ml-3 w-5 h-5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;

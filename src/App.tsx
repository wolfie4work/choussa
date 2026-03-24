import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Zap, Users, Sparkles, Download, ChevronDown, Check, Menu, X } from 'lucide-react';

const Logo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="45" fill="#3662E3" />
    <circle cx="50" cy="50" r="32" fill="white" />
    <mask id="crescent-mask">
      <circle cx="50" cy="50" r="24" fill="white" />
      <circle cx="56" cy="50" r="20" fill="black" />
    </mask>
    <circle cx="50" cy="50" r="24" fill="#3662E3" mask="url(#crescent-mask)" />
  </svg>
);

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen selection:bg-brand/20 selection:text-brand">
      {/* Navbar */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo className="w-8 h-8" />
            <span className="font-display font-bold text-xl tracking-tight text-ink">choussa</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-ink-soft">
            <a href="#features" className="hover:text-ink transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-ink transition-colors">How it works</a>
            <a href="#faq" className="hover:text-ink transition-colors">FAQ</a>
            <a href="#pricing" className="hover:text-ink transition-colors">Pricing</a>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <button className="font-medium text-sm text-ink-soft hover:text-ink transition-colors">
              Log in
            </button>
            <button className="bg-brand text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-brand-hover transition-all shadow-sm flex items-center gap-2">
              Create account
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-ink-soft"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-slate-200 p-6 flex flex-col gap-4 shadow-lg overflow-hidden"
            >
              <a href="#features" className="font-medium text-ink-soft" onClick={() => setMobileMenuOpen(false)}>Features</a>
              <a href="#how-it-works" className="font-medium text-ink-soft" onClick={() => setMobileMenuOpen(false)}>How it works</a>
              <a href="#faq" className="font-medium text-ink-soft" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
              <a href="#pricing" className="font-medium text-ink-soft" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
              <hr className="border-slate-100 my-2" />
              <button className="font-medium text-ink-soft text-left">Log in</button>
              <button className="bg-brand text-white px-4 py-2 rounded-lg font-medium text-center">Create account</button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <main className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-50 [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
        
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-brand text-sm font-medium mb-8"
          >
            <Sparkles className="w-4 h-4" />
            <span>The modern Overleaf alternative</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold tracking-tight text-ink mb-6"
          >
            Write research documents <br className="hidden md:block" />
            <span className="text-brand">without the friction.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-ink-soft mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Choussa is the open-source typesetting system that makes academic writing feel natural and effortless. Real-time preview, seamless collaboration, and zero setup.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto bg-brand text-white px-8 py-3.5 rounded-xl font-medium hover:bg-brand-hover transition-all shadow-sm flex items-center justify-center gap-2">
              Start writing for free <ArrowRight className="w-4 h-4" />
            </button>
            <button className="w-full sm:w-auto bg-white text-ink border border-slate-200 px-8 py-3.5 rounded-xl font-medium hover:bg-slate-50 transition-colors shadow-sm">
              View templates
            </button>
          </motion.div>
        </div>

        {/* Editor Mockup */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-6xl mx-auto px-6 mt-20 relative z-10"
        >
          <motion.div 
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="rounded-2xl border border-slate-200/60 bg-white/50 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Window Header */}
            <div className="h-12 border-b border-slate-200/60 bg-slate-50/80 flex items-center px-4">
              <div className="flex gap-2 w-20">
                <div className="w-3 h-3 rounded-full bg-slate-300" />
                <div className="w-3 h-3 rounded-full bg-slate-300" />
                <div className="w-3 h-3 rounded-full bg-slate-300" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                  <span className="bg-white px-3 py-1 rounded-md border border-slate-200 shadow-sm text-ink font-medium">main.tex</span>
                  <span className="px-3 py-1 hover:bg-slate-200/50 rounded-md cursor-pointer transition-colors">references.bib</span>
                </div>
              </div>
              <div className="w-20"></div>
            </div>
            
            {/* Editor Body */}
            <div className="flex flex-col md:flex-row h-[600px]">
              {/* Code Pane */}
              <div className="w-full md:w-1/2 bg-[#0d1117] text-slate-300 font-mono text-sm p-6 overflow-y-auto leading-relaxed border-r border-slate-200/60">
                <div className="text-slate-500 mb-4">% main.tex</div>
                <div><span className="text-pink-400">\documentclass</span>{`{`}<span className="text-blue-300">article</span>{`}`}</div>
                <div><span className="text-pink-400">\usepackage</span>{`{`}<span className="text-blue-300">amsmath, graphicx</span>{`}`}</div>
                <br/>
                <div><span className="text-pink-400">\title</span>{`{`}<span className="text-blue-300">The Future of Typesetting</span>{`}`}</div>
                <div><span className="text-pink-400">\author</span>{`{`}<span className="text-blue-300">Choussa Team</span>{`}`}</div>
                <br/>
                <div><span className="text-pink-400">\begin</span>{`{`}<span className="text-blue-300">document</span>{`}`}</div>
                <div><span className="text-pink-400">\maketitle</span></div>
                <br/>
                <div><span className="text-pink-400">\section</span>{`{`}<span className="text-blue-300">Introduction</span>{`}`}</div>
                <div className="text-slate-300">Choussa is a modern, open-source alternative to Overleaf. It provides real-time compilation and an intuitive interface for academic writing.</div>
                <br/>
                <div><span className="text-pink-400">\begin</span>{`{`}<span className="text-blue-300">equation</span>{`}`}</div>
                <div className="pl-4 text-emerald-300">E = mc^2</div>
                <div><span className="text-pink-400">\end</span>{`{`}<span className="text-blue-300">equation</span>{`}`}</div>
                <br/>
                <div className="text-slate-300">As demonstrated in Equation 1, the relationship between mass and energy is fundamental.</div>
                <br/>
                <div><span className="text-pink-400">\end</span>{`{`}<span className="text-blue-300">document</span>{`}`}</div>
              </div>
              
              {/* Preview Pane */}
              <div className="w-full md:w-1/2 bg-slate-100 p-8 overflow-y-auto flex justify-center items-start">
                <div className="bg-white w-full max-w-[420px] shadow-md border border-slate-200 p-10 font-serif text-slate-900 min-h-full">
                  <h1 className="text-2xl font-bold text-center mb-2">The Future of Typesetting</h1>
                  <p className="text-center text-slate-600 mb-10 italic">Choussa Team</p>
                  
                  <h2 className="text-lg font-bold mb-3">1 Introduction</h2>
                  <p className="mb-4 text-sm leading-relaxed text-justify">
                    Choussa is a modern, open-source alternative to Overleaf. It provides real-time compilation and an intuitive interface for academic writing.
                  </p>
                  <div className="flex justify-between items-center my-8 text-sm">
                    <span className="flex-1 text-center italic text-lg">E = mc²</span>
                    <span className="text-slate-500">(1)</span>
                  </div>
                  <p className="mb-4 text-sm leading-relaxed text-justify">
                    As demonstrated in Equation 1, the relationship between mass and energy is fundamental.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>

      {/* Logos Section */}
      <section className="py-10 border-y border-slate-200 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative">
          <p className="text-sm font-medium text-slate-400 mb-6 uppercase tracking-wider px-6">Trusted by researchers at innovative institutions</p>
          
          {/* Gradient Masks */}
          <div className="absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-white to-transparent z-10 mt-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-white to-transparent z-10 mt-10 pointer-events-none"></div>
          
          <div className="flex w-max animate-marquee opacity-50 grayscale">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-16 md:gap-24 px-8 md:px-12">
                <div className="text-xl font-display font-bold">Stanford</div>
                <div className="text-xl font-display font-bold">MIT</div>
                <div className="text-xl font-display font-bold">Berkeley</div>
                <div className="text-xl font-display font-bold">Oxford</div>
                <div className="text-xl font-display font-bold">Cambridge</div>
                <div className="text-xl font-display font-bold">Harvard</div>
                <div className="text-xl font-display font-bold">Princeton</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-ink mb-4">Everything you need to write better</h2>
            <p className="text-lg text-ink-soft max-w-2xl mx-auto">Powerful features wrapped in a minimal, distraction-free interface designed specifically for modern researchers.</p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Large Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="md:col-span-2 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-blue-50 text-brand rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-ink mb-3">Real-time PDF Preview</h3>
              <p className="text-ink-soft leading-relaxed max-w-md">See your document update instantly as you type. Our optimized compilation engine means no more waiting for slow builds or dealing with cryptic LaTeX errors.</p>
            </motion.div>

            {/* Small Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-blue-50 text-brand rounded-xl flex items-center justify-center mb-6">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-ink mb-3">Multiplayer</h3>
              <p className="text-ink-soft leading-relaxed">Collaborate with co-authors in real-time. See cursors, leave comments, and track changes seamlessly.</p>
            </motion.div>

            {/* Small Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-blue-50 text-brand rounded-xl flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-ink mb-3">AI Assistance</h3>
              <p className="text-ink-soft leading-relaxed">Stuck on a complex table or equation? Let our built-in AI generate the LaTeX code for you instantly.</p>
            </motion.div>

            {/* Large Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="md:col-span-2 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-blue-50 text-brand rounded-xl flex items-center justify-center mb-6">
                <Download className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold text-ink mb-3">Export Anywhere</h3>
              <p className="text-ink-soft leading-relaxed max-w-md">Export your work to PDF, Word, HTML, or raw LaTeX source files. Your data is yours, and you're never locked into our ecosystem.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-display font-bold text-ink mb-16 text-center"
          >
            How it works
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-8 left-[16%] right-[16%] h-0.5 bg-slate-100 -z-10"></div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center bg-white"
            >
              <div className="w-16 h-16 bg-white border-2 border-slate-100 text-brand rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-display font-bold shadow-sm">1</div>
              <h3 className="text-xl font-display font-bold text-ink mb-3">Choose a template</h3>
              <p className="text-ink-soft">Start from scratch or pick from hundreds of journal, conference, and university templates.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center bg-white"
            >
              <div className="w-16 h-16 bg-white border-2 border-slate-100 text-brand rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-display font-bold shadow-sm">2</div>
              <h3 className="text-xl font-display font-bold text-ink mb-3">Write and edit</h3>
              <p className="text-ink-soft">Focus on your content while our engine handles the formatting and compilation in real-time.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center bg-white"
            >
              <div className="w-16 h-16 bg-white border-2 border-slate-100 text-brand rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-display font-bold shadow-sm">3</div>
              <h3 className="text-xl font-display font-bold text-ink mb-3">Export and share</h3>
              <p className="text-ink-soft">Download your pixel-perfect PDF or share a read-only link with reviewers and co-authors.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-slate-50">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-ink mb-4">Frequently asked questions</h2>
            <p className="text-lg text-ink-soft">Everything you need to know about the product and billing.</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-2"
          >
            <FAQItem 
              question="Does it support images and figures?" 
              answer="Yes! You can easily drag and drop images into the editor, and Choussa will automatically upload them and generate the appropriate LaTeX figure environment code."
            />
            <FAQItem 
              question="Is Choussa really free?" 
              answer="Yes, Choussa is open-source and completely free for individual researchers. We offer paid plans for large teams and institutions that need advanced administrative controls."
            />
            <FAQItem 
              question="Can I import my existing Overleaf projects?" 
              answer="Absolutely. You can upload a .zip file of your Overleaf project, and Choussa will import all your files, folders, and images automatically."
            />
            <FAQItem 
              question="Do I need to know LaTeX to use Choussa?" 
              answer="While knowing LaTeX helps, it's not strictly necessary. Our AI assistant and rich-text shortcuts allow you to write complex documents without memorizing syntax."
            />
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white border-t border-slate-200">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto px-6 text-center"
        >
          <Logo className="w-16 h-16 mx-auto mb-8" />
          <h2 className="text-4xl md:text-5xl font-display font-bold text-ink mb-6">
            Ready to write beautifully?
          </h2>
          <p className="text-xl text-ink-soft mb-10 max-w-2xl mx-auto">
            Join thousands of researchers, students, and professionals who have switched to Choussa for a better typesetting experience.
          </p>
          <button className="bg-brand text-white px-8 py-4 rounded-xl font-medium text-lg hover:bg-brand-hover transition-all shadow-sm flex items-center justify-center gap-2 mx-auto">
            Create your free account <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Logo className="w-6 h-6 grayscale opacity-60" />
            <span className="font-display font-bold text-slate-500 tracking-tight">choussa</span>
          </div>
          <div className="flex gap-8 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-ink transition-colors">Twitter</a>
            <a href="#" className="hover:text-ink transition-colors">GitHub</a>
            <a href="#" className="hover:text-ink transition-colors">Discord</a>
            <a href="#" className="hover:text-ink transition-colors">Privacy</a>
          </div>
          <div className="text-sm text-slate-500">
            © {new Date().getFullYear()} Choussa. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-slate-200 rounded-xl bg-white overflow-hidden">
      <button 
        className="w-full flex justify-between items-center text-left p-6 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-display font-bold text-ink text-lg">{question}</span>
        <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 pb-6 text-ink-soft leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

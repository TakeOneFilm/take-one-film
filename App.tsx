import React from 'react';
import { motion } from 'motion/react';
import { Camera, Film, Video, Mail, Instagram, Linkedin, ArrowRight, Play, CheckCircle2 } from 'lucide-react';

// --- Components ---

const LOGO_URL = "https://files.oaiusercontent.com/file-K77668696869686968696869?se=2026-03-16T09%3A33%3A59Z&sp=r&sv=2024-08-04&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3D686968696869686968696869.png&sig=..."; // Note: I will use the actual URL from the prompt in the next step if this placeholder doesn't work, but I'll try to use a generic way to reference the last uploaded image if possible. Actually, I'll use the provided URL.

const Navbar = () => {
  return (
    <nav classname="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-white/5">
      <div classname="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div classname="h-12 flex items-center group">
          <img src="https://files.oaiusercontent.com/file-K77668696869686968696869?se=2026-03-16T09%3A33%3A59Z&amp;sp=r&amp;sv=2024-08-04&amp;sr=b&amp;rscc=max-age%3D604800%2C%20immutable%2C%20private&amp;rscd=attachment%3B%20filename%3D686968696869686968696869.png&amp;sig=..." alt="Take One Film Logo" classname="h-full w-auto invert brightness-0 invert group-hover:animate-jitter transition-all" this="" filter="" makes="" black="" parts="" white="" referrerpolicy="no-referrer"/>
        </div>
        <div classname="hidden md:flex items-center gap-8">
          {['Portfolio', 'Diensten', 'Over mij', 'Contact'].map((item) => (
            <a key="{item}" href="{`#${item.toLowerCase()}`}" classname="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50 hover:text-brand-teal transition-colors">
              {item}
            </a>
          ))}
          <button classname="bg-brand-teal/20 border border-brand-teal/40 text-brand-teal px-5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-widest hover:bg-brand-teal hover:text-black transition-all">
            Boek Nu
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section classname="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Video Background (Showreel) */}
      <div classname="absolute inset-0 z-0">
        <video autoplay="" loop="" muted="" playsinline="" classname="w-full h-full object-cover opacity-40 grayscale-[0.5] sepia-[0.2]">
          <source src="https://assets.mixkit.co/videos/preview/mixkit-cinematographer-filming-a-scene-in-the-forest-41134-large.mp4" type="video/mp4"/>
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Vintage Overlays */}
      <div classname="absolute inset-0 z-10 pointer-events-none">
        <div classname="film-burn"/>
        {/* Vignette */}
        <div classname="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.9)_100%)]"/>
        
        {/* Light Leak */}
        <div classname="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-brand-purple/30 blur-[120px] rounded-full mix-blend-screen animate-pulse"/>
        <div classname="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-brand-teal/20 blur-[100px] rounded-full mix-blend-screen"/>
      </div>

      {/* Background Overlay */}
      <div classname="absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-transparent to-black"/>

      <div classname="relative z-20 text-center px-6 max-w-5xl">
        <motion.div initial="{{" opacity:="" 0,="" scale:="" 0.95="" }}="" animate="{{" opacity:="" 1,="" scale:="" 1="" }}="" transition="{{" duration:="" 1="" }}="">
          <div classname="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Viewfinder Corners */}
            <div classname="absolute top-10 left-10 w-20 h-20 border-t-2 border-l-2 border-white/30"/>
            <div classname="absolute top-10 right-10 w-20 h-20 border-t-2 border-r-2 border-white/30"/>
            <div classname="absolute bottom-10 left-10 w-20 h-20 border-b-2 border-l-2 border-white/30"/>
            <div classname="absolute bottom-10 right-10 w-20 h-20 border-b-2 border-r-2 border-white/30"/>
            
            {/* REC Indicator */}
            <div classname="absolute top-12 left-32 flex items-center gap-2 animate-jitter">
              <div classname="w-3 h-3 bg-red-600 rounded-full animate-pulse"/>
              <span classname="text-white/50 font-mono text-[10px] tracking-widest uppercase">REC</span>
            </div>

            {/* Floating Film Icons */}
            <div classname="absolute top-[20%] right-[15%] text-brand-teal/20 animate-float">
              <film size="{40}"/>
            </div>
            <div classname="absolute bottom-[25%] left-[10%] text-brand-purple/20 animate-float" style="{{" animationdelay:="" '2s'="" }}="">
              <camera size="{32}"/>
            </div>

            {/* Spinning Film Roll (Decorative) */}
            <div classname="absolute top-1/2 -right-20 -translate-y-1/2 opacity-5 pointer-events-none hidden lg:block">
              <film size="{400}" classname="animate-[spin_20s_linear_infinite]"/>
            </div>

            {/* Technical Specs */}
            <div classname="absolute bottom-12 left-32 hidden md:flex flex-col gap-1 text-white/30 font-mono text-[9px] tracking-[0.2em] uppercase">
              <span>ISO 400</span>
              <span>24 FPS</span>
              <span>35MM FILM</span>
            </div>
            
            <div classname="absolute bottom-12 right-32 hidden md:flex flex-col items-end gap-1 text-white/30 font-mono text-[9px] tracking-[0.2em] uppercase">
              <span>TC 00:12:44:02</span>
              <span>BATT 84%</span>
            </div>
          </div>

          <span classname="inline-block py-1 px-4 rounded-full bg-brand-teal/10 border border-brand-teal/30 text-brand-teal text-[9px] font-mono uppercase tracking-[0.4em] mb-10 relative">
            Est. 2024 • Analog Soul
            <div classname="absolute -top-1 -right-1 w-2 h-2 bg-brand-purple rounded-full animate-ping"/>
          </span>
          <h1 classname="text-6xl md:text-8xl lg:text-9xl font-display font-black text-white tracking-tighter leading-[0.95] mb-12 uppercase italic">
            Jouw verhaal.<br/>
            <span classname="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-brand-purple">Eén take.</span><br/>
            <span classname="text-white">Perfect vastgelegd</span>
          </h1>
          <div classname="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
            <button classname="w-full sm:w-auto bg-brand-teal text-black px-8 py-3 rounded-full text-[11px] font-mono uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white transition-colors">
              Bekijk Showreel <play size="{14}" fill="currentColor"/>
            </button>
            <button classname="w-full sm:w-auto border border-brand-purple text-brand-purple px-8 py-3 rounded-full text-[11px] font-mono uppercase tracking-widest hover:bg-brand-purple hover:text-white transition-all">
              Start een Project
            </button>
          </div>
        </motion.div>
      </div>

      {/* Film Frame Details */}
      <div classname="absolute top-10 left-10 z-20 text-[9px] font-mono text-brand-teal/40 uppercase tracking-[0.2em] hidden md:block">
        Rec [●] 00:24:12:08
      </div>
      <div classname="absolute bottom-10 right-10 z-20 text-[9px] font-mono text-brand-purple/40 uppercase tracking-[0.2em] hidden md:block">
        4K RAW • 24FPS
      </div>

      {/* Scroll Indicator */}
      <motion.div animate="{{" y:="" [0,="" 10,="" 0]="" }}="" transition="{{" repeat:="" infinity,="" duration:="" 2="" }}="" classname="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
        <div classname="w-px h-16 bg-gradient-to-b from-brand-teal/50 to-transparent mx-auto"/>
      </motion.div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    { title: "Urban Pulse", category: "Commercial", image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=1000" },
    { title: "Mountain High", category: "Documentary", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000" },
    { title: "Neon Nights", category: "Music Video", image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1000" },
    { title: "The Architect", category: "Corporate", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" },
    { title: "Wild Spirit", category: "Nature", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000" },
    { title: "Velocity", category: "Sports", image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=1000" },
  ];

  return (
    <section id="portfolio" classname="py-24 bg-black text-white px-6">
      <div classname="max-w-7xl mx-auto">
          <div classname="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span classname="text-brand-teal font-mono text-[10px] tracking-[0.3em] uppercase mb-4 block animate-jitter">
                // Selected Works
              </span>
              <h2 classname="text-4xl md:text-6xl font-display font-black uppercase italic tracking-tighter mb-4">Portfolio</h2>
              <p classname="text-white/50 max-w-md">Een selectie van ons meest recente werk, variërend van high-end commercials tot meeslepende verhalen.</p>
              <div classname="mt-2 text-brand-purple italic font-serif text-sm opacity-60">
                "Elke frame vertelt een verhaal..."
              </div>
            </div>
            <div classname="flex gap-4">
            {['Alles', 'Commercial', 'Docu', 'Music'].map(f => (
              <button key="{f}" classname="text-sm font-bold uppercase tracking-widest text-white/40 hover:text-brand-teal transition-colors">{f}</button>
            ))}
          </div>
        </div>

        <div classname="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, i) => (
            <motion.div key="{i}" whilehover="{{" y:="" -10="" }}="" classname="playful-tilt vintage-frame group cursor-pointer relative">
              {/* Random Tape for Portfolio */}
              <div classname="{`vintage-tape" ${i="" %="" 2="==" 0="" ?="" 'vintage-tape-teal="" -top-2="" -left-2="" rotate-[-10deg]'="" :="" 'vintage-tape-purple="" -top-2="" -right-2="" rotate-[15deg]'}="" opacity-0="" group-hover:opacity-100="" transition-opacity="" duration-500`}=""/>
              
              <div classname="vintage-frame-inner relative aspect-video">
                <img src="{project.image}" alt="{project.title}" classname="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[0.4] group-hover:grayscale-0" referrerpolicy="no-referrer"/>
                <div classname="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div classname="w-14 h-14 rounded-full bg-brand-teal/20 backdrop-blur-md flex items-center justify-center border border-brand-teal/30">
                    <play fill="#72b9a4" classname="text-brand-teal" size="{20}"/>
                  </div>
                </div>
                <div classname="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 to-transparent">
                  <p classname="text-[9px] font-mono text-brand-teal uppercase tracking-widest mb-1">{project.category}</p>
                  <h3 classname="text-xl font-bold font-display uppercase italic tracking-tight">{project.title}</h3>
                </div>
                {/* Frame detail */}
                <div classname="absolute top-4 right-4 text-[8px] font-mono text-white/20 opacity-0 group-hover:opacity-100 transition-opacity">
                  FRAME_{i + 1024}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { icon: <film/>, title: "Commercials", desc: "High-end video's die jouw merk naar een hoger niveau tillen en resultaat leveren." },
    { icon: <video/>, title: "Evenementen", desc: "Vang de sfeer en energie van jouw evenement met een dynamische aftermovie." },
    { icon: <camera/>, title: "Bedrijfsvideo's", desc: "Vertel het verhaal achter jouw bedrijf en maak een blijvende indruk op klanten." },
  ];

  return (
    <section id="diensten" classname="py-24 bg-[#0a0a0a] text-white px-6">
      <div classname="max-w-7xl mx-auto">
        <div classname="text-center mb-20">
          <span classname="text-brand-purple font-mono text-[10px] tracking-[0.3em] uppercase mb-4 block animate-jitter">
            // What I Do
          </span>
          <h2 classname="text-4xl md:text-6xl font-display font-black uppercase italic tracking-tighter mb-6">Diensten</h2>
          <p classname="text-white/50 max-w-2xl mx-auto font-mono text-[10px] uppercase tracking-widest">Wij bieden een breed scala aan videoproductie diensten, altijd met een focus op kwaliteit en storytelling.</p>
        </div>

        <div classname="grid grid-cols-1 md:grid-cols-3 gap-12">
          {services.map((s, i) => (
            <div key="{i}" classname="p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-brand-teal/30 transition-all group playful-tilt">
              <div classname="w-14 h-14 rounded-2xl bg-brand-teal/10 flex items-center justify-center text-brand-teal mb-6 group-hover:bg-brand-teal group-hover:text-black transition-all shadow-[0_0_20px_rgba(114,185,164,0.1)]">
                {s.icon}
              </div>
              <h3 classname="text-2xl font-bold mb-4 font-display uppercase italic tracking-tight">{s.title}</h3>
              <p classname="text-white/40 leading-relaxed text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="over mij" classname="py-24 bg-black text-white px-6 overflow-hidden">
      <div classname="max-w-7xl mx-auto">
        <div classname="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div classname="relative playful-tilt">
            <div classname="vintage-tape -top-4 -left-4 opacity-80 rotate-[-15deg]"/>
            <div classname="vintage-tape -top-2 right-10 opacity-60 rotate-[5deg] vintage-tape-teal"/>
            <div classname="vintage-tape -bottom-4 -right-4 rotate-12 opacity-60"/>
            <div classname="vintage-tape bottom-10 -left-6 rotate-[-20deg] opacity-70 vintage-tape-purple"/>
            <div classname="vintage-frame">
              <div classname="vintage-frame-inner aspect-[4/5]">
                <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&amp;fit=crop&amp;q=80&amp;w=1000" alt="Videographer at work" classname="w-full h-full object-cover grayscale-[0.6] hover:grayscale-0 transition-all duration-1000" referrerpolicy="no-referrer"/>
              </div>
            </div>
            {/* Playful Note */}
            <div classname="absolute -right-12 top-1/2 -translate-y-1/2 hidden xl:block">
              <p classname="font-serif italic text-brand-teal text-lg whitespace-nowrap rotate-90 origin-left opacity-60">
                Passie voor analoog &rarr;
              </p>
            </div>
            {/* Decorative elements */}
            <div classname="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-purple/20 blur-[100px] rounded-full"/>
            <div classname="absolute -top-4 -left-4 border-t-2 border-l-2 border-brand-teal w-16 h-16 opacity-50"/>
          </div>
          
          <div>
            <span classname="text-brand-purple font-mono uppercase tracking-[0.3em] text-[10px] mb-6 block">Het verhaal achter de lens</span>
            <h2 classname="text-5xl md:text-7xl font-display font-black uppercase italic tracking-tighter mb-10 leading-none">Passie voor <br/><span classname="text-brand-teal">het analoge</span> gevoel</h2>
            <div classname="space-y-8 text-white/60 leading-relaxed font-serif italic text-lg">
              <p>
                Bij <span classname="text-brand-teal font-mono not-italic font-bold">Take One Film</span> geloven we dat elk verhaal uniek is en het verdient om op een authentieke manier verteld te worden. Onze stijl is diep geworteld in de esthetiek van analoge film: korrelig, sfeervol en vol karakter.
              </p>
              <p>
                Of het nu gaat om een commercieel project of een persoonlijke documentaire, we streven naar die ene perfecte take die de essentie van het moment vastlegt. Geen overbodige opsmuk, maar pure emotie en visuele kracht.
              </p>
              <div classname="pt-8 grid grid-cols-2 gap-12">
                <div classname="border-l border-brand-teal/30 pl-6">
                  <h4 classname="text-4xl font-display text-brand-teal">5+</h4>
                  <p classname="text-[9px] font-mono uppercase tracking-widest text-white/30 mt-2">Jaar Ervaring</p>
                </div>
                <div classname="border-l border-brand-purple/30 pl-6">
                  <h4 classname="text-4xl font-display text-brand-purple">100+</h4>
                  <p classname="text-[9px] font-mono uppercase tracking-widest text-white/30 mt-2">Projecten</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" classname="py-24 bg-black text-white px-6">
      <div classname="max-w-7xl mx-auto">
        <div classname="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 classname="text-4xl md:text-6xl font-display font-black uppercase italic tracking-tighter mb-8">Laten we <br/>iets creëren</h2>
            <p classname="text-white/60 mb-12 max-w-md italic font-serif">Heb je een project in gedachten of wil je gewoon even sparren? Neem contact op en laten we kijken wat we voor elkaar kunnen betekenen.</p>
            
            <div classname="space-y-6">
              <div classname="flex items-center gap-4">
                <div classname="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-brand-teal">
                  <mail size="{20}"/>
                </div>
                <div>
                  <p classname="text-xs text-white/40 uppercase font-bold tracking-widest">Email</p>
                  <p classname="text-lg font-medium">hello@takeone.film</p>
                </div>
              </div>
              <div classname="flex items-center gap-4">
                <div classname="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-brand-purple">
                  <instagram size="{20}"/>
                </div>
                <div>
                  <p classname="text-xs text-white/40 uppercase font-bold tracking-widest">Instagram</p>
                  <p classname="text-lg font-medium">@takeonefilm</p>
                </div>
              </div>
            </div>
          </div>

          <div classname="bg-white/5 p-8 md:p-12 rounded-[40px] border border-brand-teal/20 relative overflow-hidden group">
            <div classname="vintage-tape -top-2 -left-2 rotate-[-10deg] opacity-40 group-hover:opacity-100 transition-opacity"/>
            <div classname="vintage-tape -bottom-2 -right-2 rotate-[15deg] opacity-40 group-hover:opacity-100 transition-opacity vintage-tape-purple"/>
            <div classname="absolute top-0 right-0 w-32 h-32 bg-brand-teal/5 blur-3xl group-hover:bg-brand-teal/10 transition-colors"/>
            <form classname="space-y-6 relative z-10">
              <div classname="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div classname="space-y-2">
                  <label classname="text-[9px] font-mono uppercase tracking-widest text-white/30">Naam</label>
                  <input type="text" classname="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-teal transition-colors text-sm font-mono" placeholder="Jouw naam"/>
                </div>
                <div classname="space-y-2">
                  <label classname="text-[9px] font-mono uppercase tracking-widest text-white/30">Email</label>
                  <input type="email" classname="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-teal transition-colors text-sm font-mono" placeholder="jouw@email.com"/>
                </div>
              </div>
              <div classname="space-y-2">
                <label classname="text-[9px] font-mono uppercase tracking-widest text-white/30">Onderwerp</label>
                <select classname="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-teal transition-colors appearance-none text-sm font-mono">
                  <option>Commercial</option>
                  <option>Evenement</option>
                  <option>Bedrijfsvideo</option>
                  <option>Anders</option>
                </select>
              </div>
              <div classname="space-y-2">
                <label classname="text-[9px] font-mono uppercase tracking-widest text-white/30">Bericht</label>
                <textarea rows="{4}" classname="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-teal transition-colors text-sm font-mono" placeholder="Vertel ons over je project..."></textarea>
              </div>
              <button classname="w-full bg-brand-teal text-black font-mono uppercase tracking-widest text-[11px] py-4 rounded-xl transition-all shadow-lg shadow-brand-teal/10 hover:bg-brand-purple hover:shadow-brand-purple/20">
                Verstuur Bericht
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer classname="py-12 bg-black border-t border-white/10 px-6">
      <div classname="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div classname="h-10 flex items-center">
          <img src="https://files.oaiusercontent.com/file-K77668696869686968696869?se=2026-03-16T09%3A33%3A59Z&amp;sp=r&amp;sv=2024-08-04&amp;sr=b&amp;rscc=max-age%3D604800%2C%20immutable%2C%20private&amp;rscd=attachment%3B%20filename%3D686968696869686968696869.png&amp;sig=..." alt="Take One Film Logo" classname="h-full w-auto brightness-0 invert" referrerpolicy="no-referrer"/>
        </div>
        <p classname="text-white/40 text-sm">© 2026 Take One Film. Alle rechten voorbehouden.</p>
        <div classname="flex gap-6">
          <instagram size="{20}" classname="text-white/40 hover:text-brand-purple cursor-pointer transition-colors"/>
          <linkedin size="{20}" classname="text-white/40 hover:text-brand-teal cursor-pointer transition-colors"/>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div classname="min-h-screen bg-black font-sans selection:bg-brand-teal selection:text-black">
      <div classname="film-grain"/>
      <div classname="film-scratches"/>
      <div classname="film-dust"/>
      <navbar/>
      <main>
        <hero/>
        <div classname="film-strip opacity-20"/>
        <portfolio/>
        <div classname="film-strip opacity-10 rotate-1 scale-110"/>
        <services/>
        <div classname="film-strip opacity-20 -rotate-1 scale-105"/>
        <about/>
        <contact/>
      </main>
      <footer/>
    </div>
  );
}

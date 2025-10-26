import React, { useRef, useState, useEffect } from 'react';

function Crosshair({ containerRef, color }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setPosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        });
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      return () => container.removeEventListener('mousemove', handleMouseMove);
    }
  }, [containerRef]);

  return (
    <>
      <div
        className="absolute top-0 h-full w-px pointer-events-none opacity-30 transition-all duration-100"
        style={{
          left: position.x,
          backgroundColor: color
        }}
      />
      <div
        className="absolute left-0 w-full h-px pointer-events-none opacity-30 transition-all duration-100"
        style={{
          top: position.y,
          backgroundColor: color
        }}
      />
    </>
  );
}

// Unique Vertical Side Navigation
function CreativeHeader() {
  const [activeSection, setActiveSection] = useState('intro');
  const [isExpanded, setIsExpanded] = useState(false);

  const navItems = [
    { id: 'intro', label: 'INTRO', symbol: '◆', rotation: '0deg' },
    { id: 'story', label: 'STORY', symbol: '◇', rotation: '90deg' },
    { id: 'craft', label: 'CRAFT', symbol: '◈', rotation: '180deg' },
    { id: 'contact', label: 'CONNECT', symbol: '◉', rotation: '270deg' }
  ];

  return (
    <>
      {/* Floating Logo Top Left */}
      <div className="fixed top-8 left-8 z-50 flex items-center gap-3 animate-float-subtle">
        <div className="w-12 h-12 border-2 border-white/60 rounded-full flex items-center justify-center backdrop-blur-md bg-black/40 rotate-animation">
          <span className="text-white font-bold text-xl">◉</span>
        </div>
        <span className="hidden md:block text-white font-bold text-xl tracking-widest">Ayush v</span>
      </div>

      {/* Vertical Side Navigation - Right Side */}
      <nav 
        className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-6"
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        {navItems.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className="group relative flex items-center justify-end"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Label that appears on hover */}
            <span 
              className={`absolute right-16 bg-black/90 backdrop-blur-md border border-white/20 px-4 py-2 rounded-lg text-white font-semibold text-sm tracking-wider transition-all duration-300 whitespace-nowrap ${
                isExpanded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
              }`}
            >
              {item.label}
            </span>

            {/* Dot/Symbol Navigation */}
            <div 
              className={`relative w-12 h-12 rounded-full border-2 transition-all duration-500 flex items-center justify-center ${
                activeSection === item.id 
                  ? 'border-white bg-white/20 scale-110' 
                  : 'border-white/40 bg-black/40 hover:border-white/80 hover:scale-105'
              }`}
              style={{
                transform: activeSection === item.id ? `rotate(${item.rotation})` : 'rotate(0deg)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <span className={`text-xl transition-colors duration-300 ${
                activeSection === item.id ? 'text-white' : 'text-white/60'
              }`}>
                {item.symbol}
              </span>
            </div>

            {/* Active indicator line */}
            {activeSection === item.id && (
              <div className="absolute right-0 w-20 h-px bg-gradient-to-l from-white to-transparent animate-pulse" />
            )}
          </button>
        ))}

        {/* Decorative line connecting dots */}
        <div className="absolute right-[23px] top-[24px] bottom-[24px] w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
      </nav>

      {/* Bottom Corner Time/Location */}
      <div className="fixed bottom-8 left-8 z-50 text-white/60 text-sm font-mono animate-fade-in">
        <div className="backdrop-blur-md bg-black/40 border border-white/20 rounded-lg px-4 py-2">
          <div>LOCAL TIME: {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</div>
        </div>
      </div>

      {/* Top Right Social Icons */}
      <div className="fixed top-8 right-8 z-50 flex gap-4">
        {['◇', '◈', '◉'].map((icon, i) => (
          <div 
            key={i}
            className="w-10 h-10 border border-white/40 rounded-lg flex items-center justify-center backdrop-blur-md bg-black/40 hover:border-white hover:scale-110 transition-all duration-300 cursor-pointer"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <span className="text-white/60 hover:text-white">{icon}</span>
          </div>
        ))}
      </div>
    </>
  );
}

// Hero Component (unchanged)
function Hero() {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="relative h-screen overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center"
    >
      <Crosshair containerRef={containerRef} color='#ffffff' />
      
      <div className="absolute top-[10%] left-[5%] w-[300px] h-[300px] bg-white/5 rounded-full blur-[80px] animate-float" />
      <div className="absolute bottom-[10%] right-[5%] w-[250px] h-[250px] bg-gray-500/10 rounded-full blur-[80px] animate-float-reverse" />
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />

      <div className="relative z-10 text-center text-white max-w-4xl px-6">
        <h1 
          className={`text-6xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text text-transparent">
           AYUSH V
          </span>
        </h1>

        <p 
          className={`text-xl md:text-2xl lg:text-3xl font-light mb-12 text-gray-400 transition-all duration-1000 ease-out delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Creative Developer & Designer
        </p>

        <div 
          className={`w-24 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-12 transition-all duration-1000 ease-out delay-300 ${
            isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}
        />

        <div 
          className={`flex flex-col sm:flex-row gap-6 justify-center transition-all duration-1000 ease-out delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <button className="group relative px-10 py-4 text-lg font-semibold rounded-full bg-white text-black transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-white/20 overflow-hidden">
            <span className="relative z-10">View Work</span>
            <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
          
          <button className="group px-10 py-4 text-lg font-semibold rounded-full border-2 border-white/30 text-white transition-all duration-300 hover:bg-white hover:text-black hover:border-white hover:scale-105 hover:shadow-2xl hover:shadow-white/20">
            Contact Me
          </button>
        </div>
      </div>
    </div>
  );
}

// About Section with Diagonal Layout
function AboutSection() {
  return (
    <section className="relative bg-black py-32 px-6 border-t border-white/10 overflow-hidden">
      {/* Diagonal background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-gray-900/50 to-transparent transform skew-x-12" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          {/* Left side - tilted card */}
          <div className="md:col-span-2 relative">
            <div className="w-full h-[500px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl border border-white/10 transform hover:rotate-3 transition-transform duration-500 flex items-center justify-center overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="text-white/20 text-8xl group-hover:scale-110 transition-transform duration-500">◇</span>
            </div>
          </div>

          {/* Right side - content with stagger animation */}
          <div className="md:col-span-3 space-y-8">
            <div className="flex items-start gap-4 mb-8 animate-slide-in-right">
              <div className="flex flex-col gap-2">
                <span className="text-white/40 text-3xl animate-spin-slow">◇</span>
                <div className="w-px h-20 bg-gradient-to-b from-white/40 to-transparent" />
              </div>
              <div>
                <h2 className="text-6xl font-bold text-white mb-4">MY STORY</h2>
                <div className="w-32 h-1 bg-gradient-to-r from-white to-transparent" />
              </div>
            </div>
             <div className="flex justify-center pt-6">
    <img
      src="https://i.postimg.cc/NMc4SXY6/F892306A-BEBE-443D-86DB-769CF834F9B7.avif"
      alt="My Photo"
      className="rounded-xl w-48 h-auto"
    />
  </div>
            
            <p className="text-gray-400 text-xl leading-relaxed transform hover:translate-x-2 transition-transform duration-300">
              I'm a passionate creator who brings ideas to life through code and design. With a keen eye for detail and a love for innovation.
            </p>
            <p className="text-gray-400 text-xl leading-relaxed transform hover:translate-x-2 transition-transform duration-300">
              Every project is an opportunity to push boundaries and create something meaningful.
            </p>
            
            <div className="grid grid-cols-3 gap-6 pt-8">
              {[
                { num: '5+', label: 'Years' },
                { num: '50+', label: 'Projects' },
                { num: '30+', label: 'Clients' }
              ].map((stat, i) => (
                <div 
                  key={i}
                  className="group relative border border-white/20 rounded-2xl p-6 hover:border-white/60 transition-all duration-500 hover:scale-110 bg-gradient-to-br from-gray-900/50 to-transparent"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="text-4xl font-bold text-white mb-2 group-hover:scale-125 transition-transform duration-300">{stat.num}</div>
                  <div className="text-gray-500 text-sm uppercase tracking-wider">{stat.label}</div>
                  <div className="absolute inset-0 bg-white/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Projects Section with Card Rotation
function ProjectsSection() {
  const projects = [
    { title: 'E-Commerce Platform', category: 'Web Development', status: 'Live', color: 'from-green-500/20' },
    { title: 'Mobile Banking App', category: 'Mobile Design', status: 'In Progress', color: 'from-yellow-500/20' },
    { title: 'AI Dashboard', category: 'UI/UX Design', status: 'Completed', color: 'from-blue-500/20' },
    { title: 'Portfolio Website', category: 'Full Stack', status: 'Live', color: 'from-purple-500/20' }
  ];

  return (
    <section className="relative bg-gradient-to-b from-black to-gray-900 py-32 px-6 overflow-hidden">
      {/* Animated background circles */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-white/5 rounded-full blur-[100px] animate-pulse-slow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gray-500/5 rounded-full blur-[120px] animate-pulse-slower" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex items-start gap-4 mb-20">
          <div className="flex flex-col items-center gap-2">
            <span className="text-white/40 text-4xl animate-bounce-slow">◈</span>
            <div className="w-px h-32 bg-gradient-to-b from-white/40 to-transparent" />
          </div>
          <div>
            <h2 className="text-6xl font-bold text-white mb-4">WHERE I'M WORKING</h2>
            <div className="w-48 h-1 bg-gradient-to-r from-white to-transparent" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-900/80 to-black border border-white/10 rounded-3xl p-8 hover:border-white/40 transition-all duration-500 transform hover:-translate-y-4 hover:rotate-1"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Glowing effect on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl`} />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-white/40 text-5xl group-hover:text-white/80 group-hover:rotate-180 transition-all duration-500">◉</span>
                  <span className={`text-xs px-4 py-2 rounded-full font-semibold ${
                    project.status === 'Live' ? 'bg-green-500/30 text-green-300 border border-green-500/50' :
                    project.status === 'In Progress' ? 'bg-yellow-500/30 text-yellow-300 border border-yellow-500/50' :
                    'bg-blue-500/30 text-blue-300 border border-blue-500/50'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-3 group-hover:translate-x-2 transition-transform duration-300">{project.title}</h3>
                <p className="text-gray-400 mb-6">{project.category}</p>
                <div className="flex items-center gap-2 text-white/60 group-hover:text-white group-hover:gap-4 transition-all duration-300">
                  <span>Explore Project</span>
                  <span className="text-2xl">→</span>
                </div>
              </div>

              {/* Corner decorations */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-white/20 group-hover:border-white/60 transition-colors duration-300" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-white/20 group-hover:border-white/60 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Creative Footer
function CreativeFooter() {
  return (
    <footer className="relative bg-black border-t border-white/10 py-20 px-6 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 border-2 border-white/40 rounded-full flex items-center justify-center animate-spin-slow">
                <span className="text-white font-bold text-2xl">◉</span>
              </div>
              <div>
                <span className="text-white font-bold text-2xl tracking-widest block">PORTFOLIO</span>
                <div className="w-24 h-px bg-gradient-to-r from-white/60 to-transparent mt-2" />
              </div>
            </div>
            <p className="text-gray-500 text-lg max-w-md">
              Crafting digital experiences with passion and precision. Let's create something extraordinary together.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 flex items-center gap-3 text-lg">
              <span className="text-white/40 text-xl">◇</span> CONNECT
            </h3>
            <div className="space-y-4 text-gray-500">
              {['Email', 'LinkedIn', 'GitHub', 'Twitter'].map((item, i) => (
                <div 
                  key={i}
                  className="hover:text-white hover:translate-x-2 transition-all duration-300 cursor-pointer flex items-center gap-2"
                >
                  <span className="text-xs">→</span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 flex items-center gap-3 text-lg">
              <span className="text-white/40 text-xl">◈</span> NAVIGATE
            </h3>
            <div className="space-y-4 text-gray-500">
              {['Intro', 'Story', 'Craft', 'Connect'].map((item, i) => (
                <div 
                  key={i}
                  className="hover:text-white hover:translate-x-2 transition-all duration-300 cursor-pointer flex items-center gap-2"
                >
                  <span className="text-xs">→</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm font-mono">© 2025 • ALL RIGHTS RESERVED</p>
          <div className="flex gap-8 text-gray-600 text-sm">
            {['Privacy', 'Terms', 'Cookies'].map((item, i) => (
              <span 
                key={i}
                className="hover:text-white transition-colors cursor-pointer relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
function App() {
  return (
    <div className="bg-black">
      <CreativeHeader />
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <CreativeFooter />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(5deg); }
        }
        
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-40px) rotate(-5deg); }
        }

        @keyframes float-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }

        @keyframes pulse-slower {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.5; }
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-reverse {
          animation: float-reverse 8s ease-in-out infinite;
        }

        .animate-float-subtle {
          animation: float-subtle 4s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        .animate-pulse-slower {
          animation: pulse-slower 6s ease-in-out infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .rotate-animation {
          animation: spin-slow 30s linear infinite;
        }
        
        .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 50px 50px;
        }
      `}</style>
    </div>
  );
}

export default App;
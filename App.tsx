
import React, { useState, useEffect, useRef } from 'react';
import { PROJECTS, EXPERIENCES, SKILLS, FAQ_DATA } from './constants';
import ImageCarousel from './components/ImageCarousel';
import VideoPlayer from './components/VideoPlayer';
//import PIDSimulator from './components/PIDSimulator';
import { Project, Experience } from './types';

// --- Views ---

const ProjectDetailView: React.FC<{ project: Project; onBack: () => void }> = ({ project, onBack }) => {
  const [showAllChallenges, setShowAllChallenges] = useState(false);
  const CHALLENGE_PREVIEW_LIMIT = 3;

  return (
    <div className="min-h-screen bg-slate-950 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-all duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          </button>
          <span className="font-bold text-slate-200">Project Details</span>
        </div>
      </nav>
      <div className="max-w-5xl mx-auto px-4 mt-12">
        {/* Hero Image Section */}
        <div className="relative h-[300px] md:h-[500px] rounded-3xl overflow-hidden border border-slate-800 mb-16 group shadow-2xl">
          <ImageCarousel images={project.images} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent pointer-events-none"></div>
          <div className="absolute bottom-8 left-8">
            <span className="px-4 py-1.5 bg-blue-600 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">{project.category}</span>
            <h1 className="text-4xl md:text-6xl font-black mt-4 leading-tight">{project.title}</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-10">
            {/* Overview */}
            <section className="animate-in fade-in slide-in-from-left duration-500 delay-100">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded"></div>
                <h2 className="text-2xl font-black text-white">Overview</h2>
              </div>
              <p className="text-lg text-slate-300 leading-relaxed font-light">{project.description}</p>
            </section>

            {/* Videos */}
            <VideoPlayer localVideos={project.localVideos || []} youtubeVideos={project.youtubeVideos} videoTitle={project.videoTitle} />

            {/* Challenges */}
            <section className="animate-in fade-in slide-in-from-left duration-500 delay-200">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-1 w-12 bg-gradient-to-r from-amber-500 to-orange-600 rounded"></div>
                <h2 className="text-2xl font-black text-white">Technical Challenges</h2>
              </div>
              <div className="bg-slate-900/40 p-8 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all duration-300">
                <ul className="list-disc pl-6 space-y-2">
                  {(showAllChallenges ? project.challenges : project.challenges.slice(0, CHALLENGE_PREVIEW_LIMIT)).map((c, i) => (
                    <li key={i} className="text-slate-300 leading-relaxed">{c}</li>
                  ))}
                </ul>
                {project.challenges.length > CHALLENGE_PREVIEW_LIMIT && (
                  <div className="mt-4">
                    <button
                      onClick={() => setShowAllChallenges(s => !s)}
                      className="text-sm font-bold text-blue-400 hover:underline"
                    >
                      {showAllChallenges ? 'Show less' : `Show all (${project.challenges.length})`}
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* Outcome */}
            <section className="animate-in fade-in slide-in-from-left duration-500 delay-300">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-1 w-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded"></div>
                <h2 className="text-2xl font-black text-white">Final Outcome</h2>
              </div>
              <div className="bg-emerald-500/5 p-8 rounded-2xl border border-emerald-500/30 hover:border-emerald-500/50 transition-all duration-300">
                <p className="text-slate-200 leading-relaxed">{project.outcome}</p>
              </div>
            </section>

            {/* Key Results */}
            {project.results && project.results.length > 0 && (
              <section className="animate-in fade-in slide-in-from-left duration-500 delay-350">
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-emerald-500 rounded"></div>
                  <h2 className="text-2xl font-black text-white">Key Results</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.results.map((item, i) => (
                    <div
                      key={i}
                      className="flex gap-4 items-start p-5 bg-slate-900/40 rounded-xl border border-slate-800 hover:border-blue-500/40 transition-all duration-300"
                    >
                      <div className="flex-shrink-0 w-7 h-7 rounded-full bg-blue-500/15 flex items-center justify-center mt-0.5">
                        <span className="text-blue-400 font-bold text-sm">•</span>
                      </div>
                      <p className="text-slate-300 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Timeline */}
            {project.timeline && project.timeline.length > 0 && (
              <section className="animate-in fade-in slide-in-from-left duration-500 delay-400">
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded"></div>
                  <h2 className="text-2xl font-black text-white">Project Timeline</h2>
                </div>
                <div className="space-y-8 pl-6 border-l-2 border-slate-700">
                  {project.timeline.map((t, i) => (
                    <div key={i} className="relative group">
                      <div className="absolute -left-8 top-1.5 w-4 h-4 bg-blue-600 rounded-full border-4 border-slate-950 group-hover:bg-emerald-500 transition-colors duration-300 shadow-lg shadow-blue-600/50"></div>
                      <div className="bg-slate-900/40 p-6 rounded-xl border border-slate-800 group-hover:border-blue-500/40 transition-all duration-300">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <h3 className="font-bold text-white text-lg">{t.title}</h3>
                          <span className="text-xs font-mono text-blue-400 bg-slate-950 px-3 py-1 rounded whitespace-nowrap">{t.date}</span>
                        </div>
                        {t.description && <p className="text-slate-400 leading-relaxed">{t.description}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Lessons Learned */}
            {project.lessons && project.lessons.length > 0 && (
              <section className="animate-in fade-in slide-in-from-left duration-500 delay-500">
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-1 w-12 bg-gradient-to-r from-amber-500 to-orange-600 rounded"></div>
                  <h2 className="text-2xl font-black text-white">Lessons Learned</h2>
                </div>
                <div className="space-y-3">
                  {project.lessons.map((l, i) => (
                    <div key={i} className="flex gap-4 items-start p-4 bg-slate-900/30 rounded-xl border border-slate-800 hover:border-amber-500/30 transition-all duration-300 group">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center mt-0.5 group-hover:bg-amber-500/40 transition-colors">
                        <span className="text-amber-400 font-bold text-sm">✓</span>
                      </div>
                      <p className="text-slate-300 leading-relaxed pt-0.5">{l}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Artifacts */}
            {project.artifacts && project.artifacts.length > 0 && (
              <section className="animate-in fade-in slide-in-from-left duration-500 delay-600">
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-1 w-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded"></div>
                  <h2 className="text-2xl font-black text-white">Deliverables</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.artifacts.map((a, i) => (
                    <a 
                      key={i} 
                      href={a.url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="group relative px-6 py-4 bg-gradient-to-br from-slate-900 to-slate-950 hover:from-emerald-600/10 hover:to-slate-950 rounded-xl font-semibold border border-slate-700 hover:border-emerald-500/50 inline-flex items-center gap-3 transition-all duration-300 overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 to-emerald-500/0 group-hover:from-emerald-500/10 group-hover:to-emerald-500/0 transition-all duration-300"></div>
                      <div className="relative flex items-center gap-3 w-full">
                        <svg className="w-5 h-5 flex-shrink-0 group-hover:translate-y-0.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <span className="text-sm text-slate-200">{a.label}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 animate-in fade-in slide-in-from-right duration-500 delay-100">
            {/* Tech Stack */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-8 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all duration-300 sticky top-24">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-600 rounded-full"></span> Technology Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map(t => (
                  <span 
                    key={t} 
                    className="px-3 py-2 bg-slate-950/80 border border-slate-700 hover:border-blue-500/50 rounded-lg text-xs font-semibold text-blue-400 hover:text-blue-300 transition-all duration-300 cursor-default hover:shadow-lg hover:shadow-blue-500/10"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Back Button */}
            <button 
              onClick={onBack} 
              className="w-full py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold transition-all duration-300 shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 transform hover:-translate-y-0.5"
            >
              Back to Portfolio
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
};

const ExperienceView: React.FC<{ experience: Experience; onBack: () => void }> = ({ experience, onBack }) => {
  useEffect(() => window.scrollTo(0, 0), []);
  return (
    <div className="min-h-screen bg-slate-950 animate-in fade-in slide-in-from-right-4 duration-500 pb-20">
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-all duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          </button>
          <span className="font-bold text-slate-200">Career History</span>
        </div>
      </nav>
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="mb-16 animate-in fade-in slide-in-from-left duration-500">
          <span className="text-blue-500 font-black tracking-widest uppercase text-sm flex items-center gap-2 mb-4">
            <span className="w-3 h-3 bg-blue-600 rounded-full"></span>{experience.period}
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">{experience.role}</h1>
          <div className="flex items-center gap-3">
            <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-emerald-500 rounded"></div>
            <h2 className="text-2xl font-bold text-slate-300">{experience.company}</h2>
          </div>
        </div>

        <div className="space-y-8">
          {/* Responsibilities */}
          <section className="animate-in fade-in slide-in-from-left duration-500 delay-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded"></div>
              <h2 className="text-2xl font-black text-white">Core Responsibilities</h2>
            </div>
            <div className="space-y-4">
              {experience.description.map((item, i) => (
                <div 
                  key={i} 
                  className="flex gap-4 items-start p-6 bg-slate-900/40 rounded-xl border border-slate-800 hover:border-blue-500/40 transition-all duration-300 group"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600/20 flex items-center justify-center mt-0.5 group-hover:bg-blue-600/40 transition-colors duration-300">
                    <span className="text-blue-400 font-bold text-sm">→</span>
                  </div>
                  <p className="text-slate-200 text-lg leading-relaxed pt-1">{item}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Back Button */}
          <div className="pt-8">
            <button 
              onClick={onBack} 
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold transition-all duration-300 shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 transform hover:-translate-y-0.5"
            >
              Return to Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactSuccessView: React.FC<{ onReset: () => void }> = ({ onReset }) => (
  <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6 animate-in zoom-in duration-300">
    <div className="max-w-md w-full text-center space-y-8">
      <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto border-4 border-emerald-500/50">
        <svg className="w-12 h-12 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
      </div>
      <div>
        <h1 className="text-3xl font-black text-white mb-2">Message Received!</h1>
        <p className="text-slate-400">Thank you for reaching out, Abderrahmane will get back to you shortly.</p>
      </div>
      <button onClick={onReset} className="w-full py-4 bg-slate-800 hover:bg-slate-700 rounded-2xl font-bold border border-slate-700 transition-all">
        Back to Home
      </button>
    </div>
  </div>
);

// --- FAQ View ---
const FAQSection: React.FC = () => {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  return (
    <section className="py-32 bg-slate-900/50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-500 max-w-xl mx-auto">Quick answers to common questions about my expertise and availability.</p>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mt-6"></div>
        </div>
        <div className="space-y-4">
          {FAQ_DATA.map((item, idx) => (
            <div key={idx} className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all">
              <button
                onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                className="w-full px-8 py-6 flex items-center justify-between hover:bg-slate-900/50 transition-colors text-left"
              >
                <span className="text-xl font-bold text-white">{item.question}</span>
                <svg className={`w-5 h-5 text-blue-500 transition-transform duration-300 ${expandedFaq === idx ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>
              {expandedFaq === idx && (
                <div className="px-8 pb-6 text-slate-400 leading-relaxed border-t border-slate-800 animate-in fade-in slide-in-from-top-2 duration-300">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Testimonials & Stats ---
const StatsAndTestimonials: React.FC = () => {
  const stats = [
    { label: 'Projects Delivered', value: '5+', icon: '🎯' },
    { label: 'Years of Experience', value: '2+', icon: '⚡' },
    { label: 'Technologies Mastered', value: '15+', icon: '🛠️' },
    { label: 'Uptime Achieved', value: '99.9%', icon: '✅' }
  ];

  return (
    <section className="py-32 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4">
        {/* Stats */}
        <div className="mb-32">
          <h2 className="text-4xl font-black mb-16 text-center">Impact by Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center p-8 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-blue-500/30 transition-all">
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-3xl font-black text-blue-500 mb-2">{stat.value}</div>
                <div className="text-sm text-slate-500 font-bold uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 404/Not Found View ---
const NotFoundView: React.FC<{ onReset: () => void }> = ({ onReset }) => (
  <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
    <div className="max-w-md w-full text-center space-y-8">
      <div className="text-9xl font-black text-blue-600 opacity-10">404</div>
      <div>
        <h1 className="text-4xl font-black text-white mb-4">Page Not Found</h1>
        <p className="text-slate-400 text-lg mb-8">The page you're looking for doesn't exist or has been moved.</p>
      </div>
      <button 
        onClick={onReset} 
        className="w-full py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold transition-all shadow-lg shadow-blue-600/20"
      >
        Return to Portfolio
      </button>
    </div>
  </div>
);

// --- Main App ---

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<'home' | 'project' | 'experience' | 'success' | 'notfound'>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auto-scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeView]);

  const handleProjectClick = (id: string) => {
    setSelectedProjectId(id);
    setActiveView('project');
  };

  const handleBackFromProject = () => {
    setActiveView('home');
    setTimeout(() => {
      const projectsSection = document.getElementById('projects');
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 0);
  };

  const handleExperienceClick = (exp: Experience) => {
    setSelectedExperience(exp);
    setActiveView('experience');
  };

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactIdentity, setContactIdentity] = useState('');
  const [contactDetails, setContactDetails] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);

  const FORM_ENDPOINT = 'https://formspree.io/f/mjgozwgo'; // Formspree form endpoint provided by user

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactError(null);

    try {
      const payload = {
        name: contactName,
        email: contactEmail,
        identity: contactIdentity,
        message: contactDetails,
        _subject: 'Portfolio Contact Message'
      };

      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error('Network response was not ok');

      // Analytics events
      try {
        // Google Analytics
        if ((window as any).gtag) {
          (window as any).gtag('event', 'form_submission', {
            event_category: 'contact',
            event_label: contactIdentity || contactEmail || 'portfolio_contact'
          });
        }
        // Plausible
        if ((window as any).plausible) {
          (window as any).plausible('Contact', { props: { identity: contactIdentity } });
        }
      } catch (e) {
        // ignore analytics errors
      }

      // success view
      setContactName('');
      setContactEmail('');
      setContactIdentity('');
      setContactDetails('');
      setActiveView('success');
    } catch (err) {
      console.error(err);
      setContactError('There was an error sending your message. Please try again later.');
    }
  };

  // Render Logic
  if (activeView === 'project' && selectedProjectId) {
    const project = PROJECTS.find(p => p.id === selectedProjectId);
    if (project) return <ProjectDetailView project={project} onBack={handleBackFromProject} />;
  }

  if (activeView === 'experience' && selectedExperience) {
    return <ExperienceView experience={selectedExperience} onBack={() => setActiveView('home')} />;
  }

  if (activeView === 'success') {
    return <ContactSuccessView onReset={() => setActiveView('home')} />;
  }

  if (activeView === 'notfound') {
    return <NotFoundView onReset={() => setActiveView('home')} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-blue-500/30 scroll-smooth">
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center font-black text-white shadow-xl shadow-blue-600/20">AH</div>
              <span className="font-black text-lg tracking-tight hidden sm:block">Abderrahemane HACHEMANE</span>
            </div>

            <div className="hidden sm:flex space-x-6 text-sm font-bold text-slate-400 uppercase tracking-widest">
              <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
              <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
              <a href="#experience" className="hover:text-blue-400 transition-colors">Career</a>
              <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
            </div>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="sm:hidden p-2 rounded-md text-slate-300 hover:bg-slate-800/50"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="sm:hidden bg-slate-950/95 border-t border-slate-800">
            <div className="px-4 py-4 flex flex-col space-y-2">
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-3 px-2 rounded-md text-slate-100 hover:bg-slate-900/50">About</a>
              <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="py-3 px-2 rounded-md text-slate-100 hover:bg-slate-900/50">Projects</a>
              <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="py-3 px-2 rounded-md text-slate-100 hover:bg-slate-900/50">Career</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-3 px-2 rounded-md text-slate-100 hover:bg-slate-900/50">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header id="about" className="relative pt-24 pb-32 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"/></pattern></defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="animate-in fade-in slide-in-from-left duration-700">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black mb-6 leading-tight tracking-tighter text-white">
                Abderrahmane <br/>
                <span className="text-blue-600">Hachemane</span>
              </h1>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                Automation & Embedded Systems Engineer
              </h2>
              <p className="text-xl text-slate-400 max-w-lg mb-10 leading-relaxed font-light">
                Industrial control systems, PLCs, embedded firmware & field-ready solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#biography" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 transition-all rounded-2xl font-bold shadow-2xl shadow-blue-600/30 text-center">
                  Learn More
                </a>
                <a href="#contact" className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 transition-all rounded-2xl font-bold text-center">
                  Contact Me
                </a>
              </div>
              <p className="mt-8 text-sm text-pink-400 opacity-90">hello sanaa</p>
            </div>
            <div className="hidden lg:block animate-in fade-in zoom-in duration-1000 delay-300">
            
            </div>
          </div>
        </div>
      </header>

      {/* Biography */}
      <section id="biography" className="py-32 bg-slate-950">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Professional Biography</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="space-y-12 text-slate-300 text-lg font-light leading-relaxed">
            <p className="text-xl text-slate-200">
              I am an automation and embedded systems engineer with two years of hands-on experience delivering PLC, SCADA, and firmware projects for industrial sites. At <strong>Cevie Electric & Electronics Engineering</strong>, I focus on practical control logic, commissioning support, and tools that reduce downtime and simplify field maintenance. My education at the <strong>Institute of Electrical and Electronics Engineering (IGEE, ex INELEC)</strong> gave me a strong foundation in control systems, embedded firmware, and industrial communications. I enjoy engineering work that keeps the site operational while making systems easier for technicians to understand.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/40">
                <div className="text-xs font-bold uppercase tracking-widest text-blue-500 mb-2">Industrial Automation</div>
                <p>
                  Industrial automation focused on reliable control, clear monitoring, and systems that are easy to operate.
                </p>
              </div>
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/40">
                <div className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">Embedded Systems</div>
                <p>
                  Embedded software and user interfaces built for stability, clarity, and long-term maintainability.
                </p>
              </div>
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/40 sm:col-span-2">
                <div className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">Engineering Mindset</div>
                <p>
                  I design for real-world deployment: careful testing, solid diagnostics, and documentation that supports the teams on site.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-32 bg-gradient-to-b from-slate-900/50 to-slate-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black mb-4">Portfolio Projects</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Field-deployed automation systems and embedded engineering solutions I've contributed to building.</p>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mt-8"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((p, idx) => (
              <div
                key={p.id}
                role="button"
                tabIndex={0}
                onClick={() => handleProjectClick(p.id)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleProjectClick(p.id); } }}
                className="group relative bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden hover:border-blue-500/60 transition-all duration-300 cursor-pointer hover:shadow-2xl hover:shadow-blue-500/10 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ animationDelay: `${idx * 50}ms`, touchAction: 'manipulation' }}
              >
                {/* Image Container */}
                <div className="relative h-56 sm:h-48 overflow-hidden bg-slate-900">
                  <ImageCarousel images={p.images} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4 px-3 py-1 bg-blue-600 rounded-lg font-mono text-xs font-bold text-white shadow-lg">
                    {p.category}
                  </div>
                </div>

                {/* Content Container */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300 line-clamp-2">{p.title}</h3>
                  
                  <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
                    {p.description}
                  </p>
                  
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {p.technologies.slice(0, 3).map(t => (
                      <span key={t} className="px-2 py-1 bg-slate-900/80 border border-slate-700 rounded text-xs font-semibold text-blue-300 hover:border-blue-500 transition-colors">
                        {t}
                      </span>
                    ))}
                    {p.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-slate-900/80 border border-slate-700 rounded text-xs font-semibold text-slate-500">
                        +{p.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  {/* CTA */}
                  <div className="pt-4 flex items-center gap-2 text-blue-400 font-bold text-sm group-hover:gap-3 transition-all duration-300">
                    <span>Explore</span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>

                {/* Hover Accent Line */}
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-600 to-emerald-500 w-0 group-hover:w-full transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career */}
      <section id="experience" className="py-32 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div>
              <h2 className="text-4xl font-black mb-16">Professional Experience</h2>
              <div className="space-y-12">
                {EXPERIENCES.map((exp, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => handleExperienceClick(exp)}
                    className="group relative pl-8 border-l border-slate-800 cursor-pointer hover:border-blue-500 transition-colors"
                  >
                    <div className="absolute -left-1.5 top-2 w-3 h-3 bg-slate-800 border-2 border-slate-950 group-hover:bg-blue-600 rounded-full transition-colors"></div>
                    <span className="text-blue-500 font-mono text-sm font-bold">{exp.period}</span>
                    <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-blue-400 transition-colors">{exp.role}</h3>
                    <p className="text-slate-500 font-medium mb-4">{exp.company}</p>
                    <div className="text-blue-400 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">View Details →</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-black mb-16">Technical Skills</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
                {SKILLS.map((s, idx) => (
                  <div key={idx} className="space-y-3">
                    <div className="flex justify-between font-bold text-xs uppercase tracking-widest text-slate-400">
                      <span>{s.name}</span>
                      <span className="text-blue-500">{s.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                      <div className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.3)] transition-all duration-1000" style={{ width: `${s.level}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-16 p-8 bg-slate-900 border border-slate-800 rounded-3xl text-center">
                <p className="text-slate-400 italic">"Engineering is the art of organizing and directing men and controlling the forces and materials of nature for the benefit of the human race."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats & Testimonials */}
      <StatsAndTestimonials />

      {/* FAQ */}
      <FAQSection />

      {/* Contact */}
      <footer id="contact" className="py-32 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px] -mr-64 -mt-64"></div>
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
            <div>
              <h2 className="text-4xl font-black mb-8 text-white">Let's build something <br/><span className="text-blue-600">precise.</span></h2>
              <p className="text-slate-400 text-lg mb-12 font-light max-w-md">Currently seeking opportunities in embedded systems and industrial automation across Algeria and EMEA regions.</p>
              <div className="space-y-6 mb-12">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-slate-400 group-hover:border-blue-500 transition-all"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg></div>
                  <div><div className="text-xs font-bold text-slate-600 uppercase mb-1">Email Me</div><div className="text-slate-200">hachemaneabderrahemane@gmail.com</div></div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-slate-400 group-hover:border-blue-500 transition-all"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg></div>
                  <div><div className="text-xs font-bold text-slate-600 uppercase mb-1">Location</div><div className="text-slate-200">Setif, Algeria</div></div>
                </div>
              </div>
              <div className="flex gap-4">
                <a href="https://www.linkedin.com/in/abderrahemane-hachemane-5a1692199/" target="_blank" rel="noreferrer" className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500 transition-all" title="LinkedIn">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.686-2.236-1.595 0-2.547 1.075-2.966 2.122-.153.374-.191.896-.191 1.419v4.264h-3.554s.045-6.925 0-7.641h3.554v1.082c.327-1.116 2.684-2.713 6.238-2.713 4.533 0 7.94 2.967 7.94 9.364v5.908zM5.337 8.855c-1.144 0-1.915-.762-1.915-1.715 0-.958.77-1.715 1.959-1.715 1.188 0 1.914.757 1.939 1.715 0 .953-.751 1.715-1.983 1.715zm1.946 11.597H3.392V9.811h3.891v10.641zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" /></svg>
                </a>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500 transition-all" title="GitHub">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                </a>
                <a href="mailto:hachemaneabderrahemane@gmail.com" className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500 transition-all" title="Email">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </a>
              </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-[40px] p-10 lg:p-14 shadow-2xl">
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Your Name</label>
                  <input required value={contactName} onChange={(e) => setContactName(e.target.value)} type="text" className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-sm focus:border-blue-500 outline-none transition-all" placeholder="E.g. John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Your Email</label>
                  <input required value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} type="email" className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-sm focus:border-blue-500 outline-none transition-all" placeholder="your.email@example.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Your Identity / Role</label>
                  <input required value={contactIdentity} onChange={(e) => setContactIdentity(e.target.value)} type="text" className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-sm focus:border-blue-500 outline-none transition-all" placeholder="E.g. Lead Engineer at Schneider" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Project Details</label>
                  <textarea required value={contactDetails} onChange={(e) => setContactDetails(e.target.value)} rows={4} className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-sm focus:border-blue-500 outline-none transition-all" placeholder="How can I assist your team?"></textarea>
                </div>
                {contactError && <div className="text-sm text-rose-500 font-bold">{contactError}</div>}
                <button type="submit" className="w-full py-5 bg-blue-600 hover:bg-blue-500 rounded-2xl font-black text-white shadow-xl shadow-blue-600/20 transition-all transform active:scale-95">
                  Initiate Transmission
                </button>
              </form>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-600">
            <p>&copy; 2024 Abderrahmane Hachemane. Engineered with precision.</p>
            <div className="flex gap-8 font-bold uppercase tracking-widest">
              <a href="#about" className="hover:text-blue-500 transition-colors">About</a>
              <a href="#biography" className="hover:text-blue-500 transition-colors">Biography</a>
              <a href="#projects" className="hover:text-blue-500 transition-colors">Work</a>
              <a href="#contact" className="hover:text-blue-500 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

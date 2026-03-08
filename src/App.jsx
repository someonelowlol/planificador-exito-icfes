import { Trophy, BookOpen, Star, Layout } from 'lucide-react';
import VideoGallery from './components/VideoGallery';
import SuccessPatterns from './components/SuccessPatterns';
import StudyCalendar from './components/StudyCalendar';

function App() {
  return (
    <div className="min-h-screen bg-success-50 flex flex-col items-center py-12 px-4 selection:bg-success-500/30 selection:text-white">
      {/* Header Premium Section */}
      <header className="w-full max-w-6xl mb-16 flex flex-col items-center text-center">
        <div className="mb-6 flex justify-center space-x-2">
            {[1,2,3].map(i => <Star key={i} className="w-4 h-4 text-success-400 fill-current" />)}
        </div>
        <div className="flex items-center space-x-4 mb-4">
            <div className="w-14 h-14 bg-success-900 rounded-2xl flex items-center justify-center transform -rotate-6 shadow-xl border border-success-700">
                <Trophy className="w-8 h-8 text-success-400" />
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-success-950 tracking-tightest leading-none">
              PLANIFICADOR <br className="md:hidden" /> <span className="text-success-500">DE ÉXITO</span>
            </h1>
        </div>
        <p className="mt-6 text-success-800 text-lg md:text-xl max-w-2xl font-bold leading-relaxed opacity-80 uppercase tracking-tighter">
          Domina las pruebas Saber 11 con metodologías SaaS diseñadas para el máximo rendimiento escolar.
        </p>
      </header>

      {/* Main Study Hub */}
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left: Study Calendar (The core action) */}
        <div className="lg:col-span-1 h-full min-h-[600px]">
           <StudyCalendar />
        </div>

        {/* Right: Content Hub */}
        <div className="lg:col-span-2 space-y-8">
          
          <section>
            <div className="flex items-center mb-6 px-4">
              <Layout className="w-5 h-5 text-success-500 mr-3" />
              <h2 className="text-2xl font-black text-success-900 italic tracking-tighter uppercase">Recursos de Élite</h2>
              <div className="ml-4 flex-1 h-[2px] bg-success-100 rounded-full" />
            </div>
            <VideoGallery />
          </section>

          <section>
            <div className="flex items-center mb-6 px-4">
              <BookOpen className="w-5 h-5 text-success-500 mr-3" />
              <h2 className="text-2xl font-black text-success-900 italic tracking-tighter uppercase">Patrones Mentales</h2>
              <div className="ml-4 flex-1 h-[2px] bg-success-100 rounded-full" />
            </div>
            <SuccessPatterns />
          </section>

        </div>
      </main>

      <footer className="mt-24 w-full max-w-6xl border-t border-success-200 pt-12 text-center pb-8 flex flex-col items-center">
        <div className="flex space-x-8 mb-8">
            {['Matemáticas', 'Lectura', 'Ciencias', 'Sociales', 'Inglés'].map(subject => (
                <span key={subject} className="text-xs font-black uppercase tracking-widest text-success-300 hover:text-success-600 cursor-default transition-colors">
                    {subject}
                </span>
            ))}
        </div>
        <p className="text-success-400 text-[10px] font-black uppercase tracking-[0.2em]">
          Productivity Suite • Project Series Final • 2024
        </p>
      </footer>
    </div>
  );
}

export default App;

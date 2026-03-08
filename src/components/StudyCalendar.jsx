import { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

const initialPlan = [
  { day: 1, topic: 'Diagnóstico Inicial', task: 'Realizar un simulacro corto de 50 preguntas.' },
  { day: 2, topic: 'Matemáticas I', task: 'Revisar álgebra básica y geometría.' },
  { day: 3, topic: 'Lectura Crítica', task: 'Leer 3 artículos de opinión y resumirlos.' },
  { day: 4, topic: 'Ciencias Naturales', task: 'Conceptos de Física y Biología celular.' },
  { day: 5, topic: 'Sociales I', task: 'Constitución Política y Geografía.' },
  { day: 6, topic: 'Inglés', task: 'Vocabulario frecuente y comprensión lectora.' },
  { day: 7, topic: 'Matemáticas II', task: 'Estadística, probabilidad y razonamiento.' },
  { day: 8, topic: 'Simulacro General', task: 'Sesión intensiva con tiempo controlado.' },
  { day: 9, topic: 'Revisión de Errores', task: 'Reforzar los temas fallidos en el simulacro.' },
  { day: 10, topic: 'Enfoque Mental', task: 'Técnicas de relajación y repaso ligero.' },
];

export default function StudyCalendar() {
  const [completed, setCompleted] = useState(new Set());

  const toggleDay = (day) => {
    const next = new Set(completed);
    if (next.has(day)) next.delete(day);
    else next.add(day);
    setCompleted(next);
  };

  const progress = Math.round((completed.size / initialPlan.length) * 100);

  return (
    <div className="bg-white p-8 rounded-[40px] shadow-lg border border-success-100 flex flex-col h-full">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-2xl font-black text-success-900 tracking-tight">Plan 10 Días</h2>
          <p className="text-success-500 font-bold uppercase text-xs tracking-widest mt-1">Hoja de ruta intensiva</p>
        </div>
        <div className="text-right">
          <span className="text-4xl font-black text-success-500">{progress}%</span>
          <p className="text-[10px] font-bold text-success-300 uppercase letter tracking-tighter">Completado</p>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto pr-2 scrollbar-hide">
        {initialPlan.map((step) => (
          <button
            key={step.day}
            onClick={() => toggleDay(step.day)}
            className={`w-full flex items-center p-4 rounded-3xl border transition-all text-left group shrink-0 ${
              completed.has(step.day) 
              ? 'bg-success-50 border-success-200 opacity-70' 
              : 'bg-white border-success-100 hover:border-success-400 shadow-sm'
            }`}
          >
            <div className={`mr-4 transition-transform group-active:scale-90`}>
              {completed.has(step.day) 
                ? <CheckCircle2 className="w-7 h-7 text-success-500" />
                : <Circle className="w-7 h-7 text-success-200 group-hover:text-success-400" />
              }
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-0.5">
                <span className="text-[10px] font-black uppercase tracking-widest text-success-400">Día {step.day}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${completed.has(step.day) ? 'bg-success-200 text-success-700' : 'bg-success-100 text-success-600'}`}>
                  {step.topic}
                </span>
              </div>
              <p className={`text-sm font-semibold truncate max-w-[200px] ${completed.has(step.day) ? 'text-success-400 line-through' : 'text-success-900 group-hover:text-success-600'}`}>
                {step.task}
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-success-50">
          <div className="w-full bg-success-50 h-3 rounded-full overflow-hidden border border-success-100 shadow-inner">
             <div 
               className="bg-success-500 h-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(34,197,94,0.3)]" 
               style={{ width: `${progress}%` }}
             />
          </div>
      </div>
    </div>
  );
}

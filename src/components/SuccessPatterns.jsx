import { Zap, Clock, Target, Rocket } from 'lucide-react';

const patterns = [
  {
    title: 'Método Pomodoro',
    desc: 'Estudia 25 min, descansa 5 min. Mantén el enfoque total.',
    icon: Clock,
    color: 'bg-orange-100 text-orange-600'
  },
  {
    title: 'Simulacros Semanales',
    desc: 'Practica con tiempo real para dominar los nervios y el reloj.',
    icon: Target,
    color: 'bg-blue-100 text-blue-600'
  },
  {
    title: 'Mapas Conceptuales',
    desc: 'Sintetiza la información para una retención visual de largo plazo.',
    icon: Zap,
    color: 'bg-yellow-100 text-yellow-600'
  }
];

export default function SuccessPatterns() {
  return (
    <div className="space-y-4">
      {patterns.map((item, idx) => (
        <div 
          key={idx} 
          className="flex items-start space-x-4 p-5 bg-white rounded-3xl border border-success-100 shadow-sm hover:border-success-400 transition-colors group"
        >
          <div className={`p-3 rounded-2xl ${item.color} group-hover:scale-110 transition-transform`}>
            <item.icon className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-success-900 mb-1">{item.title}</h4>
            <p className="text-sm text-success-700 leading-relaxed">{item.desc}</p>
          </div>
        </div>
      ))}
      <div className="p-6 bg-success-900 rounded-3xl text-white relative overflow-hidden group border border-success-800">
        <Rocket className="absolute -bottom-4 -right-4 w-24 h-24 text-white/10 group-hover:scale-125 transition-transform duration-500" />
        <h4 className="font-bold mb-2 relative z-10">Misión: Saber 11</h4>
        <p className="text-sm text-success-200 relative z-10 font-medium">
          Dormir 8 horas y una buena hidratación son tan importantes como el estudio.
        </p>
      </div>
    </div>
  );
}

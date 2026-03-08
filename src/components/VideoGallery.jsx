import { useState } from 'react';
import { Play, ExternalLink } from 'lucide-react';

const videos = [
  {
    title: 'Simulacro ICFES 2024: Matemáticas',
    channel: 'Filadd Colombia',
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=400',
    link: 'https://www.youtube.com/@FiladdColombia'
  },
  {
    title: 'Lectura Crítica: Tips de Oro',
    channel: 'Grupo Formarte',
    thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=400',
    link: 'https://www.youtube.com/@GrupoFormarte'
  },
  {
    title: 'Estrategias de Tiempo ICFES',
    channel: 'Profe Maye',
    thumbnail: 'https://images.unsplash.com/photo-1506784919141-93c6f1400260?auto=format&fit=crop&q=80&w=400',
    link: 'https://www.youtube.com/@ProfeMaye'
  },
  {
    title: 'Ciencias Naturales: Lo más preguntado',
    channel: 'Educate para el Saber',
    thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=400',
    link: 'https://www.youtube.com/@EducateparaelSaber'
  }
];

export default function VideoGallery() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {videos.map((video, idx) => (
        <a 
          key={idx} 
          href={video.link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="group relative bg-white rounded-3xl border border-success-100 overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-1"
        >
          <div className="aspect-video relative overflow-hidden">
            <img 
              src={video.thumbnail} 
              alt={video.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-success-900/10 group-hover:bg-success-900/0 transition-colors" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-success-500 p-3 rounded-full text-white shadow-lg">
                <Play className="fill-current w-6 h-6" />
              </div>
            </div>
          </div>
          <div className="p-5 flex justify-between items-start">
            <div>
              <h3 className="font-bold text-success-900 group-hover:text-success-600 transition-colors leading-tight mb-1">
                {video.title}
              </h3>
              <p className="text-sm text-success-500 font-medium">{video.channel}</p>
            </div>
            <ExternalLink className="w-4 h-4 text-success-300" />
          </div>
        </a>
      ))}
    </div>
  );
}

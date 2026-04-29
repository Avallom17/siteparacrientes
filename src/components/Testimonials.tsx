"use client";

import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Mariana Silva",
    pet: "Bolinha (Shih Tzu)",
    text: "O melhor banho e tosa da região! O Bolinha sempre volta cheiroso e muito feliz. A equipe é extremamente atenciosa.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
  },
  {
    name: "Ricardo Oliveira",
    pet: "Thor (Golden Retriever)",
    text: "A clínica veterinária salvou meu amigão. Profissionais competentes e um atendimento que nos deixa tranquilos.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  },
  {
    name: "Ana Paula",
    pet: "Luna (Gata SRD)",
    text: "Adoro a variedade de brinquedos e rações. Sempre encontro novidades e o preço é muito justo. Recomendo!",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-emerald-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
        <Quote size={400} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-emerald-400 font-bold tracking-wider uppercase text-sm mb-4">Depoimentos</h2>
          <h3 className="text-4xl font-bold mb-6">O que os pais de pet dizem sobre nós</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div key={index} className="bg-emerald-800/50 backdrop-blur-sm p-8 rounded-[2rem] border border-emerald-700/50 hover:bg-emerald-800 transition-colors">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-emerald-50/90 italic mb-8 leading-relaxed">
                "{item.text}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500"
                />
                <div>
                  <h4 className="font-bold text-white">{item.name}</h4>
                  <p className="text-emerald-400 text-sm">{item.pet}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
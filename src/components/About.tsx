"use client";

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
  return (
    <section id="sobre" className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 w-full h-full border-4 border-emerald-200 rounded-[2rem] sm:rounded-[2.5rem] -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=1200" 
              alt="Nossa equipe cuidando de um pet" 
              className="rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl w-full object-cover h-[350px] sm:h-[500px] xl:h-[600px]"
            />
            <div className="absolute -bottom-6 -left-6 sm:-bottom-10 sm:-left-10 bg-white p-4 sm:p-8 rounded-2xl sm:rounded-3xl shadow-xl hidden sm:block">
              <div className="flex items-center gap-4">
                <div className="text-3xl sm:text-4xl font-black text-emerald-600">15+</div>
                <div className="text-xs sm:text-sm font-bold text-emerald-900 leading-tight">Anos de<br/>Experiência</div>
              </div>
            </div>
          </div>

          <div className="space-y-6 sm:space-y-8 order-1 lg:order-2 text-center lg:text-left">
            <div>
              <h2 className="text-emerald-600 font-bold tracking-wider uppercase text-sm mb-3 sm:mb-4">Sobre Nós</h2>
              <h3 className="text-3xl sm:text-4xl xl:text-5xl font-bold text-emerald-950 mb-4 sm:mb-6 leading-tight">Paixão por animais e compromisso com a excelência</h3>
              <p className="text-emerald-800/70 text-base sm:text-lg leading-relaxed">
                O Nome da sua empresa Aqui nasceu do sonho de criar um espaço onde cada pet fosse tratado como parte da família. Nossa missão é oferecer não apenas serviços, mas uma experiência de carinho e cuidado.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 text-left">
              {[
                "Profissionais Certificados",
                "Produtos Sustentáveis",
                "Atendimento Humanizado",
                "Ambiente Monitorado",
                "Equipamentos Modernos",
                "Amor em cada detalhe"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                  <span className="font-medium text-emerald-900 text-sm sm:text-base">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button className="bg-emerald-50 text-emerald-700 font-bold px-8 py-4 rounded-2xl hover:bg-emerald-100 transition-colors w-full sm:w-auto">
                Conheça nossa história
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
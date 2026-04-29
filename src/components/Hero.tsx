"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Heart, Star } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-emerald-50 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-24 lg:pb-32 xl:pt-40 xl:pb-48">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mx-auto lg:mx-0">
              <Star size={16} className="fill-emerald-700" />
              <span>O Pet Shop favorito da região</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-emerald-950 leading-[1.1] tracking-tight">
              O melhor cuidado para o seu <span className="text-emerald-600">melhor amigo.</span>
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-emerald-800/80 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Oferecemos serviços completos de banho, tosa, veterinária e uma loja repleta de mimos para quem você mais ama.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white text-lg h-14 px-8 rounded-2xl shadow-lg shadow-emerald-200 w-full sm:w-auto">
                Ver Serviços <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button size="lg" variant="outline" className="border-emerald-200 text-emerald-700 hover:bg-emerald-100 text-lg h-14 px-8 rounded-2xl w-full sm:w-auto">
                Conhecer Loja
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-8 pt-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-emerald-600 shrink-0" size={24} />
                <span className="text-sm font-medium text-emerald-900">100% Seguro</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="text-emerald-600 shrink-0" size={24} />
                <span className="text-sm font-medium text-emerald-900">Feito com Amor</span>
              </div>
            </div>
          </div>
          
          <div className="relative mt-12 lg:mt-0 max-w-2xl mx-auto lg:max-w-none w-full">
            <div className="absolute -top-12 -right-12 w-48 h-48 sm:w-64 sm:h-64 bg-emerald-200 rounded-full blur-3xl opacity-50 animate-pulse"></div>
            <div className="absolute -bottom-12 -left-12 w-48 h-48 sm:w-64 sm:h-64 bg-emerald-300 rounded-full blur-3xl opacity-30"></div>
            <div className="relative z-10 aspect-[4/3] lg:aspect-auto">
              <img 
                src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=1200" 
                alt="Cachorro feliz" 
                className="w-full h-full object-cover rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl border-4 sm:border-8 border-white lg:rotate-2 hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
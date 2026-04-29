"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import FeaturedProducts from '@/components/FeaturedProducts';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-white selection:bg-emerald-100 selection:text-emerald-900 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <FeaturedProducts />
        <Testimonials />
        
        {/* Seção de CTA Final */}
        <section className="py-12 sm:py-20 lg:py-32 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="bg-emerald-600 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-emerald-200">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-10 left-10 rotate-12 hidden sm:block"><span className="text-6xl lg:text-8xl">🐾</span></div>
                <div className="absolute bottom-10 right-10 -rotate-12 hidden sm:block"><span className="text-6xl lg:text-8xl">🦴</span></div>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-6 relative z-10 leading-tight">
                Pronto para dar o melhor ao seu pet?
              </h2>
              <p className="text-emerald-50 text-lg sm:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto relative z-10">
                Agende agora um horário ou visite nossa loja física para conhecer todas as novidades.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
                <button className="bg-white text-emerald-600 font-bold px-8 sm:px-10 py-4 rounded-2xl hover:bg-emerald-50 transition-all text-lg shadow-xl active:scale-95">
                  Agendar Banho
                </button>
                <button className="bg-emerald-700 text-white font-bold px-8 sm:px-10 py-4 rounded-2xl hover:bg-emerald-800 transition-all text-lg border border-emerald-500/30 active:scale-95">
                  Falar no WhatsApp
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
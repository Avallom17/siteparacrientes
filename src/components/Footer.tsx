"use client";

import React from 'react';
import { PawPrint, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contato" className="bg-emerald-950 text-emerald-50 pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-600 p-2 rounded-lg">
                <PawPrint className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold">Nome da sua empresa Aqui</span>
            </div>
            <p className="text-emerald-200/70 leading-relaxed">
              Dedicados a proporcionar a melhor experiência para você e seu pet. Qualidade, amor e respeito em cada atendimento.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-emerald-900 flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-emerald-900 flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-emerald-900 flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Links Rápidos</h4>
            <ul className="space-y-4 text-emerald-200/70">
              <li><a href="#" className="hover:text-white transition-colors">Início</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Serviços</a></li>
              <li><a href="#produtos" className="hover:text-white transition-colors">Loja Online</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Serviços</h4>
            <ul className="space-y-4 text-emerald-200/70">
              <li>Banho e Tosa</li>
              <li>Clínica Veterinária</li>
              <li>Hotel e Creche</li>
              <li>Adestramento</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contato</h4>
            <ul className="space-y-4 text-emerald-200/70">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-emerald-500 shrink-0" />
                <span>Sua rua aqui - São Paulo -SP</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-emerald-500 shrink-0" />
                <span>(99) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-emerald-500 shrink-0" />
                <span>contato@empresa.com.br</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-emerald-900 pt-8 text-center text-emerald-200/40 text-sm">
          <p>© 2024 Nome da sua empresa Aqui. Todos os direitos reservados</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
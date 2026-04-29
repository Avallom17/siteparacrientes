"use client";

import React from 'react';
import { Scissors, Stethoscope, Home, Bone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    title: "Banho e Tosa",
    description: "Produtos hipoalergênicos e profissionais especializados para deixar seu pet cheiroso e lindo.",
    icon: Scissors,
    color: "bg-emerald-100 text-emerald-600"
  },
  {
    title: "Veterinária",
    description: "Consultas, vacinas e exames com todo o cuidado e atenção que a saúde do seu pet merece.",
    icon: Stethoscope,
    color: "bg-green-100 text-green-600"
  },
  {
    title: "Hotel Pet",
    description: "Um espaço seguro e divertido para o seu pet ficar enquanto você viaja com tranquilidade.",
    icon: Home,
    color: "bg-teal-100 text-teal-600"
  },
  {
    title: "Adestramento",
    description: "Técnicas positivas para melhorar o comportamento e a conexão entre você e seu pet.",
    icon: Bone,
    color: "bg-lime-100 text-lime-600"
  }
];

const Services = () => {
  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-emerald-600 font-bold tracking-wider uppercase text-sm mb-4">Nossos Serviços</h2>
          <h3 className="text-4xl font-bold text-emerald-950 mb-6">Tudo o que seu pet precisa em um só lugar</h3>
          <p className="text-emerald-800/70">Cuidamos de cada detalhe para garantir o bem-estar e a felicidade do seu companheiro.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-none shadow-xl shadow-emerald-50 hover:-translate-y-2 transition-transform duration-300 group">
              <CardHeader>
                <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <service.icon size={28} />
                </div>
                <CardTitle className="text-xl text-emerald-900">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-emerald-800/70 leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
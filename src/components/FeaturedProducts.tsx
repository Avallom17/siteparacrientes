"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Star } from 'lucide-react';

const products = [
  {
    name: "Ração Premium Natural",
    price: "R$ 189,90",
    image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&q=80&w=400",
    tag: "Mais Vendido"
  },
  {
    name: "Brinquedo Interativo",
    price: "R$ 45,00",
    image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=400",
    tag: "Novidade"
  },
  {
    name: "Cama Ortopédica",
    price: "R$ 220,00",
    image: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&q=80&w=400",
    tag: "Conforto"
  },
  {
    name: "Kit Higiene Eco",
    price: "R$ 78,90",
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=400",
    tag: "Sustentável"
  }
];

const FeaturedProducts = () => {
  return (
    <section id="produtos" className="py-24 bg-emerald-50/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-emerald-600 font-bold tracking-wider uppercase text-sm mb-4">Nossa Loja</h2>
            <h3 className="text-4xl font-bold text-emerald-950">Produtos selecionados com carinho</h3>
          </div>
          <Button variant="link" className="text-emerald-600 font-bold text-lg p-0 h-auto hover:no-underline group">
            Ver todos os produtos <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div key={index} className="bg-white rounded-[2rem] overflow-hidden shadow-lg shadow-emerald-100/50 group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <Badge className="absolute top-4 left-4 bg-emerald-600 hover:bg-emerald-600">
                  {product.tag}
                </Badge>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <h4 className="text-lg font-bold text-emerald-900 mb-2">{product.name}</h4>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-2xl font-black text-emerald-600">{product.price}</span>
                  <Button size="icon" className="bg-emerald-100 text-emerald-600 hover:bg-emerald-600 hover:text-white rounded-xl transition-colors">
                    <ShoppingCart size={20} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
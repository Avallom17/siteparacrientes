"use client";

import React, { useState } from 'react';
import { PawPrint, ShoppingCart, Menu, X } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Início', href: '#' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Loja', href: '#produtos' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-emerald-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl h-16 sm:h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 shrink-0">
          <div className="bg-emerald-600 p-1.5 sm:p-2 rounded-lg">
            <PawPrint className="text-white w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <span className="text-lg sm:text-xl font-bold text-emerald-900 truncate max-w-[150px] sm:max-w-none">
            Nome da sua empresa Aqui
          </span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-emerald-800 font-medium">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-emerald-600 transition-colors text-sm lg:text-base">
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <Button variant="ghost" size="icon" className="text-emerald-700 hover:bg-emerald-50">
            <ShoppingCart className="w-5 h-5" />
          </Button>
          <Button className="hidden sm:flex bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-6 shadow-md hover:shadow-lg transition-all">
            Agendar
          </Button>
          
          {/* Mobile Menu Trigger */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden text-emerald-700">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-white border-emerald-100">
              <SheetTitle className="text-emerald-900 flex items-center gap-2 mb-8">
                <PawPrint className="text-emerald-600" /> Menu
              </SheetTitle>
              <div className="flex flex-col gap-6 mt-8">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setIsOpen(false)}
                    className="text-xl font-semibold text-emerald-900 hover:text-emerald-600 transition-colors border-b border-emerald-50 pb-2"
                  >
                    {link.name}
                  </a>
                ))}
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-6 text-lg mt-4">
                  Agendar Agora
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
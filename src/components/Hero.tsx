import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full bg-[#F9F4F0] min-h-[70vh] flex items-center -mt-40">
      <div className="w-full flex items-center justify-between">
        
        <div className="max-w-2xl">
          <h1 
            className="text-[#272727] text-5xl md:text-6xl lg:text-7xl leading-tight mb-6"
             style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            СОБАКИ С ВЫСОКИМ ШОУ-ПОТЕНЦИАЛОМ,<br />
            И ПРЕДАННЫЕ ДОМАШНИЕ<br />
            СПУТНИКИ
          </h1>
          
          <p 
            className="text-[#272727] font-normal text-lg md:text-xl mb-8 max-w-lg leading-relaxed"
            style={{ fontFamily: 'var(--font-raleway)' }}
          >
            Питомцы Черный Чиж призваны стать звездами как на выставочном ринге, так и в вашем сердце
          </p>
          
          <div className="flex flex-col sm:flex-row gap-2">
            <button 
              className="bg-[#396448] text-white font-semibold px-8 py-6 rounded-2xl hover:bg-[#4a8760] transition-colors duration-300 text-lg"
               style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              ПОДОБРАТЬ СОБАКУ
            </button>
            <button 
              className="border-2 border-[#56986E] text-[#396448] font-semibold px-16 py-4 rounded-2xl hover:bg-[#56986E] hover:text-white transition-all duration-300 text-lg flex items-center justify-center gap-2"
               style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              <span>WHATSAPP</span>
            </button>
          </div>
        </div>
        
        <div className="flex-1 flex justify-end">
          <div className="relative w-full max-w-2xl">
            <Image 
              src="/ФОТО ШАРПЕЙ — копия.png" 
              alt="Шарпей"
              width={600}
              height={600}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </div>
        
      </div>
    </section>
  );
}
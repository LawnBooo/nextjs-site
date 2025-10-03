import React from "react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-[#AB8264] text-white py-12 rounded-t-3xl">
      <div className="container mx-auto px-8">
        <div className="flex justify-between items-start">
          
          <div className="flex-1">
            <div className="mb-8">
              <Image 
                src="/logo w.png" 
                alt="Logo" 
                width={120} 
                height={40}
                className="mb-6"
              />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Image src="/mail.png" alt="Email" width={20} height={20} />
                <span className="font-raleway">info@sharpei-club</span>
              </div>
              <div className="flex items-center gap-3">
                <Image src="/phone.png" alt="Phone" width={20} height={20} />
                <span className="font-raleway">+7 (0)60 432-43-07</span>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <a href="#"><Image src="/inst.png" alt="Instagram" width={24} height={24} /></a>
              <a href="#"><Image src="/tg.png" alt="Telegram" width={24} height={24} /></a>
              <a href="#"><Image src="/wat.png" alt="WhatsApp" width={24} height={24} /></a>
              <a href="#"><Image src="/vib.png" alt="Viber" width={24} height={24} /></a>
            </div>

            <div className="mt-8 space-y-2">
              <a href="#" className="block font-raleway text-sm hover:text-gray-300">Дисперс оферты</a>
              <a href="#" className="block font-raleway text-sm hover:text-gray-300">Политика конфиденциальности</a>
            </div>
          </div>


          <div className="flex-1 grid grid-cols-2 gap-8">

            <div>
              <h3 className="font-bebas text-xl mb-4">О ВАС</h3>
              <div className="space-y-2 font-raleway text-sm">
                <a href="#" className="block hover:text-gray-300">Питомник</a>
                <a href="#" className="block hover:text-gray-300">Наша команда</a>
                <a href="#" className="block hover:text-gray-300">Выставки</a>
                <a href="#" className="block hover:text-gray-300">Новости</a>
              </div>
            </div>

            <div>
              <h3 className="font-bebas text-xl mb-4">ШАРПЕЙ</h3>
              <div className="space-y-2 font-raleway text-sm">
                <a href="#" className="block hover:text-gray-300">Щенки</a>
                <a href="#" className="block hover:text-gray-300">Кобели</a>
                <a href="#" className="block hover:text-gray-300">Суки</a>
                <a href="#" className="block hover:text-gray-300">О породе</a>
                <a href="#" className="block hover:text-gray-300">Наша память</a>
              </div>
            </div>

            <div>
              <h3 className="font-bebas text-xl mb-4">СИБА-ИНУ</h3>
              <div className="space-y-2 font-raleway text-sm">
                <a href="#" className="block hover:text-gray-300">Щенки</a>
                <a href="#" className="block hover:text-gray-300">Кобели</a>
                <a href="#" className="block hover:text-gray-300">Суки</a>
                <a href="#" className="block hover:text-gray-300">О породе</a>
                <a href="#" className="block hover:text-gray-300">Наша память</a>
              </div>
            </div>

            <div>
              <h3 className="font-bebas text-xl mb-4">КОРГИ</h3>
              <div className="space-y-2 font-raleway text-sm">
                <a href="#" className="block hover:text-gray-300">Щенки</a>
                <a href="#" className="block hover:text-gray-300">Кобели</a>
                <a href="#" className="block hover:text-gray-300">Суки</a>
                <a href="#" className="block hover:text-gray-300">О породе</a>
                <a href="#" className="block hover:text-gray-300">Наша память</a>
              </div>
            </div>

            <div>
              <h3 className="font-bebas text-xl mb-4">ПОМЕРАНСКИЙ ШПИЦ</h3>
              <div className="space-y-2 font-raleway text-sm">
                <a href="#" className="block hover:text-gray-300">Щенки</a>
                <a href="#" className="block hover:text-gray-300">Кобели</a>
                <a href="#" className="block hover:text-gray-300">Суки</a>
                <a href="#" className="block hover:text-gray-300">О породе</a>
                <a href="#" className="block hover:text-gray-300">Наша память</a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
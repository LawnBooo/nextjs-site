import React from "react";

export default function Header() {
  return (
    <header className="w-full bg-[#F9F4F0] py-6 px-60 flex items-center justify-between">

      <div className="flex items-center mr-12">
        <img src={"./LOGO.png"} alt="Logo" className="h-30" />
      </div>

      <nav className="flex gap-12 text-[#272727] text-base mr-auto font-raleway font-normal">

        <div className="relative group">
          <div className="relative">
            <a href="#" className="hover:text-white whitespace-nowrap py-2 px-4hover:text-white whitespace-nowrap py-4 px-4 rounded-lg relative z-10 transition-colors duration-300 rounded relative z-10 transition-colors duration-300">Шарпей</a>
            <div className="absolute inset-0 bg-[#396448] rounded-t-lg opacity-0 group-hover:opacity-100 transition-transform duration-300 ease-out"></div>
          </div>

          <div className="absolute top-full left-0 bg-[#396448] text-white shadow-lg rounded-lg py-2 min-w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">Щенки</a>
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">Суки</a>
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">Кобели</a>
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">О породе</a>
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">Наша памятка</a>
          </div>
        </div>

       <div className="relative group">
          <div className="relative">
            <a href="#" className="hover:text-white whitespace-nowrap py-2 px-4hover:text-white whitespace-nowrap py-4 px-4 rounded-lg relative z-10 transition-colors duration-300 rounded relative z-10 transition-colors duration-300">Сиба-ину</a>
            <div className="absolute inset-0 bg-[#396448] rounded-t-lg opacity-0 group-hover:opacity-100 transition-transform duration-300 ease-out"></div>
          </div>

          <div className="absolute top-full left-0 bg-[#396448] text-white shadow-lg rounded-lg py-2 min-w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">Щенки</a>
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">Суки</a>
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">Кобели</a>
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">О породе</a>
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">Наша памятка</a>
          </div>
        </div>

        <div className="relative group">
          <div className="relative">
            <a href="#" className="hover:text-white whitespace-nowrap py-2 px-4hover:text-white whitespace-nowrap py-4 px-4 rounded-lg relative z-10 transition-colors duration-300 rounded relative z-10 transition-colors duration-300">Корги</a>
            <div className="absolute inset-0 bg-[#396448] rounded-t-lg opacity-0 group-hover:opacity-100 transition-transform duration-300 ease-out"></div>
          </div>

          <div className="absolute top-full left-0 bg-[#396448] text-white shadow-lg rounded-lg py-2 min-w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">Щенки</a>
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">Суки</a>
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">Кобели</a>
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">О породе</a>
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">Наша памятка</a>
          </div>
        </div>

        <div className="relative group">
          <div className="relative">
            <a href="#" className="hover:text-white whitespace-nowrap py-2 px-4hover:text-white whitespace-nowrap py-4 px-4 rounded-lg relative z-10 transition-colors duration-300 rounded relative z-10 transition-colors duration-300">Померанский шпиц</a>
            <div className="absolute inset-0 bg-[#396448] rounded-t-lg opacity-0 group-hover:opacity-100 transition-transform duration-300 ease-out"></div>
          </div>

          <div className="absolute top-full left-0 bg-[#396448] text-white shadow-lg rounded-lg py-2 min-w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">Щенки</a>
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">Суки</a>
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">Кобели</a>
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">О породе</a>
            <a href="#" className="block px-4 py-2 hover:bg-[#4a8760] transition-colors">Наша памятка</a>
          </div>
        </div>
        </nav>

      <div className="relative group">
        <div className="text-[#272727] font-['Bebas_Neue'] font-bold text-[28px] leading-none whitespace-nowrap transition-all duration-300 group-hover:text-[#272727] relative z-10 px-6 py-3 tracking-wider font-medium">
          +7 (926) 232-43-07
        </div>
        <div className="absolute inset-0 bg-[#56986E] rounded-2xl opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-300 ease-out"></div>
      </div>
    </header>
  );
}
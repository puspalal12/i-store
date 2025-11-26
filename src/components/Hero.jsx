import React, { useState, useEffect, useCallback } from "react";

const Hero = () => {
  const autoSlide = true;
  const autoSlideInterval = 5000;

  const slides = [
    {
      id: 1,
      title: "Iphone 17 Pro Max",
      description: "Flagship smartphone featuring a 6.3-inch ProMotion Super Retina XDR display with 3,000 nits peak brightness.",
      image: "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-17-pro-max-nano-sim.jpg",
    },
    {
      id: 2,
      title: "Macbook M3",
      description: "The Apple MacBook Air M3 features an 8-core CPU, 10-core GPU, 13.6-inch Liquid Retina display, up to 24GB unified memory, 2TB SSD storage, and a 15-18 hour battery life, available in 13-inch and 15-inch models with a slim aluminum design and MagSafe 3 charging",
      image: "https://images.unsplash.com/photo-1710905018864-d585574d79f8?q=80&w=887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 3,
      title: "Apple Watch Series 10",
      description: "The Apple Watch Series 10 is the thinnest Apple Watch yet, featuring a larger, brighter display, new water depth and temperature sensors, sleep apnea notifications, and faster charging, all within a sleeker, more comfortable design.",
      image: "https://images.unsplash.com/photo-1648991680226-796783b22903?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  const [curr, setCurr] = useState(0);

  const prev = useCallback(() => {
    setCurr((curr) => (curr === 0 ? slides.length - 1 : curr - 1));
  }, [slides.length]);

  const next = useCallback(() => {
    setCurr((curr) => (curr === slides.length - 1 ? 0 : curr + 1));
  }, [slides.length]);

  useEffect(() => {
    if (!autoSlide) return;
    const slideInterval = setInterval(next, autoSlideInterval);
    return () => clearInterval(slideInterval);
  }, [next, autoSlide, autoSlideInterval]);

  return (
    <div className="relative w-full max-w-[1400px] mx-auto mt-10 overflow-hidden rounded-xl shadow-2xl group h-screen bg-gray-900">
      <div
        className="flex transition-transform ease-out duration-700 h-full"
        style={{ transform: `translateX(-${curr * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="min-w-full h-full flex flex-col md:flex-row">
            
            <div className="flex-1 flex flex-col justify-center px-10 md:px-20 bg-slate-900 text-white h-1/2 md:h-full order-2 md:order-1">
              <div className="max-w-lg">
                <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                  {slide.title}
                </h2>
                <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
                  {slide.description}
                </p>
              </div>
            </div>

            
            <div className="flex-1 h-1/2 md:h-full relative order-1 md:order-2">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              
              <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent md:hidden"></div>
            </div>
          </div>
        ))}
      </div>

     
      <button
        onClick={prev}
        className="absolute top-1/2 left-4 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 translate-x-[-20px] group-hover:translate-x-0 z-10"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      <button
        onClick={next}
        className="absolute top-1/2 right-4 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 translate-x-[20px] group-hover:translate-x-0 z-10"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>

   
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurr(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              curr === i ? "bg-blue-500 scale-125" : "bg-gray-400/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
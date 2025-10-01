'use client';
import { useState, useEffect } from 'react';

const imageSlides = [
    { src: '/images/nature-21.jpg', title: 'Wonderful.', subtitle: 'India' },
    { src: '/images/nature-22.jpg', title: 'Camping.', subtitle: 'Enjoy' },
    { src: '/images/nature-23.jpg', title: 'Adventures.', subtitle: 'Off Road' },
    { src: '/images/nature-24.jpg', title: 'Road Trip.', subtitle: 'Together' },
    { src: '/images/nature-25.jpg', title: 'Feel Nature.', subtitle: 'Relax' },
    { src: '/images/nature-26.jpg', title: 'Adventures.', subtitle: 'Off Road' },
];

export default function Home() {
    const [current, setCurrent] = useState(0);
    const total = imageSlides.length;

    // ✅ Auto change every 3 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev === total - 1 ? 0 : prev + 1));
        }, 3000);
        return () => clearInterval(timer);
    }, [total]);

    const changeSlide = (index: number) => setCurrent(index);

    return (
        <main className="relative w-full h-screen overflow-hidden text-white">
            {/* Image Slides with Side Transition */}
            <div
                className="absolute inset-0 w-full h-full flex transition-transform duration-950"
                style={{ transform: `translateX(-${current * 100}%)` }}
            >
                {imageSlides.map((slide, index) => (
                    <img
                        key={index}
                        src={slide.src}
                        alt={slide.title}
                        className="w-full h-full object-cover flex-shrink-0"
                    />
                ))}
            </div>



            {/* Overlay Content */}
            <section className="absolute inset-0 flex flex-col items-start justify-center text-left px-6 md:px-12 lg:px-24 z-20">
                {/* <div className="bg-blac/30 p-2 rounded mb-4 "> */}
                <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg">{imageSlides[current].title} <br />

                    <span className=" text-yellow-500 text-center">{imageSlides[current].subtitle}</span>
                </h1>
                <p className="mt-6 max-w-3xl text-center text-sm md:text-base text-white">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                </p>
                {/* </div> */}
                <a href="#" className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-full font-semibold shadow-lg transition">
                    Explore Now
                </a>
            </section>

            {/* Slider Navigation */}
            <div className="absolute bottom-6 left-1/2 translate-x-[-50%] flex gap-3 z-20">
                {imageSlides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => changeSlide(index)}
                        className={`w-3 h-3 rounded-full transition ${index === current ? 'bg-white' : 'bg-white/50'}`}
                    />
                ))}
            </div>
        </main>
    );
}
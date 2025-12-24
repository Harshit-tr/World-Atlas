import { FaLongArrowAltRight } from "react-icons/fa";
import { About } from "./about";
import { useRef } from "react";


export const Home = () => {
    const aboutRef = useRef(null);
    const handleScroll = () => {
        aboutRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return (
        <div className="bg-black text-white">
            <main className="pt-16 flex items-center">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                            Explore the World, One Country at a Time.
                        </h1>
                        <p className="text-grey-300 mb-8">
                            Discover the history, culture, and beauty of every nation. Sort, search, and filter through countries to find the details you need.
                        </p>
                        <button onClick={handleScroll} className="flex items-center gap-3 bg-transparent text-white px-8 py-2 border border-white rounded-full font-semibold  transition">Start Exploring <FaLongArrowAltRight /></button>
                    </div>
                    <div className="flex justify-center">
                        <img src="/assets/world.png" alt="world map" className="w-full" />
                    </div>
                </div>
            </main>
            <div ref={aboutRef}>
                <About />
            </div>
        </div>
    );
};
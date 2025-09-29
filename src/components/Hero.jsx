import React, { useState, useEffect } from "react";
import { ArrowDown, Github, Chrome, Mail } from 
"lucide-react";
import { heroData } from '../data/hero';

const Hero = ({ hasAnimated }) => {
    const [currentTextIndex, setCurrentTextIndex] = useState(0);
    const [currentText, setCurrentText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [typingSpeed, setTypingSpeed] = useState(150);

    const { roles } = heroData;

    useEffect(() => {
        const currentRole = roles
        [currentTextIndex];

        if (!isDeleting) {
            // Typing effect
            if (currentText.length < currentRole.length) {
                const timeout = setTimeout(() => {
                    setCurrentText(currentRole.slice(0, currentText.length + 1));
                }, typingSpeed);

                return () => clearTimeout(timeout);
            } else {
                // Wait before starting to delete
                const timeout = setTimeout(() => {
                    setIsDeleting(true);
                    setTypingSpeed(100);
                }, 2000);
                return () => clearTimeout(timeout);
            }
        } else {
            // Deleting effect
            if (currentText.length > 0) {
                const timeout = setTimeout(() => {
                    setCurrentText(currentText.slice
                        (0, currentText.length - 1));
                }, typingSpeed);  
                return () => clearTimeout(timeout);
            } else {
                // Move to next word
                setIsDeleting(false);
                setCurrentTextIndex((prev) => 
                    (prev+1) % roles.length);
                setTypingSpeed(150);
            }
        }
    }, [currentText, currentTextIndex, isDeleting, typingSpeed, roles]);

    const scrollToAbout = () => {
        document.getElementById('about').
        scrollIntoView( { behavior: 'smooth' });
    };

return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-gray-50 to-gray-100 pt-20">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full opacity-10 blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-green-400 to-blue-600 rounded-full opacity-10 blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-pink-400 to-orange-600 rounded-full opacity-5 blur-3xl animate-pulse delay-500"></div>
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center h-full flex flex-col justify-center">
            <div className={`transition-all duration-1000 ${hasAnimated?.hero ? 
            'opacity-100 translate-y-0' : 
            'opacity-0 translate-y-10'}`} 
            id="hero">
                {/* Greeting */}
                <div className="mb-4">
                    <span 
                    className="inline-block px-4 py-2 bg-black text-white rounded-full text-sm font-medium animate-fade-in">
                        {heroData.greeting}
                    </span>
                </div>

                {/* Main Title */}
                <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900">
                    Samsung <span className="text-blue-600">Galaxy S25Ultra</span>
                </h1>

                {/* Typing Effect */}
<               div className="text-2xl md:text-4xl text-gray-700 min-h-[4rem] flex items-center justify-center mb-8">
                <span
                className="font-medium relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[3px] 
               after:bg-gradient-to-r after:from-blue-600
                after:to-purple-600">
                {currentText}
                <span className="animate-pulse text-blue-600 to-purple-600">|</span>
                </span>
                </div>

                {/* Description */}
                <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                    Galaxy S25 Ultraは2025年のAndroid最高峰の機能を備えた最上位モデルです
                </p>
                
               {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                {/* View Features ボタン */}
                <button
                onClick={() => scrollToSection('about')}
                className="px-8 py-4 bg-blue-600 text-white rounded-lg transition-all duration-300 flex items-center gap-2 font-medium
                 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600"
                >
                View Features
                <ArrowDown size={20} />
                </button>

                {/* ソーシャルリンク */}
                <div className="flex gap-4">
                <a
                href="https://github.com/Shion6491"
                className="p-4 border-2 border-gray-300 rounded-lg transition-all duration-300 flex items-center justify-center
                hover:border-transparent hover:text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600"
                >
                <Github size={24} />
                </a>
                <a
                href="https://www.samsung.com/jp/smartphones/galaxy-s25-ultra/"
                className="p-4 border-2 border-gray-300 rounded-lg transition-all duration-300 flex items-center justify-center
                 hover:border-transparent hover:text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600"
                >
                <Chrome size={24} />
                </a>
                <a
                href="mailto:razer.kazuki0530@gmail.com"
                className="p-4 border-2 border-gray-300 rounded-lg transition-all duration-300 flex items-center justify-center
                hover:border-transparent hover:text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600"
                >
                <Mail size={24} />
                </a>
                    </div>
                </div>

                 {/* Stats */}
                        <div className="grid
                        grid-cols-3 gap-6 max-w-2xl
                        mx-auto mt-17
                        animate-fade-in-up delay-500">
                        {heroData.stats.map((stat,
                        index) => (
                        <div key={index}
                        className="text-center">
                            <div
                            className="text-2xl
                            font-bold
                            text-black mb-1">
                            {stat.number}</div>
                            <div
                            className="text-xs text-gray-600">{stat.label}</div>
                        </div>
                        ))}
                        </div>

                        {/* Scroll Indicator */}
                        <div className="animate-bounce">
                        <button onClick=
                        {scrollToAbout}
                        className="group flex
                        flex-col items-center
                        text-gray-600
                        hover:text-black
                        transition-colors
                        cursor-pointer">
                            <span className="text-sm
                            mb-2">More introduction</span>
                             <ArrowDown
                             className="w-6 h-6
                             group-hover:transform
                            group-hover:translate-y-1
                            transition-transform" />


                        </button>
                    </div>
                </div>
                
            </div>
          {/* Floating Elemetns */}
            <div className="absolute top-20 left-10
            w-4 h-4 bg-blue-400 rounded-full
            opacity-60 animate-float"></div>
            <div className="absolute top-40 right-20
            w-6 h-6 bg-purple-400 rounded-full
            opacity-60 animate-float delay-1000"></div>
            <div className="absolute bottom-40
            left-20 w-3 h-3 bg-green-400
            rounded-full opacity-60 animate-float
            delay-2000"></div>
            <div className="absolute bottom-20
            right-10 w-5 h-5 bg-orange-400
            rounded-full opacity-60 animate-float
            delay-3000"></div>
  
    </section>
    );
};

export default Hero;


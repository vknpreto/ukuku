import React, { useEffect } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import heroImage from '../../assets/step1_hero_vitality.png';
import { Sparkles, Clock } from 'lucide-react';

const Step1_Intro = () => {
    const { nextStep } = useFunnel();

    useEffect(() => {
        if (window.fbq) {
            window.fbq('trackCustom', 'ViewContent', {
                step: 1,
                location: 'welcome'
            });
        }
    }, []);

    return (
        <div className="min-h-[100dvh] bg-white flex flex-col justify-center">
            <div className="max-w-md mx-auto px-6 py-8 w-full flex flex-col items-center">

                {/* Headline */}
                <h1 className="text-4xl font-black text-gray-900 leading-none mb-2 text-center uppercase tracking-tight">
                    AGUA <span className="text-neon-green">QUEMA GRASA</span>
                </h1>

                {/* Subheadline - The "PA" */}
                <p className="text-gray-600 text-base font-medium mb-6 text-center leading-relaxed">
                    ¿Tienes más de 30 años y te cuesta bajar de peso? <br />
                    <span className="text-gray-900 font-bold">Descubre el ritual matutino que reactiva tu metabolismo dormido.</span>
                </p>

                {/* Hero Image */}
                <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl mb-8 border-4 border-white group">
                    <img
                        src={heroImage}
                        alt="Mujer Saludable"
                        className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Micro-copy overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 pt-12">
                        <div className="flex items-center gap-2 text-white/90 text-xs font-medium">
                            <Sparkles size={14} className="text-neon-green" />
                            <span>Sin dietas estrictas</span>
                            <span className="mx-1">•</span>
                            <Clock size={14} className="text-neon-green" />
                            <span>Resultados en 24h</span>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <button
                    onClick={nextStep}
                    className="btn-primary w-full text-xl py-5 rounded-2xl font-black shadow-[0_10px_30px_rgba(57,255,20,0.4)] animate-pulse border-b-4 border-[#2ea012] active:border-b-0 active:translate-y-1 transition-all"
                >
                    QUIERO MI PLAN ➤
                </button>

                <p className="text-center text-[10px] text-gray-400 mt-4 font-medium">
                    Test gratuito de 30 segundos • 100% Personalizado
                </p>

            </div>
        </div>
    );
};

export default Step1_Intro;

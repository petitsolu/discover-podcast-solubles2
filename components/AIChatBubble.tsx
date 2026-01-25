
import React, { useState, useEffect } from 'react';
import CloseIcon from './icons/CloseIcon';
import MinimizeIcon from './icons/MinimizeIcon';
import MaximizeIcon from './icons/MaximizeIcon';

interface AIChatBubbleProps {
    isMobile: boolean;
}

const RobotLogo: React.FC<{ color: string, size?: string }> = ({ color, size = "w-9 h-9" }) => (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={size}>
        <path d="M25 10H7C5.895 10 5 10.895 5 12V24C5 25.104 5.895 26 7 26H25C26.104 26 27 25.104 27 24V12C27 10.895 26.104 10 25 10Z" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 10V7H12" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="18" r="2" fill={color}/>
        <circle cx="20" cy="18" r="2" fill={color}/>
    </svg>
);

const AIChatBubble: React.FC<AIChatBubbleProps> = ({ isMobile }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isReduced, setIsReduced] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const iframeUrl = "https://petit-solu.netlify.app/";

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 2500);
        return () => clearTimeout(timer);
    }, []);

    const handleOpen = () => {
        setIsOpen(true);
        setIsReduced(false);
    };

    if (!isVisible) return null;

    if (!isOpen) {
        // Néo-Brutalist Bubble Style
        const bubblePosition = isMobile ? "bottom-[190px] right-5" : "bottom-[110px] left-5";
        return (
            <button
                onClick={handleOpen}
                className={`fixed ${bubblePosition} z-[9998] flex items-center justify-center w-16 h-16 bg-[#22C55E] border-[3px] border-[#121212] rounded-full transition-all duration-400 transform hover:scale-110 active:scale-95 shadow-[4px_4px_0px_#121212] hover:shadow-[7px_7px_0px_#121212]`}
                aria-label="Ouvrir l'assistant IA Petit Solu"
            >
                <RobotLogo color="#121212" size="w-9 h-9" />
                <div className="absolute right-full top-1/2 -translate-y-1/2 mr-5 w-max bg-[#121212] text-white text-[12px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none md:left-full md:right-auto md:ml-5 md:mr-0">
                    Petit Solu
                </div>
            </button>
        );
    }

    // Néo-Brutalist Chat Window
    const containerClasses = [
        "fixed z-[9999] flex transition-all duration-300 ease-out",
        isMobile && isReduced ? "inset-auto bottom-[190px] right-5" : "inset-0",
        !isMobile ? "bottom-[185px] left-5 top-auto right-auto" : ""
    ].join(' ');

    const windowClasses = [
        "bg-[#F7F3F0] border-[3px] border-[#121212] flex flex-col overflow-hidden transition-all duration-300 ease-out",
        isMobile && isReduced ? "w-[300px] h-[480px] rounded-[16px] shadow-[8px_8px_0px_#121212]" : "w-full h-full",
        !isMobile ? "w-[90%] max-w-[420px] h-[70vh] max-h-[650px] rounded-[20px] shadow-[12px_12px_0px_#121212]" : ""
    ].join(' ');

    return (
        <div className={containerClasses}>
            {/* Backdrop blur logic from V2 snippet logic */}
            {isMobile && !isReduced && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[4px] -z-10" onClick={() => setIsOpen(false)} />
            )}
            
            <div className={windowClasses}>
                <header className="flex items-center justify-between p-[14px_20px] bg-[#121212] text-white flex-shrink-0">
                    <div className="flex items-center gap-2.5">
                        <RobotLogo color="#22C55E" size="w-5.5 h-5.5" />
                        <h3 className="font-extrabold uppercase text-[14px] tracking-wide">Petit Solu</h3>
                    </div>
                    <div className="flex items-center gap-3">
                        <a 
                            href="/petitsolu-assistant-ia/" 
                            target="_blank" 
                            className="text-white hover:text-[#22C55E] transition-colors"
                            aria-label="Ouvrir dans un nouvel onglet"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                        </a>
                        {isMobile && (
                            <button
                                onClick={() => setIsReduced(!isReduced)}
                                className="text-white hover:text-[#22C55E] transition-colors"
                                aria-label={isReduced ? "Agrandir" : "Réduire"}
                            >
                                {isReduced ? <MaximizeIcon /> : <MinimizeIcon />}
                            </button>
                        )}
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-[28px] leading-none text-white hover:text-[#22C55E] transition-colors font-light"
                            aria-label="Fermer"
                        >
                            ×
                        </button>
                    </div>
                </header>
                <div className="flex-grow bg-[#F7F3F0] overflow-hidden">
                    <iframe
                        src={iframeUrl}
                        className="w-full h-full border-0"
                        title="Petit Solu - Assistant IA"
                        allow="clipboard-write"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    ></iframe>
                </div>
            </div>
            <style>{`
                @keyframes fade-in { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
                .animate-fade-in { animation: fade-in 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
            `}</style>
        </div>
    );
};

export default AIChatBubble;

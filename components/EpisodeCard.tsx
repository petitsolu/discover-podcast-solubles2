
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Episode } from '../types';
import SpotifyIcon from './icons/SpotifyIcon';
import DeezerIcon from './icons/DeezerIcon';
import ApplePodcastsIcon from './icons/ApplePodcastsIcon';
import YouTubeIcon from './icons/YouTubeIcon';
import WebsiteIcon from './icons/WebsiteIcon';
import BookmarkIcon from './icons/BookmarkIcon';
import ShareIcon from './icons/ShareIcon';
import ClockIcon from './icons/ClockIcon';
import UserIcon from './icons/UserIcon';
import FacebookIcon from './icons/FacebookIcon';
import TwitterIcon from './icons/TwitterIcon';
import LinkedInIcon from './icons/LinkedInIcon';
import WhatsAppIcon from './icons/WhatsAppIcon';
import RedditIcon from './icons/RedditIcon';
import PinterestIcon from './icons/PinterestIcon';
import EnvelopeIcon from './icons/EnvelopeIcon';
import BlueskyIcon from './icons/BlueskyIcon';
import SparklesIcon from './icons/SparklesIcon';

interface EpisodeCardProps {
  episode: Episode;
  isSaved: boolean;
  onToggleSave: () => void;
  isMobile: boolean;
  isLatest?: boolean; // Nouvelle prop pour identifier le dernier épisode
}

const CardContent: React.FC<{ episode: Episode, isLatest?: boolean }> = ({ episode, isLatest }) => {
    const [showShareOptions, setShowShareOptions] = useState(false);
    const [copied, setCopied] = useState(false);
    const shareOptionsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (shareOptionsRef.current && !shareOptionsRef.current.contains(event.target as Node)) {
                setShowShareOptions(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const shareUrl = episode.liens.page;
    const shareTitle = `${episode.titre} - Soluble(s)`;

    const platformLinks = useMemo(() => {
        const platforms = [
            { name: 'Site Web', url: episode.liens.page, Icon: WebsiteIcon },
            { name: 'Apple', url: episode.liens.apple, Icon: ApplePodcastsIcon },
            { name: 'Deezer', url: episode.liens.deezer, Icon: DeezerIcon },
            { name: 'YouTube', url: episode.liens.youtube, Icon: YouTubeIcon },
            { name: 'Spotify', url: episode.liens.spotify, Icon: SpotifyIcon },
        ];
        
        const shareButton = { name: 'Partager', onClick: () => setShowShareOptions(s => !s), Icon: ShareIcon };

        return [...platforms.filter(p => p.url), shareButton];
    }, [episode.liens]);


    const shareOptions = useMemo(() => [
        { name: 'Facebook', url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, Icon: FacebookIcon },
        { name: 'Twitter', url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`, Icon: TwitterIcon },
        { name: 'LinkedIn', url: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareTitle)}`, Icon: LinkedInIcon },
        { name: 'WhatsApp', url: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareTitle + " " + shareUrl)}`, Icon: WhatsAppIcon },
        { name: 'Reddit', url: `https://www.reddit.com/submit?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareTitle)}`, Icon: RedditIcon },
        { name: 'Pinterest', url: `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(shareUrl)}&media=${encodeURIComponent(episode.image)}&description=${encodeURIComponent(shareTitle)}`, Icon: PinterestIcon },
        { name: 'Bluesky', url: `https://bsky.app/intent/compose?text=${encodeURIComponent(shareTitle + " " + shareUrl)}`, Icon: BlueskyIcon },
        { name: 'Email', url: `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(shareUrl)}`, Icon: EnvelopeIcon },
    ], [shareUrl, shareTitle, episode.image]);

    const handleCopyLink = () => {
        navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <>
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    <p className="text-xs text-red-400 font-black uppercase tracking-widest">{episode.categorie}</p>
                    {episode.mood && (
                        <span className="text-[10px] bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full border border-slate-600 font-medium uppercase">
                            {episode.mood}
                        </span>
                    )}
                </div>
                {isLatest && (
                    <span className="flex items-center gap-1.5 bg-indigo-500/20 text-indigo-300 px-2.5 py-1 rounded-md border border-indigo-500/30 text-[10px] font-black uppercase tracking-tighter animate-pulse">
                        <SparklesIcon className="w-3 h-3" />
                        Dernier Épisode
                    </span>
                )}
            </div>
            
            {/* Accroche principale (Need / Question) */}
            <h2 className="text-2xl lg:text-3xl font-black leading-tight text-white mb-2">
                {episode.resumeIA || episode.titre}
            </h2>
            
            {/* Titre secondaire (si résumé IA utilisé au dessus) */}
            {episode.resumeIA && (
                <h3 className="text-lg font-medium text-slate-400 leading-snug mb-4">
                    {episode.titre}
                </h3>
            )}
            
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-400 text-xs mb-4">
                <div className="flex items-center gap-1.5">
                    <UserIcon />
                    {episode.bioUrl ? (
                        <a href={episode.bioUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/30 underline-offset-4 transition-colors font-bold">
                            {episode.invite}
                        </a>
                    ) : (
                        <span className="font-bold">{episode.invite}</span>
                    )}
                </div>
                <span>•</span>
                <span>{new Date(episode.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                <span>•</span>
                <div className="flex items-center gap-1.5"><ClockIcon /><span>{episode.duree}</span></div>
            </div>
            
            <p className="text-slate-300 text-sm leading-relaxed mb-6 line-clamp-4 md:line-clamp-none">
                {episode.description}
            </p>
            
            {episode.actionsConcretes && (
                <div className="mb-6 bg-orange-500/5 border-l-4 border-orange-500/50 p-4 rounded-r-xl">
                    <h5 className="text-[10px] font-black uppercase text-orange-400 mb-2 tracking-[0.2em] flex items-center gap-2">
                        <span className="text-sm">⚡</span> L'action concrète
                    </h5>
                    <p className="text-sm text-slate-100 font-semibold leading-relaxed">{episode.actionsConcretes}</p>
                </div>
            )}

            <div className="mt-auto pt-6 border-t border-slate-700/50">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {platformLinks.map((item, index) => {
                        const { name, Icon } = item;
                        const commonProps = {
                            key: name + index,
                            className: "flex items-center justify-center gap-2 text-xs font-bold text-slate-200 bg-slate-700/50 hover:bg-indigo-600 px-3 py-2.5 rounded-lg transition-all duration-200 w-full border border-slate-600/50",
                        };

                        if ('url' in item && item.url) {
                            return (
                                <a href={item.url} target="_blank" rel="noopener noreferrer" {...commonProps}>
                                    <Icon className="h-4 w-4" />
                                    <span>{name}</span>
                                </a>
                            );
                        } else if ('onClick' in item) {
                            return (
                                <div className="relative">
                                    <button onClick={item.onClick} {...commonProps}>
                                        <Icon />
                                        <span>{name}</span>
                                    </button>
                                    {showShareOptions && (
                                        <div ref={shareOptionsRef} className="absolute bottom-full mb-3 right-0 w-64 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-3 z-20 animate-fade-in-fast">
                                            <div className="grid grid-cols-4 gap-2 mb-3">
                                                {shareOptions.map(({ name: shareName, url, Icon: ShareIcon }) => (
                                                    <a key={shareName} href={url} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-2 text-[10px] text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors" title={shareName}>
                                                        <ShareIcon />
                                                        <span className="mt-1.5">{shareName}</span>
                                                    </a>
                                                ))}
                                            </div>
                                            <div className="flex items-center bg-slate-800 rounded-lg p-1 border border-slate-700">
                                                <input type="text" readOnly value={shareUrl} className="bg-transparent text-slate-400 text-[10px] px-2 w-full outline-none" />
                                                <button onClick={handleCopyLink} className="text-[10px] font-black text-indigo-400 hover:text-indigo-300 px-3 py-1.5 flex-shrink-0 bg-slate-700 rounded-md">
                                                    {copied ? 'OK!' : 'COPIER'}
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        }
                        return null;
                    })}
                </div>
            </div>
        </>
    );
}

const EpisodeCard: React.FC<EpisodeCardProps> = ({ 
    episode, 
    isSaved, 
    onToggleSave,
    isMobile,
    isLatest
}) => {
    const imageRef = useRef<HTMLDivElement>(null);
    const [imageHeight, setImageHeight] = useState(0);
    const [imageTranslateY, setImageTranslateY] = useState(0);

    useEffect(() => {
        const handleResize = () => {
            if (isMobile && imageRef.current) {
                setImageHeight(imageRef.current.offsetWidth);
            }
        };
        handleResize();
        const timer = setTimeout(handleResize, 100);
        window.addEventListener('resize', handleResize);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('resize', handleResize);
        };
    }, [isMobile]);

    const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
        if (imageHeight > 0) {
            setImageTranslateY(Math.min(event.currentTarget.scrollTop, imageHeight));
        }
    };

    if (isMobile) {
        return (
            <div className="h-full w-full bg-slate-900 relative overflow-hidden">
                <div 
                    ref={imageRef}
                    className="absolute top-0 left-0 right-0 w-full aspect-square z-10 transition-transform duration-75 ease-out"
                    style={{ transform: `translateY(-${imageTranslateY}px)` }}
                >
                     <img src={episode.image} alt="" className="absolute inset-0 w-full h-full object-cover filter blur-3xl scale-125 opacity-50" aria-hidden="true" />
                     <img src={episode.image} alt={episode.titre} className="relative w-full h-full object-contain shadow-2xl" />
                </div>
                
                <div 
                    className="absolute inset-0 z-20 overflow-y-auto scrollbar-hide"
                    onScroll={handleScroll}
                    style={{ paddingTop: `${imageHeight}px` }}
                >
                    <div className="bg-slate-900/90 backdrop-blur-md p-6 pb-40 min-h-full flex flex-col">
                       <CardContent episode={episode} isLatest={isLatest} />
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 z-30 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-10 pointer-events-none">
                    <button
                        onClick={onToggleSave}
                        className={`w-full flex items-center justify-center gap-2 font-black uppercase tracking-widest px-6 py-4 rounded-xl transition-all duration-300 text-xs pointer-events-auto shadow-xl ${
                            isSaved 
                            ? 'bg-green-600 text-white' 
                            : 'bg-indigo-600 text-white'
                        }`}
                    >
                        <BookmarkIcon filled={isSaved} />
                        <span>{isSaved ? 'Découverte sauvée' : 'Sauver ma découverte'}</span>
                    </button>
                </div>
            </div>
        );
    }
    
  return (
    <div className="h-full w-full bg-slate-900 md:rounded-3xl shadow-2xl flex flex-row border border-slate-800 overflow-hidden">
        <div className="w-full md:w-[45%] md:flex-shrink-0 relative bg-slate-950">
             <img src={episode.image} alt="" className="absolute inset-0 w-full h-full object-cover filter blur-3xl opacity-30 scale-125" aria-hidden="true" />
             <img src={episode.image} alt={episode.titre} className="relative w-full h-full object-contain p-8" />
             {episode.mood && (
                <div className="absolute top-6 left-6 z-10">
                    <span className="bg-slate-900/80 backdrop-blur-md text-white border border-white/10 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                        {episode.mood}
                    </span>
                </div>
             )}
        </div>
        
        <div className="w-full flex flex-col flex-1 md:w-[55%] relative overflow-hidden bg-slate-900">
          <div className="p-8 lg:p-12 flex-grow overflow-y-auto flex flex-col scrollbar-hide">
            <CardContent episode={episode} isLatest={isLatest} />
          </div>

          <div className="flex-shrink-0 bg-slate-950/50 border-t border-slate-800 p-6 flex items-center justify-center">
              <button
                  onClick={onToggleSave}
                  className={`max-w-xs w-full flex items-center justify-center gap-3 font-black uppercase tracking-widest px-8 py-4 rounded-xl transition-all duration-300 text-sm shadow-lg transform hover:scale-105 active:scale-95 ${
                      isSaved 
                      ? 'bg-green-600 text-white' 
                      : 'bg-indigo-600 text-white hover:bg-indigo-500'
                  }`}
              >
                  <BookmarkIcon filled={isSaved} />
                  <span>{isSaved ? 'Sauvegardé' : 'Garder l\'épisode'}</span>
              </button>
          </div>
        </div>
      </div>
  );
};

export default EpisodeCard;

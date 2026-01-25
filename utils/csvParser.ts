
import { Episode } from '../types';

/**
 * Parse une ligne CSV en gérant les guillemets et les virgules internes
 */
function parseCSVLine(line: string): string[] {
    const result = [];
    let curValue = "";
    let inQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
            result.push(curValue.trim());
            curValue = "";
        } else {
            curValue += char;
        }
    }
    result.push(curValue.trim());
    return result;
}

export function parseEpisodesCSV(csvText: string): Episode[] {
    const lines = csvText.split(/\r?\n/);
    if (lines.length < 2) return [];

    const headers = parseCSVLine(lines[0]);
    const episodes: Episode[] = [];

    // Mapping des index de colonnes
    const idx = {
        id: headers.indexOf('id'),
        title: headers.indexOf('title'),
        date: headers.indexOf('date'),
        duration: headers.indexOf('duration'),
        guest: headers.indexOf('guest'),
        category: headers.indexOf('category'),
        description: headers.indexOf('description'),
        themes: headers.indexOf('themes'),
        link_page: headers.indexOf('link_page'),
        link_spotify: headers.indexOf('link_spotify'),
        link_apple: headers.indexOf('link_apple'),
        link_deezer: headers.indexOf('link_deezer'),
        link_youtube: headers.indexOf('link_youtube'),
        link_transcription: headers.indexOf('link_transcription'),
        link_summary: headers.indexOf('link_summary'),
        link_image: headers.indexOf('link_image'),
        actions: headers.indexOf('actionsconcretes'),
        resume: headers.indexOf('resumeia2lignes'),
        mood: headers.indexOf('mood')
    };

    for (let i = 1; i < lines.length; i++) {
        if (!lines[i].trim()) continue;
        
        const cols = parseCSVLine(lines[i]);
        if (cols.length < headers.length - 2) continue; // Sécurité ligne mal formée

        const themes = cols[idx.themes]?.split(',').map(t => t.trim()) || [];
        
        episodes.push({
            numero: parseInt(cols[idx.id]?.replace('ep', '') || '0'),
            titre: cols[idx.title] || '',
            date: cols[idx.date] || '',
            duree: cols[idx.duration] || '',
            invite: cols[idx.guest] || '',
            categorie: cols[idx.category] || '',
            description: cols[idx.description] || '',
            motscles: themes,
            thematique: themes[0] || cols[idx.category] || 'Podcast',
            liens: {
                page: cols[idx.link_page] || '',
                spotify: cols[idx.link_spotify] || undefined,
                apple: cols[idx.link_apple] || undefined,
                deezer: cols[idx.link_deezer] || undefined,
                youtube: cols[idx.link_youtube] || undefined,
                transcription: cols[idx.link_transcription] || undefined,
                summary: cols[idx.link_summary] || undefined,
            },
            image: cols[idx.link_image] || '',
            actionsConcretes: cols[idx.actions] || undefined,
            resumeIA: cols[idx.resume] || undefined,
            mood: cols[idx.mood] || undefined
        });
    }

    return episodes.sort((a, b) => b.numero - a.numero);
}

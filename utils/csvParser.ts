
import { Episode } from '../types';

/**
 * Parse un texte CSV de manière robuste (gestion des guillemets et sauts de ligne internes)
 * Calqué sur la logique utilisée dans la page Explorer du site csoluble.media
 */
export function parseEpisodesCSV(csvText: string): Episode[] {
    const rows: string[][] = [];
    let currentRow: string[] = [];
    let currentVal = '';
    let inQuotes = false;

    for (let i = 0; i < csvText.length; i++) {
        const char = csvText[i];
        const nextChar = csvText[i + 1];

        if (char === '"') {
            if (inQuotes && nextChar === '"') {
                currentVal += '"';
                i++;
            } else {
                inQuotes = !inQuotes;
            }
        } else if (char === ',' && !inQuotes) {
            currentRow.push(currentVal);
            currentVal = '';
        } else if ((char === '\r' || char === '\n') && !inQuotes) {
            if (char === '\r' && nextChar === '\n') i++;
            currentRow.push(currentVal);
            if (currentRow.length > 1) rows.push(currentRow);
            currentRow = [];
            currentVal = '';
        } else {
            currentVal += char;
        }
    }
    if (currentVal || currentRow.length > 0) {
        currentRow.push(currentVal);
        rows.push(currentRow);
    }

    return rows.slice(1).map((cols): Episode | null => {
        if (cols.length < 20) return null;
        const clean = (val: string) => val ? val.trim() : '';

        const idRaw = clean(cols[0]);
        const numero = parseInt(idRaw.replace(/[^\d]/g, '')) || 0;
        const themes = clean(cols[7]).split(',').map(t => t.trim()).filter(Boolean);

        // On extrait l'accroche comme sur le site (need ou question)
        const accroche = clean(cols[22]) || clean(cols[17]);

        return {
            numero: numero,
            titre: clean(cols[1]),
            date: clean(cols[2]),
            duree: clean(cols[3]),
            invite: clean(cols[4]),
            categorie: clean(cols[5]),
            // La description courte devient l'accroche si dispo, sinon le texte descriptif
            description: clean(cols[6]), 
            motscles: themes,
            thematique: themes[0] || clean(cols[5]) || 'Podcast',
            liens: {
                page: clean(cols[8]),
                spotify: clean(cols[9]) || undefined,
                apple: clean(cols[10]) || undefined,
                deezer: clean(cols[11]) || undefined,
                youtube: clean(cols[12]) || undefined,
                summary: clean(cols[14]) || undefined,
            },
            image: clean(cols[15]),
            actionsConcretes: clean(cols[19]) || undefined,
            resumeIA: accroche, // On utilise le champ 'need' comme accroche visuelle
            mood: clean(cols[21]) || undefined,
            bioUrl: clean(cols[23]) || undefined
        } as Episode;
    }).filter((item): item is Episode => item !== null)
      .sort((a, b) => b.numero - a.numero);
}

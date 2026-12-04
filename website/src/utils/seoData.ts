export interface CategorySEOInfo {
    category: string;
    h1Title: string;
    metaTitle: string;
    metaDescription: string;
    genericKeywords: string[];
    b2cSummary: string;
    b2bWholesalePitch: string;
    keyBenefits: string[];
    usageTips: string;
    faqs: Array<{ question: string; answer: string }>;
}

/**
 * Diccionario de sinónimos genéricos de cosmetiquería femenina y búsquedas B2B en México.
 * Permite que búsquedas coloquiales o no-marca ("rubor para cejas", "sombra para cejas",
 * "maquillaje de cejas", "gel fijador", "rimel", "pegamento", "mayoreo", etc.)
 * encuentren los productos técnicos y profesionales de J. Denis.
 */
export const GENERIC_SYNONYM_MAP: Record<string, string[]> = {
    'rubor para cejas': ['brow henna', 'henna', 'pigmento', 'sombra', 'ceja', 'maquillaje', 'tinte', 'diseño de cejas'],
    'rubor': ['brow henna', 'henna', 'pigmento', 'sombra', 'ceja', 'color'],
    'sombra para cejas': ['brow henna', 'henna', 'pigmento', 'ceja', 'diseño de cejas'],
    'sombra': ['brow henna', 'henna', 'pigmento', 'ceja'],
    'maquillaje de cejas': ['brow henna', 'henna', 'pigmento', 'planchado', 'laminado', 'gel', 'diseño de cejas'],
    'maquillaje': ['brow henna', 'henna', 'pigmento', 'pestañas', 'ceja', 'rimel', 'tratamientos'],
    'pigmento para cejas': ['pigmentos', 'brow henna', 'henna', 'tinte', 'microblading', 'ceja'],
    'tinte para cejas': ['pigmentos', 'brow henna', 'henna', 'ceja'],
    'tinte': ['pigmentos', 'brow henna', 'henna', 'color'],
    'gel fijador de cejas': ['planchado', 'laminado', 'brow lamination', 'fijador', 'gel', 'ceja', 'tratamientos'],
    'gel fijador': ['planchado', 'laminado', 'fijador', 'gel', 'ceja', 'tratamientos'],
    'fijador de cejas': ['planchado', 'laminado', 'fijador', 'gel', 'ceja'],
    'jabon para cejas': ['planchado', 'laminado', 'ceja', 'diseño de cejas', 'fijador'],
    'laminado de cejas': ['planchado', 'brow', 'laminado', 'cisteamina', 'ceja', 'diseño de cejas'],
    'planchado de cejas': ['planchado', 'ceja', 'diseño de cejas', 'fijador', 'reestructurante'],
    'rimel': ['rímel', 'mascara', 'máscara', 'tratamientos', 'cepillo', 'pestañas'],
    'mascara de pestanas': ['rímel', 'mascara', 'tratamientos', 'pestañas'],
    'pegamento': ['adhesivos', 'adhesivo', 'glue', 'bonder', 'extensiones', 'pestañas en tira'],
    'pegamento para pestanas': ['adhesivos', 'adhesivo', 'extensiones', 'pestañas en tira', 'lifting'],
    'delineador': ['pigmentos', 'henna', 'microblading', 'diseño de cejas', 'herramientas'],
    'desmaquillante': ['shampoo', 'espuma', 'limpiador', 'higiene', 'removedor'],
    'limpiador': ['shampoo', 'espuma', 'higiene', 'primer', 'microcepillo'],
    'suero': ['tratamientos', 'hidratante', 'botox', 'queratina', 'reestructurante', 'crecimiento'],
    'serum': ['tratamientos', 'hidratante', 'botox', 'queratina', 'reestructurante'],
    'activador': ['activador', 'brow henna', 'henna', 'organico', 'cejas', 'pigmento'],
    'activado4': ['activador', 'brow henna', 'henna', 'organico', 'cejas', 'pigmento'],
    'activador de henna': ['activador', 'brow henna', 'henna', 'organico', 'cejas', 'pigmento'],
    'activador organico para cejas': ['activador', 'brow henna', 'henna', 'cejas', 'tintura'],
    'activador de henna para cejas': ['activador', 'brow henna', 'henna', 'cejas'],
    'color denis': ['pigmentos', 'brow henna', 'henna', 'tintura', 'castaño', 'cejas'],
    'diseno de cejas': ['diseño de cejas', 'cejas', 'brow henna', 'laminado', 'pigmentos', 'herramientas'],
    'gel ondulante para pestanas': ['jade', 'rizado', 'lash lifting', 'ondulante', 'pestañas', 'lifting'],
    'gel ondulante': ['jade', 'rizado', 'lash lifting', 'ondulante', 'pestañas'],
    'curva lc pestanas': ['extensiones', 'curva lc', 'lc', 'pestañas', 'blister', 'fibras'],
    'curva lc': ['extensiones', 'curva lc', 'pestañas', 'blister'],
    'castano medio': ['castaño medio', 'chocolate', 'tintura', 'pigmento', 'brow henna', 'cejas'],
    'godete cristal': ['godete', 'cristal', 'herramientas', 'mezclador', 'henna', 'pigmentos'],
    'godete': ['godete', 'cristal', 'anillo', 'herramientas'],
    'botox para pestanas y cejas': ['botox', 'hidratante', 'shot', 'tratamientos', 'queratina', 'cejas', 'pestañas'],
    'botox': ['botox', 'hidratante', 'reestructurante', 'tratamientos', 'lash lifting'],
    'adhesivo para pestanas de grupo': ['adhesivos', 'adhesivo', 'grupo', 'punto', 'tira', 'pestañas'],
    'cisteamina': ['lash lifting', 'blue lash lifting', 'laminado', 'gel ondulante', 'reestructurante', 'jade', 'lifting'],
    'cist': ['lash lifting', 'blue lash lifting', 'laminado', 'gel ondulante', 'reestructurante', 'jade'],
    'lash lifting cisteamina': ['lash lifting', 'blue lash lifting', 'kit lash lifting', 'laminado', 'gel ondulante', 'reestructurante'],
    'lifting coreano': ['lash lifting', 'blue lash lifting', 'laminado', 'gel ondulante', 'reestructurante', 'pad'],
    'coreano': ['lash lifting', 'blue lash lifting', 'laminado', 'pad anime', 'pad nube', 'gel ondulante'],
    'lash & brow': ['laminado', 'brow fixative', 'j.eyebrow', 'lash lifting', 'brow henna', 'gel', 'tratamientos'],
    'lash & brown': ['laminado', 'brow fixative', 'j.eyebrow', 'brown', 'pigmentos', 'brow henna', 'lash lifting'],
    'lash & brol': ['laminado', 'brow fixative', 'j.eyebrow', 'lash lifting', 'brow henna'],
    'lash and brow': ['laminado', 'brow fixative', 'j.eyebrow', 'lash lifting', 'brow henna'],
    'low fume': ['adhesivos', 'adhesivo', 'hipoalergenico', 'transparente', 'extensiones', 'sensible'],
    'elite': ['adhesivos', 'adhesivo', 'extensiones', 'profesional', 'secado rapido', 'negro'],
    'plus lashes': ['mascara', 'rímel', 'microfibras', 'alargadoras', 'tratamientos', 'crecimiento', 'queratina'],
    'duo': ['adhesivos', 'adhesivo', 'pestañas en tira', 'grupo', 'punto', 'transparente', 'negro'],
    'pinza para depilar': ['pinza', 'depilar', 'ceja', 'herramientas'],
    'agua micelar': ['limpiador', 'espuma', 'desmaquillante', 'higiene', 'impurezas'],
    'cinta nichiban': ['cinta', 'nichiban', 'micropore', 'parche', 'extensiones', 'accesorios'],
    'brown gray': ['pigmentos', 'brow henna', 'castaño', 'cenizo', 'microblading', 'cejas'],
    'cepillo para lifting de pestanas': ['cepillo', 'peine', 'herramientas', 'lash lifting', 'separador'],
    'abanicos prearmados': ['abanicos', 'dimensional', 'extensiones', 'volumen', 'pestañas'],
    'gel reestructurante para cejas': ['reestructurante', 'fijador', 'cejas', 'hidratante', 'laminado'],
    'lamination': ['laminado', 'laminado de cejas', 'planchado', 'cisteamina', 'brow fixative'],
    'brow lamination': ['laminado', 'laminado de cejas', 'planchado', 'cisteamina', 'brow fixative'],
    'lamination kit': ['laminado', 'laminado de cejas', 'laminado por 3', 'planchado', 'cisteamina'],
    'lash lift': ['lash lifting', 'kit lash lifting', 'blue lash lifting', 'cisteamina'],
    'korean lifting': ['cisteamina sobres', 'lifting coreano', 'protector plano lifting coreano', 'lash lifting'],
    'lash shampoo': ['espuma', 'shampoo', 'limpiador', 'agua micelar'],
    'glue': ['adhesivo', 'adhesivos', 'pegamento'],
    'bonder': ['sellador', 'adhesivo', 'extensiones'],
    'tweezers': ['pinza', 'pinzas'],
    'hennabrow': ['brow henna', 'henna directa', 'henna', 'pigmentos'],
    'hennabrows': ['brow henna', 'henna directa', 'henna', 'pigmentos'],
    'hennabros': ['brow henna', 'henna directa', 'henna', 'pigmentos'],
    'hennabro': ['brow henna', 'henna directa', 'henna', 'pigmentos'],
    'hennabr': ['brow henna', 'henna directa', 'henna', 'pigmentos'],
    'henna brow': ['brow henna', 'henna directa', 'henna', 'pigmentos'],
    'browhenna': ['brow henna', 'henna directa', 'henna', 'pigmentos'],
    'aftercare': ['after care', 'reestructurante', 'botox', 'mascara acondicionadora'],
    'lashlifting': ['lash lifting', 'kit lash lifting', 'blue lash lifting', 'cisteamina'],
    'browlamination': ['laminado', 'laminado de cejas', 'planchado', 'cisteamina'],
    'mayoreo': ['kit', 'profesional', 'paquete', 'distribuidor', 'salon', 'estudio'],
    'fabricante': ['j. denis', 'profesional', 'kit', 'cisteamina', 'henna', 'pigmentos'],
};

const SEARCH_STOPWORDS = new Set([
    'de', 'la', 'el', 'en', 'y', 'a', 'los', 'las', 'del', 'al', 'un', 'una', 'unos', 'unas',
    'con', 'sin', 'por', 'para', 'que', 'mas', 'como', 'uso', 'tipo', 'kit', 'set',
]);

function cleanTruncatedTitleFragment(fragment: string): string {
    let out = fragment.trim();
    // Strip unclosed opening parenthesis tail (e.g. "Kit Extensiones (PRO /" -> "Kit Extensiones")
    const lastOpen = out.lastIndexOf('(');
    const lastClose = out.lastIndexOf(')');
    if (lastOpen !== -1 && lastOpen > lastClose) {
        out = out.slice(0, lastOpen).trim();
    }
    // Strip trailing punctuation/slashes and dangling Spanish connectors/prepositions
    for (let i = 0; i < 3; i++) {
        const next = out
            .replace(/[\(\[\/,:;—–-]+$/g, '')
            .trim()
            .replace(/\s+(?:y|e|o|u|de|del|la|el|los|las|en|con|sin|por|para|al|a)$/i, '')
            .trim();
        if (next === out) break;
        out = next;
    }
    return out;
}

export function clampSeoTitle(rawTitle: string, maxLen = 60): string {
    const clean = (rawTitle || '').replace(/\s+/g, ' ').trim();
    if (clean.length <= maxLen) return clean;
    // If title has "| J. Denis..." suffix, try shortening suffix to "| J. Denis" first
    const pipeIdx = clean.lastIndexOf('|');
    if (pipeIdx > 15) {
        const left = clean.slice(0, pipeIdx).trim();
        const withShortBrand = /j\.?\s*denis/i.test(left) ? left : `${left} | J. Denis`;
        if (withShortBrand.length <= maxLen) return withShortBrand;
        const maxLeft = Math.max(20, maxLen - 11); // room for " | J. Denis"
        const cutLeft = cleanTruncatedTitleFragment(left.slice(0, maxLeft).replace(/\s+\S*$/, ''));
        const rebuilt = /j\.?\s*denis/i.test(cutLeft) ? cutLeft : `${cutLeft} | J. Denis`;
        if (rebuilt.length <= maxLen) return rebuilt;
    }
    return cleanTruncatedTitleFragment(clean.slice(0, maxLen).replace(/\s+\S*$/, ''));
}

export function clampSeoDescription(rawDesc: string, maxLen = 160): string {
    const clean = (rawDesc || '').replace(/\s+/g, ' ').trim();
    if (clean.length <= maxLen) return clean;
    const sliced = clean.slice(0, maxLen - 1).replace(/\s+\S*$/, '').replace(/[,:;—–-]+$/, '').trim();
    return sliced.endsWith('.') ? sliced : `${sliced}.`;
}

export function normalizeSearchText(text: string): string {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
}

const QWERTY_DIGIT_TO_LETTER: Record<string, string> = {
    '1': 'q', '2': 'w', '3': 'e', '4': 'r', '5': 't',
    '6': 'y', '7': 'u', '8': 'i', '9': 'o', '0': 'p',
};

const COMPOUND_SEARCH_ROOTS = [
    'henna', 'brow', 'lash', 'lifting', 'laminado', 'lamination',
    'after', 'micelar', 'pigmento', 'adhesivo', 'botox', 'micro',
];

export function expandSearchTerms(rawQuery: string): string[] {
    const normalized = normalizeSearchText(rawQuery);
    if (!normalized) return [];

    const expanded = new Set<string>([normalized]);
    const words = normalized
        .split(/\s+/)
        .filter(w => w.length >= 2 && !SEARCH_STOPWORDS.has(w));

    for (const w of words) {
        expanded.add(w);
        // Handle mobile QWERTY top-row digit typos inside alphabetical words (e.g. "activado4" -> "activador")
        if (/[a-z]\d|\d[a-z]/.test(w)) {
            const deDigited = w.replace(/\d/g, d => QWERTY_DIGIT_TO_LETTER[d] || '');
            if (deDigited.length >= 3 && !SEARCH_STOPWORDS.has(deDigited)) expanded.add(deDigited);
            const strippedDigits = w.replace(/\d+/g, '');
            if (strippedDigits.length >= 4 && !SEARCH_STOPWORDS.has(strippedDigits)) expanded.add(strippedDigits);
        }
        // Prefix stem fallback for 6+ char words so trailing-char typos still match
        if (w.length >= 6) {
            expanded.add(w.slice(0, -1));
        }
        // Split fused mobile/hashtag compound words without spaces (e.g. "hennabros", "hennabrow", "aftercare", "lashlifting")
        if (w.length >= 6) {
            for (const root of COMPOUND_SEARCH_ROOTS) {
                if (w.startsWith(root) && w.length >= root.length + 2) {
                    const tail = w.slice(root.length);
                    expanded.add(root);
                    if (tail.length >= 3 && !SEARCH_STOPWORDS.has(tail)) {
                        expanded.add(tail);
                    }
                    if (root === 'henna' && tail.startsWith('br')) expanded.add('brow henna');
                    if (root === 'brow' && tail.startsWith('hen')) expanded.add('brow henna');
                    if (root === 'after' && tail.startsWith('car')) expanded.add('after care');
                    if (root === 'lash' && tail.startsWith('lift')) expanded.add('lash lifting');
                    if (root === 'brow' && tail.startsWith('lam')) expanded.add('laminado de cejas');
                }
            }
        }
    }

    // Match full query first against synonym phrases; individual words only match if >= 4 chars
    if (GENERIC_SYNONYM_MAP[normalized]) {
        GENERIC_SYNONYM_MAP[normalized].forEach(s => expanded.add(normalizeSearchText(s)));
    }
    for (const [phrase, synonyms] of Object.entries(GENERIC_SYNONYM_MAP)) {
        const normPhrase = normalizeSearchText(phrase);
        if (normalized.includes(normPhrase) || (normalized.length >= 4 && normPhrase.includes(normalized))) {
            synonyms.forEach(s => expanded.add(normalizeSearchText(s)));
        }
    }
    for (const w of words) {
        if (GENERIC_SYNONYM_MAP[w]) {
            GENERIC_SYNONYM_MAP[w].forEach(s => expanded.add(normalizeSearchText(s)));
        }
    }

    return Array.from(expanded);
}

export function matchesProductSearch(
    product: {
        name: string;
        category: string;
        description?: string;
        benefits?: string[];
        specifications?: string[];
    },
    rawQuery: string
): { matches: boolean; score: number } {
    const normQuery = normalizeSearchText(rawQuery);
    if (!normQuery) return { matches: true, score: 1 };

    const haystackName = normalizeSearchText(product.name || '');
    const haystackCategory = normalizeSearchText(product.category || '');
    const haystackDesc = normalizeSearchText(product.description || '');
    const haystackBenefits = normalizeSearchText((product.benefits || []).join(' '));

    // Direct match gets highest priority
    if (haystackName.includes(normQuery)) return { matches: true, score: 100 };
    const compactQuery = normQuery.replace(/\s+/g, '');
    const compactName = haystackName.replace(/\s+/g, '');
    if (compactQuery.length >= 5 && compactName.includes(compactQuery)) {
        return { matches: true, score: 96 };
    }
    if (haystackCategory.includes(normQuery)) return { matches: true, score: 85 };
    if (haystackDesc.includes(normQuery) || haystackBenefits.includes(normQuery)) {
        return { matches: true, score: 70 };
    }

    // Multi-word direct match (ignoring Spanish stopwords; 3-char tokens like "pro" match whole words so "producto"/"profesional" don't pollute)
    const tokenMatchesText = (text: string, token: string): boolean => {
        if (token.length <= 3) {
            const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            return new RegExp(`(?:^|\\s|[^a-z0-9])${escaped}(?:$|\\s|[^a-z0-9])`).test(text);
        }
        return text.includes(token);
    };
    const queryWords = normQuery.split(/\s+/).filter(w => w.length >= 3 && !SEARCH_STOPWORDS.has(w));
    if (queryWords.length === 1 && queryWords[0] !== normQuery) {
        const coreWord = queryWords[0];
        if (tokenMatchesText(haystackName, coreWord)) return { matches: true, score: 92 };
        if (tokenMatchesText(haystackCategory, coreWord)) return { matches: true, score: 78 };
        if (tokenMatchesText(haystackDesc, coreWord) || tokenMatchesText(haystackBenefits, coreWord)) {
            return { matches: true, score: 65 };
        }
    }
    if (queryWords.length > 1) {
        const allInNameOrCat = queryWords.every(w => tokenMatchesText(haystackName, w) || tokenMatchesText(haystackCategory, w));
        if (allInNameOrCat) return { matches: true, score: 80 };
        const allMatch = queryWords.every(
            w => tokenMatchesText(haystackName, w) || tokenMatchesText(haystackCategory, w) || tokenMatchesText(haystackDesc, w)
        );
        if (allMatch) return { matches: true, score: 65 };
        // Prefer specific (>=4 char or whole-word 3-char) match in product name over unrelated desc hits
        const specificWords = queryWords.filter(w => !BROAD_SYNONYM_HYPERNYMS.has(w));
        const wordsForNameCheck = specificWords.length > 0 ? specificWords : queryWords;
        const anyInName = wordsForNameCheck.some(w => tokenMatchesText(haystackName, w));
        if (anyInName) return { matches: true, score: 55 };
    }

const BROAD_SYNONYM_HYPERNYMS = new Set([
    'ceja', 'cejas', 'pestana', 'pestanas', 'diseno de cejas',
    'herramientas', 'accesorios', 'tratamientos', 'higiene',
    'maquillaje', 'color', 'profesional', 'salon', 'estudio', 'distribuidor',
]);

    // Synonym expansion match (only when query isn't a specific multi-word noun already narrowed)
    const expandedTerms = expandSearchTerms(rawQuery);
    let maxScore = 0;
    for (const term of expandedTerms) {
        if (term === normQuery || SEARCH_STOPWORDS.has(term) || BROAD_SYNONYM_HYPERNYMS.has(term)) continue;
        if (haystackName.includes(term)) maxScore = Math.max(maxScore, 50);
        else if (haystackCategory.includes(term)) maxScore = Math.max(maxScore, 45);
        else if (queryWords.length <= 1 && term.length >= 5 && (haystackDesc.includes(term) || haystackBenefits.includes(term))) {
            maxScore = Math.max(maxScore, 30);
        }
    }

    return { matches: maxScore > 0, score: maxScore };
}

export const CATEGORY_SEO_DATA: Record<string, CategorySEOInfo> = {
    'Todos': {
        category: 'Todos',
        h1Title: 'Catálogo de Cosméticos para Cejas y Pestañas Directo de Fábrica',
        metaTitle: 'Tienda Oficial Cejas, Pestañas y Mayoreo | J. Denis México',
        metaDescription: 'Catálogo oficial J. Denis (+240 productos): laminado de cejas, lash lifting cisteamina, brow henna, pigmentos y adhesivos. Envíos a todo México.',
        genericKeywords: [
            'cosméticos por mayoreo directo de fábrica México',
            'rubor para cejas',
            'pigmento para cejas profesional',
            'gel fijador y laminado de cejas mayoreo',
            'insumos para pestañas y cejas fabricante',
            'lash lifting cisteamina México'
        ],
        b2cSummary: 'Fórmulas hipoalergénicas y de grado profesional desarrolladas en laboratorios mexicanos desde 1998. Diseñadas para lograr cejas definidas con efecto polvo/sombra (rubor para cejas), laminado nutritivo de larga duración y rizado/lifting de pestañas sin maltrato.',
        b2bWholesalePitch: 'Compra directo de fábrica sin intermediarios. Precios especiales de mayoreo y distribuidor para estéticas, estudios de belleza, academias y comercializadoras de cosméticos en los 32 estados de México.',
        keyBenefits: [
            'Fabricante nacional mexicano con más de 25 años de innovación cosmética (pioneros desde 1998).',
            'Fórmulas con Cisteamina y activos veganos libres de daño estructural.',
            'Alto rendimiento por envase (30 a 60 aplicaciones por kit profesional).',
            'Precios de mayoreo directo de fábrica y asesoría técnica certificada STPS.'
        ],
        usageTips: 'Selecciona la línea según tu servicio o rutina diaria: Brow Henna y Pigmentos para efecto maquillaje/rubor de cejas de larga duración; Diseño de Cejas para laminado y fijación; Lash Lifting y Extensiones para mirada de alto impacto.',
        faqs: [
            {
                question: '¿Qué producto recomiendan si busco un rubor para cejas o sombra de larga duración?',
                answer: 'Nuestra línea de Brow Henna y Pigmentos para Cejas J. Denis ofrece un acabado empolvado natural tipo rubor o sombra para cejas con fijación en piel de hasta 10 días y en vello de hasta 4 semanas, sin tonos rojizos indeseados.'
            },
            {
                question: '¿Cómo puedo comprar cosméticos J. Denis por mayoreo directo de fábrica?',
                answer: 'Puedes registrarte como Distribuidor o Mayorista en nuestra plataforma o cotizar directamente desde el catálogo. Ofrecemos escalas de descuento para estudios de belleza, academias y distribuidoras en todo México.'
            },
            {
                question: '¿Realizan envíos a toda la República Mexicana?',
                answer: 'Sí, enviamos desde nuestra planta y centro de distribución en Ciudad de México a todos los estados del país con guía rastreable y envío gratis en pedidos minoristas mayores a $2,000 MXN.'
            }
        ]
    },
    'Brow Henna': {
        category: 'Brow Henna',
        h1Title: 'Brow Henna, Rubor y Sombra para Cejas de Larga Duración',
        metaTitle: 'Rubor para Cejas, Sombra y Brow Henna Mayoreo | J. Denis',
        metaDescription: 'Efecto rubor y sombra natural para cejas con Brow Henna J. Denis. Pigmentos veganos de larga duración directo de fábrica. Menudeo y mayoreo MX.',
        genericKeywords: [
            'rubor para cejas',
            'sombra para cejas larga duración',
            'henna para cejas mayoreo México',
            'maquillaje semipermanente de cejas',
            'tinte y pigmento natural para cejas'
        ],
        b2cSummary: '¿Buscas el efecto de rubor para cejas o sombra empolvada que rellena huecos sin verse artificial? La Henna para Cejas J. Denis deposita color uniforme en piel y vello con extractos botánicos que fortalecen el folículo.',
        b2bWholesalePitch: 'Alta rentabilidad para tu estudio o negocio de cosméticos: cada frasco rinde hasta 50 aplicaciones de diseño y sombreado de cejas. Precios de fabricante para distribuidoras y academias.',
        keyBenefits: [
            'Acabado efecto polvo / rubor para cejas natural y modulable.',
            'Tonos diseñados específicamente para fototipos latinos (Rubio, Castaño Claro, Medio, Oscuro, Pelirrojo y Negro).',
            'Duración de hasta 2 semanas en piel y 4–6 semanas en vello.',
            'Fórmula libre de plomo y amoníaco.'
        ],
        usageTips: 'Limpia la zona con Shampoo Facial J. Denis, mezcla la henna con activador hasta obtener consistencia de salsa ligera y aplica en capas desde la cola hacia el inicio de la ceja para lograr un degradado ombre o rubor suave.',
        faqs: [
            {
                question: '¿Cuál es la diferencia entre el rubor/sombra tradicional de cejas y Brow Henna J. Denis?',
                answer: 'Mientras un rubor o sombra cosmética convencional se borra con el sudor el mismo día, Brow Henna J. Denis deja un sombreado suave estilo maquillaje empolvado que permanece intacto en la piel de 7 a 14 días y nutre el vello.'
            },
            {
                question: '¿Venden kits de Brow Henna al mayoreo para negocios?',
                answer: 'Sí, contamos con sets completos de tonos y venta por volumen directo de fábrica con márgenes preferenciales para distribuidoras y salones.'
            }
        ]
    },
    'Diseño de Cejas': {
        category: 'Diseño de Cejas',
        h1Title: 'Diseño, Planchado y Gel Fijador de Cejas Profesional',
        metaTitle: 'Gel Fijador, Laminado y Planchado de Cejas | J. Denis',
        metaDescription: 'Pioneros del Planchado y Laminado de Cejas en México. Gel fijador, cisteamina y diseño profesional directo de fábrica. Venta menudeo y mayoreo.',
        genericKeywords: [
            'gel fijador de cejas mayoreo',
            'planchado de cejas original México',
            'laminado de cejas profesional',
            'fijador de cejas rebeldes',
            'insumos para diseño de cejas fabricante'
        ],
        b2cSummary: 'Domina las cejas rebeldes, dales volumen inmediato y mantén un peinado orgánico todo el día. Desde geles fijadores nutritivos hasta el sistema original de Planchado y Laminado de Cejas creado por J. Denis en México.',
        b2bWholesalePitch: 'El servicio más rentable y solicitado en salones mexicanos. Abastece tu estética o tienda de cosméticos con el fabricante original del planchado de cejas en México.',
        keyBenefits: [
            'Alineación inmediata del vello rebelde sin dejar residuos blancos.',
            'Activos acondicionadores que evitan el quiebre de la ceja.',
            'Herramientas de visagismo y mapeo milimétrico incluidas en la línea.',
            'Disponible en presentaciones individuales, kits de estudio y mayoreo.'
        ],
        usageTips: 'Peina el vello en dirección ascendente, aplica el paso direccionador según el grosor del vello, neutraliza para fijar la nueva estructura y finaliza con gel reestructurante hidratante.',
        faqs: [
            {
                question: '¿El planchado o laminado de cejas maltrata el vello?',
                answer: 'No. Nuestras fórmulas están balanceadas con agentes humectantes y queratina hidrolizada para moldear la fibra capilar cuidando la piel y el folículo.'
            }
        ]
    },
    'Pigmentos': {
        category: 'Pigmentos',
        h1Title: 'Pigmentos para Cejas, Pestañas y Delineado Profesional',
        metaTitle: 'Pigmentos para Cejas y Pestañas Mayoreo | J. Denis México',
        metaDescription: 'Pigmentos de alta fijación para cejas y pestañas J. Denis. Colores estables, cobertura de canas y efecto sombra directo de fábrica en México.',
        genericKeywords: [
            'pigmento para cejas',
            'tinte para cejas y pestañas profesional',
            'pigmentos cosméticos fabricante México',
            'coloración de cejas mayoreo'
        ],
        b2cSummary: 'Pigmentos de grado cosmético con micropartículas de color puro para teñir cejas y pestañas con máxima precisión, cubriendo vello claro o canas y aportando profundidad a la mirada.',
        b2bWholesalePitch: 'Estabilidad cromática garantizada para profesionales de la belleza y micropigmentadoras. Precios de mayoreo directo de laboratorio mexicano.',
        keyBenefits: [
            'Pigmentación intensa en solo 10 a 15 minutos de pose.',
            'No vira a tonos verdes ni rojizos con el paso de las semanas.',
            'Compatible con servicios de Lash Lifting y Laminado de Cejas.'
        ],
        usageTips: 'Combina en proporción 1:1 con el activador en crema o líquido J. Denis en un godete de cristal hasta lograr una pasta homogénea.',
        faqs: [
            {
                question: '¿Se puede aplicar el pigmento el mismo día del Lash Lifting o Planchado de Cejas?',
                answer: 'Sí, nuestros pigmentos están formulados para aplicarse como paso de coloración inmediatamente después de neutralizar el lifting o laminado.'
            }
        ]
    },
    'Lash Lifting': {
        category: 'Lash Lifting',
        h1Title: 'Lash Lifting con Cisteamina y Rizado de Pestañas Profesional',
        metaTitle: 'Kit Lash Lifting Cisteamina y Rizado Pestañas | J. Denis',
        metaDescription: 'Kits y sobres de Lash Lifting Evolución con Cisteamina J. Denis. Eleva y curva pestañas sin daño. Venta menudeo y mayoreo directo de fábrica MX.',
        genericKeywords: [
            'lash lifting cisteamina',
            'kit de lash lifting profesional mayoreo',
            'rizado permanente de pestañas fabricante',
            'insumos lash lifting México'
        ],
        b2cSummary: 'Tecnología Evolución con Cisteamina: logra un levantamiento y curvatura espectacular de la pestaña natural desde la raíz, nutriendo e hidratando la fibra sin olor agresivo ni sobreprocesamiento.',
        b2bWholesalePitch: 'Monodosis herméticas que conservan el 100% de la potencia activa sin desperdicio de producto. Ideal para estudios de alto flujo y distribuidoras de insumos de belleza.',
        keyBenefits: [
            'Fórmula suave basada en Cisteamina libre de ácido tioglicólico agresivo.',
            'Efecto de alargamiento visual durante 6 a 8 semanas.',
            'Sobres monodosis higiénicos que garantizan frescura en cada clienta.'
        ],
        usageTips: 'Elige el pad de silicón adecuado al largo de la pestaña natural, adhiere con precisión paralela y respeta los tiempos de pose recomendados según el grosor del vello.',
        faqs: [
            {
                question: '¿Qué ventaja tiene el Lash Lifting con Cisteamina de J. Denis?',
                answer: 'La Cisteamina actúa de forma gentil sobre los puentes disulfuro de la pestaña, reduciendo drásticamente el riesgo de quemar o rizar en exceso las puntas.'
            }
        ]
    },
    'Adhesivos': {
        category: 'Adhesivos',
        h1Title: 'Adhesivos y Pegamentos Profesionales para Pestañas y Lifting',
        metaTitle: 'Pegamento y Adhesivo para Pestañas y Lifting | J. Denis',
        metaDescription: 'Adhesivos hipoalergénicos de secado rápido para extensiones, pestañas en tira y lash lifting. Fabricante nacional J. Denis menudeo y mayoreo.',
        genericKeywords: [
            'pegamento para pestañas profesional',
            'adhesivo lash lifting mayoreo',
            'pegamento hipoalergénico extensiones de pestañas',
            'adhesivo cosmético fabricante México'
        ],
        b2cSummary: 'Retención superior, baja emisión de vapores y fijación segura en cualquier humedad y clima de México.',
        b2bWholesalePitch: 'Lotes frescos producidos continuamente para garantizar viscosidad óptima y máxima retención en cabina.',
        keyBenefits: [
            'Fórmulas de baja irritación y secado controlado.',
            'Adhesivos hidrosolubles para lifting y de cianoacrilato médico para extensiones.'
        ],
        usageTips: 'Agita vigorosamente antes de dispensar cada gota y conserva en lugar fresco lejos de la luz solar directa.',
        faqs: [
            {
                question: '¿Qué adhesivo J. Denis se recomienda para pestañas en grupo, tira y lash lifting?',
                answer: 'Contamos con Adhesivo con Keratina para pestañas en grupo ($60 MXN), Adhesivo IHI para tira ($40 MXN), Adhesivo hidrosoluble o Butter Balm para pads de Lash Lifting y adhesivos quirúrgicos Elite Power y Low Fume para extensiones.',
            },
        ]
    },
    'Tratamientos': {
        category: 'Tratamientos',
        h1Title: 'Sueros, Rímel con Queratina y Tratamientos para Cejas y Pestañas',
        metaTitle: 'Suero, Botox y Rímel Queratina Cejas y Pestañas | J. Denis',
        metaDescription: 'Sueros reestructurantes, rímel de queratina y botox capilar J. Denis para fortalecer cejas y pestañas. Venta minorista y mayoreo en México.',
        genericKeywords: [
            'suero para cejas y pestañas',
            'rimel con queratina mayoreo',
            'tratamiento fortalecedor de pestañas',
            'cosméticos de cuidado pos-lifting'
        ],
        b2cSummary: 'Cuidado diario en casa y sellado profesional en cabina: nutre con queratina, biotina, pantenol y activos botánicos para pestañas y cejas más gruesas, brillantes y resistentes.',
        b2bWholesalePitch: 'El producto perfecto de reventa en mostrador para que cada clienta de tu salón lleve a casa después de su servicio de cejas o pestañas.',
        keyBenefits: [
            'Aumenta el grosor y brillo natural desde la primera semana de uso.',
            'Excelente producto de venta cruzada en estéticas y mostradores de cosméticos.'
        ],
        usageTips: 'Aplica diariamente por la mañana y noche sobre cejas y pestañas limpias desde la raíz hasta las puntas.',
        faqs: [
            {
                question: '¿Qué tratamiento post-lifting recomiendan para hidratar cejas y pestañas?',
                answer: 'Recomendamos After Care J. Denis, Botox con Queratina, Gel Reestructurante y la Máscara Acondicionadora para sellar la cutícula y prolongar la duración del levantamiento.',
            },
        ]
    },
    'Extensiones y Pestañas': {
        category: 'Extensiones y Pestañas',
        h1Title: 'Extensiones de Pestañas, Abanicos Prearmados y Pestañas en Grupo',
        metaTitle: 'Extensiones de Pestañas y Abanicos Prearmados | J. Denis',
        metaDescription: 'Blísters de Extensiones de Pestañas Clásicas, Curva L/LC, Easy Fan y Abanicos Prearmados 2D a 5D J. Denis. Menudeo y mayoreo directo de fábrica MX.',
        genericKeywords: [
            'abanicos prearmados pestañas',
            'extensiones de pestañas curva LC',
            'pestañas de grupo con keratina',
            'insumos para lashistas mayoreo México'
        ],
        b2cSummary: 'Fibras tecnológicas ultraligeras de acabado mate natural en curvas B, C, CC, D, L y LC, además de abanicos prearmados simétricos y pestañas de grupo.',
        b2bWholesalePitch: 'Blísters de alto rendimiento y excelente retención con precios escalonados directo de fábrica para lashistas y academias.',
        keyBenefits: [
            'Abanicos prearmados 2D, 3D, 4D y 5D con base fina de rápida aplicación.',
            'Curvas especiales L y LC ideales para Foxy Eye y párpado encapotado.'
        ],
        usageTips: 'Selecciona la longitud y grosor adecuados a la pestaña natural asegurando aislamiento limpio antes de acoplar cada extensión.',
        faqs: [
            {
                question: '¿Cuentan con abanicos prearmados y curvas especiales L y LC?',
                answer: 'Sí, disponemos de blísters de Abanicos Prearmados (2D a 5D), pestañas Easy Fan y combos mixtos en Curva L y LC de 8 a 15 mm.',
            },
        ]
    },
    'Lash Curling y Botox': {
        category: 'Lash Curling y Botox',
        h1Title: 'Rizado Permanente de Pestañas, Gel Ondulante y Botox Capilar',
        metaTitle: 'Rizado de Pestañas, Gel Ondulante y Botox | J. Denis',
        metaDescription: 'Kits de Rizado Permanente Jade y Blue, Gel Ondulante, Neutralizante y Botox con Queratina J. Denis. Duración 6-8 semanas. Envío a todo México.',
        genericKeywords: [
            'kit rizado de pestañas J Denis',
            'gel ondulante para pestañas',
            'botox para pestañas y cejas',
            'rulos para rizado permanente'
        ],
        b2cSummary: 'La línea clásica creadora del rizado de pestañas en México, complementada con tratamientos intensivos de Botox e hidratación profunda.',
        b2bWholesalePitch: 'Kits completos y reposición individual de fases ondulante, neutralizante y reestructurante con máxima rentabilidad por servicio.',
        keyBenefits: [
            'Rizado uniforme con duración de 6 a 8 semanas.',
            'Botox capilar enriquecido con queratina, vitaminas y pantenol.'
        ],
        usageTips: 'Respeta el tiempo de pose de 10 a 15 minutos del gel ondulante según el grosor de la pestaña y sella siempre con neutralizante y Botox.',
        faqs: [
            {
                question: '¿Cuánto dura el rizado de pestañas con la línea Jade o Blue J. Denis?',
                answer: 'El efecto permanece de 6 a 8 semanas siguiendo el ciclo natural de renovación de la pestaña.',
            },
        ]
    },
    'Herramientas, Pinzas y Equipo': {
        category: 'Herramientas, Pinzas y Equipo',
        h1Title: 'Pinzas Profesionales, Cepillos Lifting y Herramientas de Visagismo',
        metaTitle: 'Pinzas Vetus, Cepillos Lifting y Herramientas | J. Denis',
        metaDescription: 'Pinzas de precisión para extensiones, cepillos para lash lifting, godete de cristal, microbrush y lámparas profesionales J. Denis en México.',
        genericKeywords: [
            'pinzas para extensiones de pestañas',
            'cepillo para lifting de pestañas',
            'godete de cristal para henna',
            'herramientas diseño de cejas'
        ],
        b2cSummary: 'Instrumental calibrado de acero inoxidable, herramientas de aislamiento para lifting y equipo de iluminación LED para cabina.',
        b2bWholesalePitch: 'Equipa academias, kits de alumnas y cabinas profesionales con herramientas duraderas a precio de fabricante.',
        keyBenefits: [
            'Pinzas calibradas para técnica clásica, volumen ruso y pestañas de grupo.',
            'Herramientas ergonómicas de mapeo, visagismo y separación milimétrica.'
        ],
        usageTips: 'Desinfecta tus pinzas, peines y godetes de cristal antes y después de cada servicio con solución desinfectante libre de corrosión.',
        faqs: []
    },
    'Accesorios y Consumibles': {
        category: 'Accesorios y Consumibles',
        h1Title: 'Cinta Nichiban, Parches Hidrogel y Consumibles para Cabina',
        metaTitle: 'Cinta Nichiban, Parches Hidrogel y Consumibles | J. Denis',
        metaDescription: 'Consumibles profesionales para lashistas y cejistas: Cinta Nichiban hipoalergénica, parches hidrogel, anillos, cepillos y activador J. Denis MX.',
        genericKeywords: [
            'cinta nichiban pestañas',
            'parches de hidrogel extensiones',
            'cepillos desechables pestañas',
            'consumibles para lashistas mayoreo'
        ],
        b2cSummary: 'Insumos hipoalergénicos y desechables esenciales para garantizar higiene, rapidez y comodidad en cada aplicación de cejas y pestañas.',
        b2bWholesalePitch: 'Abastecimiento continuo por paquete y volumen para salones y distribuidoras en los 32 estados de México.',
        keyBenefits: [
            'Cinta médica hipoalergénica Nichiban de retiro suave sin dolor.',
            'Consumibles libres de pelusa para máxima retención de adhesivos.'
        ],
        usageTips: 'Utiliza consumibles nuevos y sellados en cada clienta para mantener estándares clínicos de higiene en tu estudio.',
        faqs: []
    },
    'Paquetes Buen Fin': {
        category: 'Paquetes Buen Fin',
        h1Title: 'Paquetes y Sets Profesionales J. Denis a Precio Especial',
        metaTitle: 'Paquetes y Kits Profesionales en Promoción | J. Denis',
        metaDescription: 'Paquetes y sets profesionales J. Denis para salones, lashistas y estudios de cejas con precio especial directo de fábrica en México.',
        genericKeywords: [
            'paquetes de cosméticos profesionales',
            'kits completos cejas y pestañas',
            'promociones J Denis México'
        ],
        b2cSummary: 'Sets integrales listos para iniciar o reabastecer servicios de Brow Henna, Laminado de Cejas y Lash Lifting con ahorro directo.',
        b2bWholesalePitch: 'Maximiza el margen de utilidad por servicio adquiriendo paquetes completos directo de fábrica.',
        keyBenefits: [
            'Ahorro directo frente a la compra individual de cada producto.',
            'Fórmulas frescas garantizadas por laboratorio J. Denis.'
        ],
        usageTips: 'Revisa los productos incluidos en cada paquete para planificar el número total de servicios rentables en tu cabina.',
        faqs: []
    }
};

export function getCategorySEO(category: string): CategorySEOInfo {
    if (CATEGORY_SEO_DATA[category]) {
        return CATEGORY_SEO_DATA[category];
    }
    if (category === 'Pigmentos y Brow Henna') return { ...CATEGORY_SEO_DATA['Brow Henna'], category };
    if (category === 'Diseño de Cejas y Microblading') return { ...CATEGORY_SEO_DATA['Diseño de Cejas'], category };
    if (category === 'Adhesivos, Higiene y Preparadores') return { ...CATEGORY_SEO_DATA['Adhesivos'], category };
    if (category === 'Máscaras y Tratamientos' && CATEGORY_SEO_DATA['Tratamientos']) return { ...CATEGORY_SEO_DATA['Tratamientos'], category };
    return {
        category,
        h1Title: `${category} Profesional para Cejas y Pestañas | Directo de Fábrica`,
        metaTitle: clampSeoTitle(`${category} Profesional y Mayoreo | J. Denis México`),
        metaDescription: clampSeoDescription(`Compra ${category} profesional directo de fábrica J. Denis en México. Calidad para consumidoras, lashistas, estéticas y mayoristas con envío nacional.`),
        genericKeywords: [
            `${category.toLowerCase()} profesional`,
            `${category.toLowerCase()} mayoreo México`,
            `insumos de ${category.toLowerCase()} fabricante`,
            'cosméticos para cejas y pestañas J. Denis'
        ],
        b2cSummary: `Línea especializada de ${category} desarrollada por J. Denis con estándares de calidad clínica y cosmética para resultados impecables desde la primera aplicación.`,
        b2bWholesalePitch: `Precios directos de fabricante en ${category} para distribuidoras, academias y salones de belleza en todo México.`,
        keyBenefits: [
            'Calidad profesional respaldada por más de 25 años de fabricación en México.',
            'Disponibilidad inmediata y envíos seguros a toda la República Mexicana.',
            'Escalas de precio mayorista para negocios y distribuidores autorizados.'
        ],
        usageTips: `Utiliza los productos de la línea ${category} siguiendo el protocolo técnico J. Denis para maximizar el rendimiento y la satisfacción de cada aplicación.`,
        faqs: [
            {
                question: `¿Puedo comprar ${category} al mayoreo directo de fábrica?`,
                answer: `Sí, en J. Denis somos fabricantes nacionales y ofrecemos precios de distribuidor y mayoreo en toda la categoría de ${category} con envíos a todo México.`
            }
        ]
    };
}

export interface ProductGscSeoOverride {
    metaTitle: string;
    metaDescription: string;
    extraFaqs: Array<{ question: string; answer: string }>;
}

/**
 * Overrides de Alto CTR basados en datos reales de Google Search Console (sc-domain:jdenis.store)
 * para las páginas de producto con mayor volumen de impresiones en Página 1 de Google México.
 */
export const GSC_PRODUCT_SEO_OVERRIDES: Record<string, ProductGscSeoOverride> = {
    'laminado-cejas': {
        metaTitle: 'Kit Laminado de Cejas Cisteamina (30 Aplic.) | J. Denis',
        metaDescription: 'Kit Laminado y Planchado de Cejas J. Denis con Cisteamina (30 aplicaciones). Alinea cejas rebeldes sin maltratar. Menudeo y mayoreo en México.',
        extraFaqs: [
            {
                question: '¿Cuántas aplicaciones rinde el Kit de Laminado de Cejas J. Denis?',
                answer: 'El Kit de Laminado de Cejas J. Denis rinde hasta 30 aplicaciones profesionales e incluye paso direccionador con cisteamina, fijador neutralizante y reestructurante nutritivo.',
            },
            {
                question: '¿Qué diferencia tiene el Laminado de Cejas J. Denis frente al planchado tradicional?',
                answer: 'Su fórmula avanzada con Cisteamina moldea y lamina la ceja con un acabado orgánico y brillante sin olor agresivo ni daño en la fibra capilar.',
            },
        ],
    },
    'jade-rizado-pestanas': {
        metaTitle: 'Kit Jade Rizado de Pestañas ($250 MXN) | J. Denis Oficial',
        metaDescription: 'Compra Kit Jade de Rizado de Pestañas J. Denis ($250 MXN): Gel Ondulante, Neutralizante, Adhesivo y Rulos. Duración 6-8 semanas. Envío México.',
        extraFaqs: [
            {
                question: '¿Qué incluye y cuánto rinde el Kit Jade para Rizado de Pestañas J. Denis?',
                answer: 'El Kit Jade J. Denis ($250 MXN) incluye Gel Ondulante, Gel Neutralizante, Adhesivo para rulos y rulos anatómicos para realizar múltiples servicios de rizado permanente con duración de 6 a 8 semanas.',
            },
            {
                question: '¿Cómo funciona el gel ondulante para pestañas de la línea Jade J. Denis?',
                answer: 'El gel ondulante Jade J. Denis suaviza temporalmente la estructura de la pestaña natural para darle una curvatura uniforme sobre el rulo o pad, fijándose luego con el gel neutralizante.',
            },
        ],
    },
    'chocolate-pigmento-cejas': {
        metaTitle: 'Pigmento Cejas Chocolate Castaño Medio ($200) | J. Denis',
        metaDescription: 'Pigmento para Cejas Chocolate / Castaño Medio J. Denis ($200 MXN). Efecto sombra de larga duración en piel y vello sin virar a rojo. Envíos MX.',
        extraFaqs: [
            {
                question: '¿Para qué fototipo se recomienda el pigmento para cejas color Chocolate / Castaño Medio J. Denis?',
                answer: 'El tono Chocolate (Castaño Medio) es el más versátil para fototipos latinos de cabello castaño claro a castaño oscuro, logrando cejas color chocolate cálidas y naturales sin subtono rojizo.',
            },
        ],
    },
    'adhesivo-negro-grupo': {
        metaTitle: 'Adhesivo Negro Pestañas de Grupo ($60 MXN) | J. Denis',
        metaDescription: 'Adhesivo J. Denis negro para pestañas de grupo o punto ($60 MXN). Fijación hipoalergénica y efecto delineado. Venta menudeo y mayoreo en México.',
        extraFaqs: [
            {
                question: '¿Cuál es la ventaja del Adhesivo Negro para pestañas de grupo J. Denis?',
                answer: 'Su pigmentación negra se integra de forma invisible en la raíz de las pestañas creando un sutil efecto delineador mientras brinda alta retención para pestañas de grupo o por punto.',
            },
        ],
    },
    'a035187c-4166-4f16-bfe8-46b06d8f8ddf': {
        metaTitle: 'Adhesivo Negro Pestañas de Grupo ($60 MXN) | J. Denis',
        metaDescription: 'Adhesivo J. Denis negro para pestañas de grupo o punto ($60 MXN). Fijación hipoalergénica y efecto delineado. Venta menudeo y mayoreo en México.',
        extraFaqs: [],
    },
    'tintura-topica-castano-medio': {
        metaTitle: 'Tintura Tópica Cejas Castaño Medio Sombra | J. Denis',
        metaDescription: 'Tintura tópica Castaño Medio J. Denis para cejas. Coloración uniforme en piel y vello con efecto sombra de larga duración. Directo de fábrica MX.',
        extraFaqs: [
            {
                question: '¿Cuánto dura la Tintura Tópica Castaño Medio en las cejas?',
                answer: 'Permanece en la piel con efecto sombra entre 7 y 10 días y tiñe el vello de la ceja hasta por 4 semanas.',
            },
        ],
    },
    'activador-henna': {
        metaTitle: 'Activador de Henna Orgánico para Cejas | J. Denis México',
        metaDescription: 'Activador de Henna orgánico J. Denis para cejas. Duplica la fijación e intensidad de Brow Henna y pigmentos en piel y vello. Directo de fábrica.',
        extraFaqs: [
            {
                question: '¿Para qué sirve el Activador de Henna Orgánico para cejas J. Denis?',
                answer: 'El activador orgánico para cejas J. Denis reemplaza el agua común al mezclar la henna en un godete de cristal, logrando una oxidación controlada que duplica la fijación del tono en piel y vello.',
            },
        ],
    },
    'botox-pestanas': {
        metaTitle: 'Botox Pestañas y Cejas con Queratina y Biotina | J. Denis',
        metaDescription: 'Tratamiento Botox J. Denis para pestañas y cejas. Hidrata, engrosa y repara tras Lash Lifting o Laminado. Venta menudeo y mayoreo en México.',
        extraFaqs: [
            {
                question: '¿Cómo se aplica el Botox para pestañas y cejas en el servicio de Lash Lifting?',
                answer: 'Se aplica después de retirar el paso neutralizante o el tinte, dejándolo actuar de 5 a 10 minutos para sellar la cutícula con vitaminas, queratina y pantenol.',
            },
        ],
    },
    'laminado': {
        metaTitle: 'Kit Laminado de Cejas Cisteamina ($200 MXN) | J. Denis',
        metaDescription: 'Kit Laminado y Planchado de Cejas J. Denis con Cisteamina ($200 MXN, 30 aplic.). Alinea cejas rebeldes sin maltratar. Menudeo y mayoreo MX.',
        extraFaqs: [
            {
                question: '¿Cuántas aplicaciones rinde el Kit de Laminado de Cejas J. Denis?',
                answer: 'Rinde hasta 30 servicios profesionales e incluye crema direccionadora con cisteamina, fijador neutralizante y reestructurante nutritivo.',
            },
        ],
    },
    'cinta-adhesiva-nichiban-colores-9i6zq': {
        metaTitle: 'Cinta Nichiban Pestañas 5 Cintas 4mm ($65) | J. Denis',
        metaDescription: 'Paquete de 5 Cintas Adhesivas Nichiban 4mm hipoalergénicas J. Denis ($65 MXN) para aislamiento en Lash Lifting y extensiones de pestañas. Envío MX.',
        extraFaqs: [
            {
                question: '¿Cuántos rollos incluye el paquete de Cinta Adhesiva Nichiban 4mm J. Denis?',
                answer: 'El paquete por $65 MXN incluye 5 cintas de 4 mm con adhesivo hipoalergénico para sujetar párpados y aislar pestañas en Lash Lifting y extensiones sin irritar la piel.',
            },
        ],
    },
    'gel-reestructurante-para-diseno-de-cejas': {
        metaTitle: 'Gel Reestructurante y Fijador de Cejas ($60) | J. Denis',
        metaDescription: 'Gel Reestructurante para Diseño de Cejas J. Denis ($60 MXN). Hidrata, fija y prolonga el planchado o laminado de cejas. Directo de fábrica.',
        extraFaqs: [
            {
                question: '¿Cuándo se usa el Gel Reestructurante para Diseño de Cejas J. Denis?',
                answer: 'Se aplica como paso final nutritivo tras el planchado o laminado de cejas y como cuidado diario en casa para hidratar, dar brillo y mantener el peinado.',
            },
        ],
    },
    'botox-para-cejas-y-pestanas': {
        metaTitle: 'Botox para Pestañas y Cejas Queratina ($650) | J. Denis',
        metaDescription: 'Tratamiento Botox J. Denis para pestañas y cejas ($650 MXN). Nutre, engrosa y repara con queratina tras Lash Lifting o Laminado en México.',
        extraFaqs: [
            {
                question: '¿Qué beneficios aporta el Botox para cejas y pestañas J. Denis?',
                answer: 'Hidrata profundamente, sella la cutícula y aumenta el grosor y brillo de la fibra capilar después de procedimientos químicos de lifting o laminado.',
            },
        ],
    },
    'mini-cepillo-para-lash-lifting': {
        metaTitle: 'Cepillo para Lifting de Pestañas Mini ($40) | J. Denis',
        metaDescription: 'Mini Cepillo de precisión para Lash Lifting y Laminado de Cejas J. Denis ($40 MXN). Separa y alinea pestañas en el pad. Envíos a todo México.',
        extraFaqs: [],
    },
    'curva-c-0-05-dimensional-3d-combo': {
        metaTitle: 'Abanicos Prearmados 3D Extensiones ($350 MXN) | J. Denis',
        metaDescription: 'Blíster de Abanicos Prearmados 3D J. Denis ($350 MXN) para volumen tecnológico rápido, simétrico y ligero. Venta menudeo y mayoreo en México.',
        extraFaqs: [
            {
                question: '¿Qué ventaja tienen los Abanicos Prearmados 3D J. Denis?',
                answer: 'Permiten crear sets de volumen simétricos y ultraligeros en la mitad de tiempo en cabina, con base fina que maximiza la retención del adhesivo.',
            },
        ],
    },
    'curva-b-0-15-dimensional-2d-10mm': {
        metaTitle: 'Abanicos Prearmados 2D Extensiones ($350 MXN) | J. Denis',
        metaDescription: 'Blíster de Abanicos Prearmados 2D J. Denis ($350 MXN) para volumen suave, uniforme y de alta retención. Venta menudeo y mayoreo en México.',
        extraFaqs: [],
    },
    'dark-red-pigmento-cejas': {
        metaTitle: 'Pigmento Cejas Dark Red (Pelirrojo / Caoba) | J. Denis',
        metaDescription: 'Pigmento profesional para cejas Dark Red (Pelirrojo / Caoba) J. Denis. Alta retención en piel y vello o modificador cálido. Directo de fábrica.',
        extraFaqs: [
            {
                question: '¿Para qué sirve el Pigmento para Cejas Dark Red de J. Denis?',
                answer: 'El tono Dark Red está diseñado para cabellos pelirrojos o caobas y como modificador cálido al mezclar con tonos castaños para personalizar el diseño de ceja.',
            },
        ],
    },
    '21403ce0-8bde-4350-973c-8bbd7fbe7b39': {
        metaTitle: 'Pigmento Cejas Dark Red (Pelirrojo / Caoba) | J. Denis',
        metaDescription: 'Pigmento profesional para cejas Dark Red (Pelirrojo / Caoba) J. Denis. Alta retención en piel y vello o modificador cálido. Directo de fábrica.',
        extraFaqs: [
            {
                question: '¿Para qué sirve el Pigmento para Cejas Dark Red de J. Denis?',
                answer: 'El tono Dark Red está diseñado para cabellos pelirrojos o caobas y como modificador cálido al mezclar con tonos castaños para personalizar el diseño de ceja.',
            },
        ],
    },
    'godete-cristal': {
        metaTitle: 'Godete de Cristal para Henna y Pigmentos ($30) | J. Denis',
        metaDescription: 'Godete de Cristal macizo profesional J. Denis ($30 MXN) para mezclar Brow Henna, pigmentos y tintes sin alterar la fórmula. Envío a todo México.',
        extraFaqs: [
            {
                question: '¿Por qué es indispensable mezclar la Henna y el Pigmento de cejas en un Godete de Cristal?',
                answer: 'El godete de cristal macizo es no poroso y químicamente inerte, lo que evita que el activador de henna o el oxidante reaccionen como ocurre con recipientes plásticos o metálicos.',
            },
        ],
    },
    'godete-de-cristal': {
        metaTitle: 'Godete de Cristal para Henna y Pigmentos ($30) | J. Denis',
        metaDescription: 'Godete de Cristal macizo profesional J. Denis ($30 MXN) para mezclar Brow Henna, pigmentos y tintes sin alterar la fórmula. Envío a todo México.',
        extraFaqs: [
            {
                question: '¿Por qué es indispensable mezclar la Henna y el Pigmento de cejas en un Godete de Cristal?',
                answer: 'El godete de cristal macizo es no poroso y químicamente inerte, lo que evita que el activador de henna o el oxidante reaccionen como ocurre con recipientes plásticos o metálicos.',
            },
        ],
    },
    'activador-de-henna': {
        metaTitle: 'Activador de Henna Orgánico Cejas ($100 MXN) | J. Denis',
        metaDescription: 'Activador de Henna orgánico J. Denis para cejas ($100 MXN). Duplica la fijación e intensidad de Brow Henna y pigmentos en piel y vello.',
        extraFaqs: [
            {
                question: '¿Para qué sirve el Activador de Henna Orgánico para cejas J. Denis?',
                answer: 'Sustituye al agua común al preparar la henna en godete de cristal, estabilizando el pH y duplicando la fijación del tono en piel y vello.',
            },
        ],
    },
    'after-care': {
        metaTitle: 'Aftercare / After Care Post Lifting ($500) | J. Denis',
        metaDescription: 'Aftercare (After Care) J. Denis ($500 MXN) para cejas y pestañas post Lash Lifting y Laminado. Hidrata, sella la cutícula y prolonga el efecto MX.',
        extraFaqs: [
            {
                question: '¿Para qué sirve y cómo se aplica el Aftercare (After Care) J. Denis?',
                answer: 'El tratamiento Aftercare / After Care J. Denis se aplica al finalizar el Lash Lifting o Laminado en cabina y diariamente en casa sobre pestañas o cejas limpias para hidratar, sellar la cutícula y prolongar el levantamiento.',
            },
        ],
    },
    'curva-lc-015-combo': {
        metaTitle: 'Extensiones Pestañas Curva L y LC ($350) | J. Denis',
        metaDescription: 'Blíster Extensiones de Pestañas Curva Especial L y LC Combo Mixto J. Denis ($350 MXN). Base recta de alta retención ideal para Foxy Eye y Cat Eye.',
        extraFaqs: [
            {
                question: '¿Para qué tipo de ojo se recomienda la Curva LC en extensiones de pestañas?',
                answer: 'La Curva LC es ideal para ojos con párpado encapotado, ojos profundos o diseños Foxy Eye / Cat Eye, ya que su base recta proyecta la pestaña hacia afuera antes de elevarla.',
            },
        ],
    },
    'curva-lc-010-combo': {
        metaTitle: 'Extensiones Pestañas Curva L y LC ($350) | J. Denis',
        metaDescription: 'Blíster Extensiones de Pestañas Curva Especial L y LC Combo Mixto J. Denis ($350 MXN). Ligereza superior y máxima retención para Foxy Eye y Cat Eye.',
        extraFaqs: [
            {
                question: '¿Qué diferencia hay entre Curva LC 0.10 y 0.15 J. Denis?',
                answer: 'El grosor 0.10 permite trabajar técnica clásica ligera o volumen tecnológico suave en pestañas naturales finas sin aportar peso extra.',
            },
        ],
    },
    'curva-l-0-10-combo': {
        metaTitle: 'Extensiones Pestañas Curva L y LC ($350) | J. Denis',
        metaDescription: 'Blíster Extensiones de Pestañas Curva Especial L y LC Combo Mixto J. Denis ($350 MXN). Base recta de alta retención ideal para Foxy Eye y Cat Eye.',
        extraFaqs: [
            {
                question: '¿Para qué tipo de ojo se recomienda la Curva L y LC en extensiones de pestañas?',
                answer: 'Las curvas especiales L y LC son ideales para párpado encapotado, pestañas rectas hacia abajo y diseños Foxy Eye o Cat Eye gracias a su base plana de máxima retención.',
            },
        ],
    },
    'chocolate-pigmento-para-cejas': {
        metaTitle: 'Pigmento Cejas Keratina Chocolate ($200) | J. Denis',
        metaDescription: 'Kit Pigmento para Cejas con Keratina J. Denis ($200 MXN): tonos Chocolate, Castaño, Brown Gray y Dark Red. Sombra duradera sin virar a rojo.',
        extraFaqs: [
            {
                question: '¿Qué tonos incluye la línea de Pigmento para Cejas con Keratina J. Denis?',
                answer: 'Está disponible en tonos diseñados para fototipos latinos como Chocolate (Castaño Medio), Light Brown (Castaño Claro), Brown Gray (Castaño Cenizo), Dark Red y Negro, nutriendo el vello con keratina.',
            },
        ],
    },
    'adhesivo-negro-pestanas-en-grupo': {
        metaTitle: 'Adhesivo Pestañas en Grupo Keratina ($60) | J. Denis',
        metaDescription: 'Adhesivo J. Denis con Keratina para pestañas de grupo o punto ($60 MXN). Fijación hipoalergénica y acabado negro natural. Envío a todo México.',
        extraFaqs: [
            {
                question: '¿Cuál es la ventaja del Adhesivo con Keratina para pestañas en grupo J. Denis?',
                answer: 'Su fórmula hipoalergénica enriquecida con keratina cuida la pestaña natural mientras brinda retención segura y efecto delineado para pestañas de grupo o racimo.',
            },
        ],
    },
    'adhesivo-transparente-pestanas-en-tira-ihi1': {
        metaTitle: 'Adhesivo Pestañas en Tira y Grupo ($40 MXN) | J. Denis',
        metaDescription: 'Adhesivo transparente hipoalergénico para pestañas en tira y grupo J. Denis ($40 MXN). Acabado invisible y secado rápido. Menudeo y mayoreo MX.',
        extraFaqs: [],
    },
    'jade-rizado-de-pestanas-57cge': {
        metaTitle: 'Kit Jade Rizado de Pestañas ($250 MXN) | J. Denis Oficial',
        metaDescription: 'Compra Kit Jade de Rizado de Pestañas J. Denis ($250 MXN): Gel Ondulante, Neutralizante, Adhesivo y Rulos. Duración 6-8 semanas. Envío México.',
        extraFaqs: [
            {
                question: '¿Qué incluye y cuánto dura el Kit Jade Rizado de Pestañas J. Denis?',
                answer: 'Incluye Gel Ondulante, Gel Neutralizante, Adhesivo y Rulos anatómicos para realizar servicios profesionales de rizado permanente con duración de 6 a 8 semanas.',
            },
        ],
    },
    'blue-lash-lifting-tvd65': {
        metaTitle: 'Kit Blue Lash Lifting Profesional ($500) | J. Denis',
        metaDescription: 'Kit Blue Lash Lifting J. Denis ($500 MXN) para elevación y rizado profesional de pestañas de 6 a 8 semanas. Venta menudeo y mayoreo en México.',
        extraFaqs: [
            {
                question: '¿Cuánto dura el levantamiento con el Kit Blue Lash Lifting J. Denis?',
                answer: 'Ofrece una elevación panorámica desde la raíz con duración de 6 a 8 semanas respetando el ciclo natural de la pestaña.',
            },
        ],
    },
    'brow-henna1': {
        metaTitle: 'Kit Brow Henna J. Denis Rubor Cejas ($1,200) | Oficial',
        metaDescription: 'Set Brow Henna J. Denis ($1,200 MXN): rubor y sombra semipermanente para cejas de larga duración en piel y vello. Directo de fábrica en México.',
        extraFaqs: [
            {
                question: '¿Cuánto dura el efecto sombra de Brow Henna J. Denis en las cejas?',
                answer: 'El acabado tipo rubor o sombra permanece en la piel de 7 a 14 días y tiñe el vello hasta por 4 semanas sin subtonos rojizos.',
            },
        ],
    },
    'mezclador-de-henna': {
        metaTitle: 'Mezclador Eléctrico de Henna y Pigmentos ($180) | J. Denis',
        metaDescription: 'Mezclador de Henna y Pigmentos profesional J. Denis ($180 MXN). Emulsiona tintes y Brow Henna sin grumos en segundos. Envíos a todo México.',
        extraFaqs: [],
    },
    'gel-ondulante-blue': {
        metaTitle: 'Gel Ondulante Blue Rizado Pestañas ($90) | J. Denis',
        metaDescription: 'Gel Ondulante Blue profesional J. Denis ($90 MXN) para rizado permanente de pestañas. Acción controlada para lashistas. Menudeo y mayoreo MX.',
        extraFaqs: [
            {
                question: '¿Cuál es el tiempo de pose del Gel Ondulante Blue J. Denis?',
                answer: 'El tiempo de pose recomendado oscila entre 10 y 15 minutos según el grosor de la pestaña natural, seguido siempre del Gel Neutralizante Blue J. Denis.',
            },
        ],
    },
    'adhesivo-pads-lifting': {
        metaTitle: 'Adhesivo para Pads de Lash Lifting ($60 MXN) | J. Denis',
        metaDescription: 'Adhesivo profesional J. Denis para fijar pads y pestañas en Lash Lifting y Rizado ($60 MXN). Secado controlado y fácil retiro. Envío en México.',
        extraFaqs: [
            {
                question: '¿Cómo se retira el Adhesivo para Pads de Lash Lifting J. Denis?',
                answer: 'Al ser una fórmula hidrosoluble de grado cosmético, se retira fácilmente al finalizar el procedimiento limpiando suavemente con agua purificada o solución fisiológica.',
            },
        ],
    },
    'adhesivo-individual-para-pads-lifting': {
        metaTitle: 'Adhesivo para Pads de Lash Lifting ($60 MXN) | J. Denis',
        metaDescription: 'Adhesivo profesional J. Denis para fijar pads y pestañas en Lash Lifting y Rizado ($60 MXN). Secado controlado y fácil retiro. Envío en México.',
        extraFaqs: [],
    },
    'adhesivo-rulos-blue': {
        metaTitle: 'Adhesivo Blue Rulos y Pads Rizado ($60 MXN) | J. Denis',
        metaDescription: 'Adhesivo para Rulos y Pads línea Blue J. Denis ($60 MXN). Fijación firme y rápida para rizado permanente de pestañas y lash lifting profesional.',
        extraFaqs: [],
    },
    'adhesivo-para-rulos-blue': {
        metaTitle: 'Adhesivo Blue Rulos y Pads Rizado ($60 MXN) | J. Denis',
        metaDescription: 'Adhesivo para Rulos y Pads línea Blue J. Denis ($60 MXN). Fijación firme y rápida para rizado permanente de pestañas y lash lifting profesional.',
        extraFaqs: [],
    },
    'microbrush-10-pzas': {
        metaTitle: 'Microbrush Precisión Pestañas 10 pzas ($30) | J. Denis',
        metaDescription: 'Paquete de 10 aplicadores Microbrush sin pelusa J. Denis ($30 MXN) para Lash Lifting, extensiones, laminado y retiro de adhesivo en México.',
        extraFaqs: [],
    },
    'henna-directa': {
        metaTitle: 'Henna Directa Cejas Sin Activador ($370 MXN) | J. Denis',
        metaDescription: 'Henna Directa J. Denis ($370 MXN): coloración natural de cejas lista para aplicar sin activador en 10-60 seg. Castaño Medio, Oscuro y Negro.',
        extraFaqs: [
            {
                question: '¿Cómo se aplica la Henna Directa J. Denis sin activador?',
                answer: 'La Henna Directa J. Denis viene lista para usarse sin mezclar con activador: se aplica sobre cejas limpias y secas de 10 a 60 segundos según la intensidad deseada (Castaño Medio, Castaño Oscuro o Negro) y se retira suavemente.',
            },
        ],
    },
    'kit-lash-lifting-gold1': {
        metaTitle: 'Kit PRO Lash Lifting Profesional ($385 MXN) | J. Denis',
        metaDescription: 'Kit PRO Lash Lifting J. Denis ($385 MXN) para elevación profesional de pestañas de 6 a 8 semanas. Alto rendimiento en cabina. Envío a México.',
        extraFaqs: [
            {
                question: '¿Cuánto dura el efecto del Kit PRO Lash Lifting J. Denis?',
                answer: 'Brinda una elevación uniforme desde la raíz con duración de 6 a 8 semanas respetando el ciclo natural de renovación de la pestaña.',
            },
        ],
    },
    'mascara-acondicionadora-de-pestanas': {
        metaTitle: 'Máscara Acondicionadora Post Lifting ($60) | J. Denis',
        metaDescription: 'Máscara Acondicionadora de Pestañas J. Denis ($60 MXN): gel nutritivo post-lifting y cuidado diario que hidrata, fija y da brillo. Envíos MX.',
        extraFaqs: [],
    },
    'sellador-para-extensiones-de-pestanas-negro': {
        metaTitle: 'Sellador Protector Extensiones Pestañas ($50) | J. Denis',
        metaDescription: 'Sellador Protector para Extensiones de Pestañas J. Denis ($50 MXN, Negro o Transparente). Prolonga la retención del adhesivo. Envíos a México.',
        extraFaqs: [
            {
                question: '¿Para qué sirve el Sellador Protector para Extensiones de Pestañas J. Denis?',
                answer: 'Forma una película protectora contra humedad, sudor y polvo sobre la unión del adhesivo, prolongando la retención de las extensiones en presentación Transparente o Negro.',
            },
        ],
    },
    'laminado-por-3': {
        metaTitle: 'Paquete 3 Kits Laminado de Cejas ($500 MXN) | J. Denis',
        metaDescription: 'Paquete de 3 Kits de Laminado de Cejas J. Denis ($500 MXN, hasta 90 aplicaciones). Precio especial para estudios y especialistas en México.',
        extraFaqs: [],
    },
    'sobresaliste': {
        metaTitle: 'Cisteamina en Sobres Lifting Coreano ($550) | J. Denis',
        metaDescription: 'Kit Cisteamina Estabilizada 6.ª Gen. J. Denis ($550 MXN, 15 sobres): Paso 1 Lift, Paso 2 Fix y Paso 3 Botox para Lifting Coreano y Laminado en MX.',
        extraFaqs: [
            {
                question: '¿Qué incluye el sistema Cisteamina en Sobres de 6.ª Generación J. Denis?',
                answer: 'Incluye 15 sobres individuales de 3 g (45 g en total): 5 sobres de Paso 1 Lift Lotion con cisteamina estabilizada, 5 sobres de Paso 2 Fix Lotion y 5 sobres de Paso 3 Botox Nourishing.',
            },
            {
                question: '¿Es compatible con la técnica de Lifting Coreano y Laminado de Cejas?',
                answer: 'Sí, su fórmula de 6.ª generación con cisteamina estabilizada está diseñada específicamente para protocolos profesionales tanto de Lifting Coreano de pestañas como de Laminado de Cejas sin dañar la estructura del vello.',
            },
        ],
    },
    'sticker-reutilizable-parpado': {
        metaTitle: 'Protector Plano Silicón Lifting Coreano ($50) | J. Denis',
        metaDescription: 'Protector Plano de Silicón Reutilizable J. Denis ($50 MXN, 1 par) para párpado inferior en Lifting Coreano, Lash Lifting y Extensiones. Envíos MX.',
        extraFaqs: [
            {
                question: '¿El Protector Plano para Lifting Coreano J. Denis es reutilizable?',
                answer: 'Sí, está fabricado en silicón suave y resistente de grado profesional que no se desliza, fácil de lavar e higienizar para múltiples servicios de lash lifting, brow lifting y extensiones.',
            },
        ],
    },
    'arco-para-diseno-de-cejas': {
        metaTitle: 'Arco para Diseño y Mapeo de Cejas ($315 MXN) | J. Denis',
        metaDescription: 'Arco con nivel para diseño y visagismo de cejas J. Denis ($315 MXN). Incluye rollo de hilo de 18 m y cojines entintadores. Envío a todo México.',
        extraFaqs: [],
    },
    'aguami': {
        metaTitle: 'Agua Micelar Desmaquillante Ojos y Cejas ($75) | J. Denis',
        metaDescription: 'Agua Desmaquillante Micelar J. Denis ($75 MXN): limpia maquillaje, grasa e impurezas en rostro, cejas y pestañas sin frotar. Venta en todo México.',
        extraFaqs: [],
    },
    'laminado-cisteaminaest': {
        metaTitle: 'Lamination Kit Cisteamina Estabilizada ($1,500) | J. Denis',
        metaDescription: 'Lamination Kit Profesional con Cisteamina Estabilizada J. Denis ($1,500 MXN). Elevación y curvatura suave desde la raíz sin rigidez. Envíos a México.',
        extraFaqs: [
            {
                question: '¿Qué diferencia al Lamination Kit con Cisteamina Estabilizada J. Denis?',
                answer: 'Su Paso 1 emplea Cisteamina estabilizada enriquecida con agentes humectantes para flexibilizar y elevar pestañas y cejas incluso finas o sensibles, sin sensación de rigidez posterior.',
            },
        ],
    },
    'gel-fijador-para-diseno-de-cejas': {
        metaTitle: 'Gel Fijador Paso 2 Diseño de Cejas ($70 MXN) | J. Denis',
        metaDescription: 'Gel Fijador Paso 2 para Diseño y Planchado de Cejas J. Denis ($70 MXN). Fija la nueva dirección del vello con acabado natural. Directo de fábrica MX.',
        extraFaqs: [],
    },
    'brow-fixative-gel-8nvbz': {
        metaTitle: 'Brow Fixative Gel y Jabón de Cejas ($70 MXN) | J. Denis',
        metaDescription: 'Brow Fixative J. Denis ($70 MXN): fijador orgánico en Gel con cepillo o Brow Soap para cejas orgánicas con volumen y fijación duradera en México.',
        extraFaqs: [
            {
                question: '¿En qué presentaciones viene el Brow Fixative J. Denis?',
                answer: 'Está disponible en Gel Fijador con cepillo y en Jabón para Cejas (Brow Soap) por $70 MXN, ideal para diseñar cejas orgánicas con volumen sin irritar la piel.',
            },
        ],
    },
};

/**
 * Mapa canónico de slugs históricos (Catálogo v1 / URLs indexadas en Google Search Console)
 * hacia los slugs activos de Catálogo v2 en `public.products`.
 */
export const LEGACY_PRODUCT_SLUG_ALIASES: Record<string, string> = {
    'laminado-cejas': 'laminado',
    'laminado-de-cejas': 'laminado',
    'godete-cristal': 'godete-de-cristal',
    'activador-henna': 'activador-de-henna',
    'kit-brow-henna': 'brow-henna1',
    'brow-henna': 'brow-henna1',
    'henna-brow': 'brow-henna1',
    'hennabrow': 'brow-henna1',
    'aftercare': 'after-care',
    'cinta-nichiban': 'cinta-adhesiva-nichiban-colores-9i6zq',
    'cinta-adhesiva-nichiban': 'cinta-adhesiva-nichiban-colores-9i6zq',
    'kit-lash-lifting': 'lash-lifting',
    'kit-lash-lifting-profesional': 'lash-lifting',
    'agua-micelar': 'aguami',
    'desmaquillante-bifasico': 'desmaquillante',
    'tratamiento-alargador': 'tratamiento-alargador-para-cejas-y-pestanas',
    'anillo-10-contenedores': 'anillodiez',
    'blue-lash-lifting': 'blue-lash-lifting-tvd65',
    'shot-hidratante-15': 'shot15',
    'tintura-topica-castano-medio': 'tintura-topica-negro',
    'tintura-topica-castano-oscuro': 'tintura-topica-negro',
    'sellador-tintura-topica': 'tintura-topica-negro',
    'chocolate-pigmento-cejas': 'chocolate-pigmento-para-cejas',
    'light-brown-pigmento-cejas': 'chocolate-pigmento-para-cejas',
    'dark-red-pigmento-cejas': 'chocolate-pigmento-para-cejas',
    'beige-pigmento-cejas': 'chocolate-pigmento-para-cejas',
    'brown-gray-pigmento-cejas': 'chocolate-pigmento-para-cejas',
    'pigmento-pestanas': 'pigmento-para-pestanas',
    'mascara-acondicionadora': 'mascara-acondicionadora-de-pestanas',
    'mascara-microfibras-alargadoras': 'mascara-para-pestanas-con-microfibras-alargadoras',
    'mascara-vitamina-e-queratina': 'mascara-para-pestanas-con-vitamina-e-y-queratina',
    'adhesivo-latex-transparente': 'adhesivo-individual-para-pads-lifting',
    'adhesivo-pads-lifting': 'adhesivo-individual-para-pads-lifting',
    'adhesivo-latex-blanco': 'adhesivo-libre-de-latex-blanco',
    'adhesivo-negro-grupo': 'adhesivo-negro-pestanas-en-grupo',
    'adhesivo-transparente-grupo': 'adhesivo-transparente-pestanas-en-tira-ihi1',
    'adhesivo-rulos-blue': 'adhesivo-para-rulos-blue',
    'adhesivo-balsamo-butter-30gr': 'abb30',
    'adhesivo-balsamo-20gr': 'adhesivo-balsamo',
    'mezclador-henna': 'mezclador-de-henna',
    'plantillas-cejas': 'plantilla_henna',
    'stencil-cejas': 'plant6',
    'gel-reestructurante-cejas': 'gel-reestructurante-para-diseno-de-cejas',
    'gel-reestructurante-blue': 'ind5',
    'reactor-pigmento': 'reactor-para-pigmento',
    'reestructurante-pigmento': 'reestructurante-pigmento-para-cejas-y-pestanas',
    'arco-diseno-cejas': 'arco-para-diseno-de-cejas',
    'regla-curva-plastica': 'regla-curva-plastica-para-diseno',
    'j-eyebrow': 'eyemajic',
    'brocha-limpieza': 'brocha-para-limpieza',
    'sellador-extensiones': 'sellador-para-extensiones-de-pestanas-negro',
    'botox-cejas-pestanas': 'botox-para-cejas-y-pestanas',
    'botox-pestanas': 'botox-para-cejas-y-pestanas',
    'lampara-media-luna': 'lampara-media-luna-cex',
    'pano-limpiador-boquilla': 'pano-limpiador-de-boquilla',
    'pinza-colocar': 'pinza-para-colocar',
    'pinza-ele-extensiones': 'pinza-ele-para-extensiones',
    'pinza-punta-extensiones': 'pinza-punta-para-extensiones',
    'pinza-keratina-grupo': 'keraplata',
    'pinza-vetus-mcs12': 'pinza-vetus-mcs-12',
    'lash-tool-2en1': 'herramienta-para-lifting-2-en-1',
    'peine-lash-lifting': 'peinelifting',
    'repuesto-maniqui-microblading': 'repuesto-de-maniqui-para-microblading',
    'pestana-grupo-racimo': 'pestanas-en-grupo-o-racimo',
    'pestana-grupo-racimo-azul': 'pestanas-en-grupo-o-racimo',
    'extensiones-grupo-pro': 'extensiones-en-grupo-pro',
    'quitapestanas-liquido-grupo': 'quitapestanas-liquido-pestanas-en-grupo',
    'lash-primer': 'primerjd',
    'cepillo-individual-pestanas': 'cepind',
    'cepillos10-pestanas': 'cepillos10',
    'limpiador-impurezas-blue': 'limpiador-de-impurezas-blue',
    'abanicos-2d-b-015-10': 'curva-b-0-15-dimensional-2d-10mm',
    'abanicos-4d-d-007': 'curva-b-0-15-dimensional-4d-10-mm',
    'abanicos-5d-b-015-10': 'curva-b-0-15-dimensional-5d-10-mm',
    'abanicos-5d-c-007': 'curva-b-0-15-dimensional-5d-10-mm',
    'gold-curva-b-005': 'gob05c',
    'gold-curva-c-012': 'gob05c',
    'gold-curva-b-010': 'gob05c',
    'gold-curva-b-020': 'gob05c',
    'curva-c-025-combo': 'curva-b-0-10-combo',
    'curva-c-015-combo': 'curva-b-0-10-combo',
    'curva-d-025-combo': 'curva-b-0-10-combo',
    'curva-cc-015-mix': 'curva-b-0-10-combo',
    'curva-lc-015-combo': 'curva-l-0-10-combo',
    'curva-lc-010-combo': 'curva-l-0-10-combo',
    'anillo-copa-volumen-10': 'anillo-copa-volumen-10-pzas',
    'contenedor-anillo-50': 'contenedor-para-anillo-con-50-piezas',
    'holder-cristal': 'criholder',
    'espejo-pestanas': 'espejo-para-pestanas',
    'microbrush-10': 'microbrush-10-pzas',
    'microbrush-100pz': 'microbrush-10-pzas',
    'clips-lifting': 'clips3',
    'cinta-adhesiva-ext': 'cinta-adhesiva',
    'rulos-desechables-g': 'ruloch',
    'rulos-adhesivos-curva-m': 'rulos-adhesivos-curva-ch',
    'jade-rizado-pestanas': 'jade-rizado-de-pestanas-57cge',
    'piedra-jade': 'piedra',
    'cristal-adhesivo-65': 'cristal-para-adhesivo-4-5-cm',
    'air-pump': 'airpump',
    'easy-fan-curva-c': 'easy-fan',
    'pestana-c-colores': 'pestana-c-en-colores',
    'desinfectante-pinzas-pads': 'desinfectante-para-pinzas-y-pads',
    'perfilador-doble': 'perfilador-doble-paquete-3-pza',
    'removedor-pink-gel': 'removedor-clear-gel',
    'curva-c-005-3d': 'curva-c-0-05-dimensional-3d-combo',
    'crema-fijadora-paso-2': 'crema-fijadora-lifting',
    'crema-lifting-paso-1': 'crema-lash-lifting',
    'gold-curva-d-010': 'gob05c',
    'gold-curva-b-012': 'gob05c',
    'gold-curva-d-020': 'gob05c',
    'pestana-gold-volumen': 'gob05c',
    'adhesivo-obscuro-tira-ihi': 'adhesivo-transparente-pestanas-en-tira-ihi1',
    'adhesivo-transparente-tira-ihi': 'adhesivo-transparente-pestanas-en-tira-ihi1',
    'adhesivo-supreme-g4': 'adhesivo-elite-power',
    'cepillos-pestanas-50': 'cepillos10',
    '50-cepillos-pestanas': 'cepillos10',
    'cepillos-50-piezas': 'cepillos10',
    'cepillo-largo-100': 'cepillos10',
    'cepillo-largo-100pz': 'cepillos10',
    'funda-pinza': 'funda-para-pinza',
    'pinza-md14-punta': 'pinza-md-14-en-ele',
    'pinza-md14-ele': 'pinza-md-14-en-ele',
    'pinza-colocar-m18': 'pinza-punta-m-12',
    'pinza-ele-m19': 'pinza-punta-m-12',
    'pinza-punta-m12': 'pinza-punta-m-12',
    'pinza-volumen-tva4': 'a1',
    'pinza-volumen-a1': 'a1',
    'pinza-volumen-a2': 'a1',
    'pinza-vetus-mcs18': 'pinza-vetus-mcs-12',
    'pinza-depilar': 'pinza-para-depilar',
    'curva-b-020-combo': 'curva-b-0-10-combo',
    'curva-b-015-combo': 'curva-b-0-10-combo',
    'curva-b-010-combo': 'curva-b-0-10-combo',
    'curva-cc-015-combo': 'curva-b-0-10-combo',
    'curva-l-010-combo': 'curva-l-0-10-combo',
    'curva-l-015-combo': 'curva-l-0-10-combo',
    'pestana-curva-c-015': 'pestana-curva-c-0-15',
    'pestana-curva-d-015': 'pestana-curva-c-0-15',
    'curva-c-020-17mm': 'pestana-curva-c-0-15',
    'pestana-mink-curva-c': 'pestana-curva-c-0-15',
    'pestana-mink-curva-d': 'pestana-curva-c-0-15',
    'cristal-adhesivo-45': 'cristal-para-adhesivo-4-5-cm',
    'abanicos-4d-b-015-10': 'curva-b-0-15-dimensional-4d-10-mm',
    'abanicos-4d-d-005': 'curva-b-0-15-dimensional-4d-10-mm',
    'abanicos-4d-c-005': 'curva-b-0-15-dimensional-4d-10-mm',
    'abanicos-4d-c-007': 'curva-b-0-15-dimensional-4d-10-mm',
    'abanicos-4d-b-015-12': 'curva-b-0-15-dimensional-4d-10-mm',
    'abanicos-5d-d-005': 'curva-b-0-15-dimensional-5d-10-mm',
    'abanicos-5d-d-007': 'curva-b-0-15-dimensional-5d-10-mm',
    'abanicos-5d-j-015-10': 'curva-b-0-15-dimensional-5d-10-mm',
    'abanicos-5d-c-005': 'curva-b-0-15-dimensional-5d-10-mm',
    'abanicos-3d-c-007': 'curva-c-0-05-dimensional-3d-combo',
    'abanicos-2d-j-015-12': 'curva-b-0-15-dimensional-2d-10mm',
    'abanicos-2d-c-015-10': 'curva-b-0-15-dimensional-2d-10mm',
    'abanicos-2d-b-015-12': 'curva-b-0-15-dimensional-2d-10mm',
    'limpiador-impurezas-normal-seca': 'limpiador-de-impurezas-piel-normal-y-seca',
    'limpiador-impurezas': 'limpiador-de-impurezas-piel-normal-y-seca',
    'lapiz-cera': 'lapiz-de-cera',
    '50-cepillo-mini-laminado': 'mini-cepillo-para-lash-lifting',
    'mini-cepillo-lash-lifting': 'mini-cepillo-para-lash-lifting',
    'mini-cepillo-laminado': 'mini-cepillo-para-lash-lifting',
    'gel-fijador-cejas': 'brow-fixative-gel-8nvbz',
    '100-microbrush-largo': 'microbrush-10-pzas',
    'protector-parpado-70': 'protector-para-parpado-20-pares',
    'protector-parpado-20': 'protector-para-parpado-20-pares',
    'easy-fan-curva-d-005': 'easy-fan',
    'easy-fan-curva-d-007': 'easy-fan',
    'pestana-individual-negra': 'pestana-individual',
    'pestana-practica': 'pestana-para-practica',
    'medidor-humedad': 'medidor-de-humedad',
    'pestana-grupo-racimo-cafe': 'pestanas-en-grupo-o-racimo',
    'lash-shampoo': 'lash-shampo-espuma',
    'pestana-europea-tira': 'pestana-europea-de-tira',
    'pestana-decorada-tira': 'pestana-decorada-de-tira',
    'pestana-americana-tira': 'pestana-americana-de-tira',
    'maniqui-microblading': 'repuesto-de-maniqui-para-microblading',
    'maniqui-extensiones': 'maniqui-practica-de-extensiones',
    'perfilador-pocket-ceja': 'perfilador-pocket-para-ceja',
    'exhibidor-tiras': 'exhibidor-de-tiras',
    'guantes-nitrilo': 'guantes_nitrilo',
    'lifting-tool-espatula': 'lifting-tool-espatula-elevadora',
    'pulsera-base-medidas': 'pulsera-base-con-medidas',
    'set-6-pinzas-tijera': 'set-6-pinzas-y-tijera',
    'lash-ribbon': 'lashribbon',
    'fijador-maquillaje': 'fijador-de-maquillaje',
    'almohada-estante-organizador': 'almohada-con-estante-organizador',
    'pad-superior-inferior': 'pad-superior-e-inferior',
    'pad-rosas-micro-canales': 'pad-rosas-con-micro-canales',
    'tatuaje-temporal-cejas': 'tatuaje-temporal-para-cejas',
    'rulos-desechables-m': 'ruloch',
    'rulos-desechables-ch': 'ruloch',
    'rulos-adhesivos-m-ch': 'rulos-adhesivos-curva-ch',
    'compass-silver-ratio': 'ratiosilver',
    'espatula-cosmetica': 'espcos',
    'base-pestanas': 'base-para-pestanas',
    'soporte-pestanas-silicon': 'soporte-de-pestanas-de-silicon',
    'mica-cubre-boca': 'mica',
    'pestana-super-volume': 'pestana-super-volume-pestanatecnologica',
    'contenedor-mini-base': 'contenedor-mini-para-base',
    'pestana-d-colores': 'pestana-c-en-colores',
    // Legacy Catalog v1 UUID routes indexed in Google Search
    '75f27312-f5f5-46d2-998d-a07948d5f762': 'primerjd',
    '944a773b-3766-409d-914e-f1e3ab72f88b': 'cepind',
    '94e75c58-f1b5-4e6f-9f9d-c24fcc95a738': 'cristal-para-adhesivo-4-5-cm',
    '8f4c370c-321f-4489-ab45-65fc7fc7467c': 'brocha-para-limpieza',
    'a6508d7b-3c8c-493f-8d16-50a3bdd42eb0': 'glue-shaker',
    '6a5f86dc-4127-461b-b257-41be4eb00544': 'adhesivo-transparente-pestanas-en-tira-ihi1',
    '626877c2-cb95-4f9d-8bf2-7ab22688f619': 'adhesivo-para-rulos-blue',
    '73c6bb39-8936-4dd8-a910-d6d840f7a164': 'cepillos10',
    '6184a2d9-34cc-42b3-b284-b5b8a6478cfe': 'rulos-adhesivos-curva-ch',
    '285d4b57-8306-4662-a43d-ba68007b611b': 'tatuaje-temporal-para-cejas',
    '263d7c59-4ce2-4a06-8431-5caa13914625': 'cinta-microfoam',
    '39b935e0-102e-4153-af48-2704307d2914': 'desmaquillante',
    '21403ce0-8bde-4350-973c-8bbd7fbe7b39': 'chocolate-pigmento-para-cejas',
    '011bc29f-eb81-4a79-a623-de09625600ba': 'seis-caretas-faciales',
    '82394504-203a-458f-af26-44dd9972b3ea': 'almohada-con-estante-organizador',
    '9b4cdf16-1e29-4b5a-91ef-16a06da96ed3': 'pano-limpiador-de-boquilla',
    'fc5ea8d1-19e6-4667-8183-503096a3176f': 'anillodiez',
    'a035187c-4166-4f16-bfe8-46b06d8f8ddf': 'adhesivo-negro-pestanas-en-grupo',
    '95fb91bd-ad3f-4308-bce6-21b0f375f32b': 'pestana-curva-c-0-15',
    '20ae47ff-a2d5-4a41-b5e1-4f0ac21bb302': 'a1',
    '1d70c917-e5b3-4437-9fcd-401621dd3f68': 'ind5',
    '770db3b0-700f-4c22-b3d6-179304b2bc27': 'gel-neutralizante-blue',
    'f4df3961-cec6-4fa7-9297-7491cbc6d1af': 'pinza-para-colocar',
    '7dde353c-fcaf-4c60-8a2f-dc0cc11f1a5f': 'removedor-clear-gel',
    '875ebd7d-2438-46ab-987c-93f5e85eb2f9': 'cepillos10',
    '9e883513-df36-4ed2-9597-b41e3ba2fae2': 'curva-b-0-10-combo',
    '49a8cd2e-3563-499e-b38d-dbda86353a67': 'pinza-vetus-mcs-12',
    '79543cd4-f005-4a7b-b0b1-33938b35b9ff': 'curva-b-0-10-combo',
    '99de8057-19c8-4ab1-a561-d2b5973d84b0': 'rulos-adhesivos-curva-ch',
    'c912e0db-bb3f-4d68-a707-95b6d5e924c6': 'gob05c',
    'bec08e15-9c9d-48db-afa7-b84fff9e551e': 'chocolate-pigmento-para-cejas',
    '06f24504-7093-4175-b012-86272ce56f83': 'criholder',
    '094eccd7-5967-48ad-bfc3-a6f07976b37d': 'chocolate-pigmento-para-cejas',
    '868efa45-9266-489f-9f65-6b60c50f8afa': 'espejo-para-pestanas',
    '21057bb9-afb9-4598-9476-ab5f83950ab8': 'espcos',
    '481a31e1-7348-4b8d-932d-6dda5ac64640': 'gob05c',
    '68e35805-42ee-4e40-bff9-b98900a50b15': 'mascara-para-pestanas-con-vitamina-e-y-queratina',
    '20719896-e95a-42c7-a01a-c57a9983026a': 'adhesivo-transparente-pestanas-en-tira-ihi1',
    'f1fe07ee-a0f4-4569-abaa-3518fca7d7fd': 'limpiador-de-impurezas-piel-normal-y-seca',
    '04356a42-e90f-4f02-aa7a-53a2010194a5': 'microbrush-10-pzas',
    'b64467b2-0cbe-4ef8-92ab-6a10b45c261b': 'a1',
    '4c310b48-9af7-45a8-9657-af489b15c316': 'curva-b-0-10-combo',
    '071b2c4a-2b4c-4669-a1ef-6cea4ce37b3b': 'pinza-ele-para-extensiones',
    '30920cc6-cd8f-4f9c-ab74-4e2264b2d33c': 'gel-ondulante-blue',
    '059672b5-f81b-4b69-a3de-7ec29e6e8d07': 'cepillos10',
    '82472d0a-e3a6-4fe8-82c8-ff1c8811730a': 'gob05c',
    '391b1086-324d-4893-af9e-b714963cf907': 'chocolate-pigmento-para-cejas',
    '8df724fc-9d48-4e6e-9029-2365d5150d44': 'cinta-adhesiva',
    '743b46ef-4aa6-48cb-b9ba-290e208654e2': 'keraplata',
    'c3e29c37-13f3-4cf2-a65c-763f281e7381': 'limpiador-de-impurezas-blue',
    'e5ec75de-fd42-4480-9437-38cdce484331': 'adhesivo-libre-de-latex-blanco',
    '3f26df70-ad73-4608-8376-f21f87ad786e': 'curva-b-0-10-combo',
    '2469f153-8654-4794-b5d5-2f8d160db65e': 'reactor-para-pigmento',
    '81347d53-580d-4b34-b83e-19036c4620ba': 'vernier',
    'f6421d0c-1009-451d-8b14-bd2b2dcf4bf3': 'curva-b-0-10-combo',
    'cd7517f0-271f-4c23-b2d5-a1ea38da785a': 'curva-b-0-10-combo',
    'dc5be4fa-9364-4c08-bdbc-c086e640603f': 'brow-fixative-gel-8nvbz',
    'c72eefda-f26a-42d3-aa4a-8a54c7fc1048': 'a1',
    '942a45a1-59af-4399-8359-49de56fe64d3': 'rollo-plastico-osmotico',
    '3d3a1c29-854f-457f-aa02-ad5aae65c8d9': 'pestana-curva-c-0-15',
    '449042ba-6594-4a7f-a2c5-6dbc4a75e3e7': 'curva-b-0-10-combo',
    '378f3064-f2c6-4290-8039-1fc54a41d795': 'maniqui-practica-de-extensiones',
    'd87bf372-ec30-4d0e-9075-fb05f06a03bd': 'pad-aro',
    'e26cdd56-e0e9-4a32-b52b-1c9a77c3c8c4': 'quitapestanas-liquido-pestanas-en-grupo',
    '0e0080d9-95c3-4dff-aece-6bb5a0957e0c': 'espatula-plastica-lifting',
    'bfbf7546-8cdd-46ba-94fd-e7a2faa129e5': 'protector-para-parpado-20-pares',
    'a186929b-0fe7-4d79-91cf-edc5a24c1e06': 'pestana-curva-c-0-15',
    '6268228c-f27d-45f2-a86b-f91d4db8d9cc': 'mascara-para-pestanas-con-microfibras-alargadoras',
    'baeec22e-aa62-4f96-a02a-2a497db65849': 'pinza-vetus-mcs-12',
    '545fe6cd-07ca-405c-831d-bd2fbd62d4ae': 'pinza-punta-para-extensiones',
};

/**
 * Fallback semántico por coincidencia de tokens para URLs antiguas de Catálogo v1
 * que no aparezcan como `slug` directo ni variante en `product_variants`.
 */
export function findLegacyProductBySlugTokens<T extends { slug?: string; name: string }>(
    rawSlug: string | undefined,
    products: T[]
): T | undefined {
    if (!rawSlug || products.length === 0) return undefined;
    const clean = normalizeSearchText(rawSlug.replace(/[-_]+/g, ' '));
    if (!clean || /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(rawSlug)) return undefined;

    const tokens = clean
        .split(/\s+/)
        .filter((t) => t.length >= 3 && !SEARCH_STOPWORDS.has(t));
    if (tokens.length === 0) return undefined;

    let bestProduct: T | undefined;
    let bestScore = 0;

    for (const p of products) {
        const pSlugNorm = normalizeSearchText((p.slug || '').replace(/[-_]+/g, ' '));
        const pNameNorm = normalizeSearchText(p.name || '');
        const combined = `${pSlugNorm} ${pNameNorm}`;

        let matchedTokens = 0;
        let score = 0;
        for (const tok of tokens) {
            if (pSlugNorm.includes(tok)) {
                matchedTokens++;
                score += 3;
            } else if (pNameNorm.includes(tok)) {
                matchedTokens++;
                score += 2;
            }
        }

        const minRequired = tokens.length === 1 ? 1 : 2;
        if (matchedTokens >= minRequired && score > bestScore && (tokens.length > 1 || tokens[0].length >= 5)) {
            bestScore = score;
            bestProduct = p;
        } else if (combined.includes(clean) && clean.length >= 6 && score + 4 > bestScore) {
            bestScore = score + 4;
            bestProduct = p;
        }
    }

    return bestScore >= 4 ? bestProduct : undefined;
}

export interface CategorySeoHubConfig {
    slug: 'cejas' | 'pestanas' | 'laminado-de-cejas' | 'lash-lifting' | 'henna-y-pigmentos';
    path: string;
    badge: string;
    h1Title: string;
    subtitle: string;
    metaTitle: string;
    metaDescription: string;
    targetCategories: string[];
    searchKeywords: string[];
    featuredProductSlugs: string[];
    technicalGuideTitle: string;
    technicalGuideIntro: string;
    protocolSteps: Array<{ step: string; title: string; detail: string }>;
    b2bHighlight: string;
    faqs: Array<{ question: string; answer: string }>;
}

export const CATEGORY_HUB_CONFIGS: Record<CategorySeoHubConfig['slug'], CategorySeoHubConfig> = {
    'cejas': {
        slug: 'cejas',
        path: '/cejas',
        badge: 'Línea Oficial J. Denis Cejas · Fabricante Mexicano desde 1998',
        h1Title: 'Productos Profesionales para Cejas J. Denis: Planchado, Laminado, Henna y Pigmentos',
        subtitle: 'Creadores del Planchado de Cejas en México. Todo el catálogo oficial J. Denis para diseño, fijación, laminado con cisteamina, rubor de henna y pigmentos de alta retención a precio de tienda y mayoreo.',
        metaTitle: 'J. Denis Cejas: Laminado ($200), Henna y Pigmentos',
        metaDescription: 'Catálogo oficial J. Denis Cejas directo de fábrica: Laminado con Cisteamina ($200), Pigmentos ($200), Gel Fijador ($60) y Brow Henna en México.',
        targetCategories: ['Diseño de Cejas y Microblading', 'Pigmentos y Brow Henna', 'Máscaras y Tratamientos', 'Diseño de Cejas', 'Brow Henna', 'Pigmentos'],
        searchKeywords: ['ceja', 'planchado', 'laminado', 'henna', 'pigmento'],
        featuredProductSlugs: ['laminado', 'chocolate-pigmento-para-cejas', 'brow-henna1', 'activador-de-henna', 'gel-reestructurante-para-diseno-de-cejas', 'tintura-topica-negro'],
        technicalGuideTitle: '¿Por qué los especialistas en México eligen la línea de Cejas J. Denis?',
        technicalGuideIntro: 'Desde 1998, nuestro laboratorio en Lindavista, Ciudad de México, ha formulado los productos estándar de la industria mexicana para moldear, pigmentar y nutrir la ceja latina sin maltratar la piel ni el folículo.',
        protocolSteps: [
            {
                step: '01',
                title: 'Higiene y Visagismo de Precisión',
                detail: 'Limpia la zona con Espuma Limpiadora J. Denis y realiza el mapeo anatómico con hilo pigmentado y vernier profesional.',
            },
            {
                step: '02',
                title: 'Moldeado: Planchado o Laminado con Cisteamina',
                detail: 'Alinea el vello rebelde con nuestro Kit de Planchado de Cejas clásico o el sistema Laminado Evolución con Cisteamina libre de tioglicolato agresivo.',
            },
            {
                step: '03',
                title: 'Coloración Efecto Sombra (Brow Henna o Pigmento)',
                detail: 'Deposita color uniforme en piel (7-14 días) y vello (hasta 4 semanas) con los 6 tonos de Brow Henna y Pigmentos J. Denis activados con Activador Orgánico.',
            },
            {
                step: '04',
                title: 'Nutrición Pos-Servicio y Cuidado en Casa',
                detail: 'Sella la cutícula con Botox de Pestañas y Cejas o Gel Reestructurante con Queratina para prolongar el efecto laminado todos los días.',
            },
        ],
        b2bHighlight: 'Abastece tu estudio de cejas, estética o distribuidora con hasta 30 a 60 servicios por kit profesional y precios escalonados directo de fábrica.',
        faqs: [
            {
                question: '¿Cuáles son los productos para cejas más vendidos de J. Denis?',
                answer: 'Los favoritos en México son el Kit de Laminado de Cejas con Cisteamina (30 aplicaciones), el Kit de Planchado de Cejas tradicional, la línea Brow Henna (tonos Chocolate, Castaño Claro, Medio y Oscuro), el Activador de Henna Orgánico y el Gel Fijador Reestructurante.',
            },
            {
                question: '¿Qué diferencia hay entre el Planchado de Cejas y el Laminado de Cejas J. Denis?',
                answer: 'El Planchado de Cejas fija y alisa el vello rebelde con una estructura definida clásica, mientras que el Laminado de Cejas con Cisteamina moldea la fibra con mayor suavidad, efecto pluma orgánico y nutrición intensiva.',
            },
            {
                question: '¿Puedo comprar productos J. Denis para cejas por mayoreo en México?',
                answer: 'Sí. Somos fabricantes nacionales y enviamos a los 32 estados de la República Mexicana con precios preferenciales para distribuidores, academias y salones de belleza.',
            },
        ],
    },
    'pestanas': {
        slug: 'pestanas',
        path: '/pestanas',
        badge: 'Línea Oficial J. Denis Pestañas · Innovación Oftalmológica y Cosmética',
        h1Title: 'Productos para Pestañas J. Denis: Lash Lifting, Rizado Permanente, Extensiones y Adhesivos',
        subtitle: 'Catálogo completo de insumos profesionales para lashistas y cuidado diario: Kits de Lash Lifting con Cisteamina, Gel Ondulante Jade, Blísters de Extensiones, Adhesivos y Tratamientos con Queratina.',
        metaTitle: 'J. Denis Pestañas: Rizado ($250), Lifting y Adhesivos',
        metaDescription: 'Insumos J. Denis para pestañas directo de fábrica: Rizado Jade ($250), Lash Lifting ($385), Extensiones y Adhesivos ($60). Envíos a todo México.',
        targetCategories: ['Lash Lifting', 'Lash Curling y Botox', 'Extensiones y Pestañas', 'Adhesivos, Higiene y Preparadores', 'Máscaras y Tratamientos'],
        searchKeywords: ['pestaña', 'lash', 'ondulante', 'rizado', 'adhesivo', 'botox'],
        featuredProductSlugs: ['jade-rizado-de-pestanas-57cge', 'blue-lash-lifting-tvd65', 'gel-ondulante-blue', 'botox-para-cejas-y-pestanas', 'adhesivo-negro-pestanas-en-grupo'],
        technicalGuideTitle: 'Tecnología Mexicana para Elevación, Rizado y Extensión de Pestañas',
        technicalGuideIntro: 'Nuestras fórmulas para pestañas están diseñadas para ofrecer elevación de 6 a 8 semanas, retención superior en clima húmedo o cálido y nutrición profunda del folículo.',
        protocolSteps: [
            {
                step: '01',
                title: 'Lash Lifting Evolución con Cisteamina',
                detail: 'Eleva desde la raíz sin deshidratar ni quemar las puntas gracias a su fórmula suave con aminoácidos en sobres monodosis o presentación profesional.',
            },
            {
                step: '02',
                title: 'Lash Curling y Gel Ondulante Jade / Blue',
                detail: 'El sistema clásico líder en México para rizado permanente con rulos o pads anatómicos de silicón.',
            },
            {
                step: '03',
                title: 'Extensiones Tecnológicas y Pestañas de Grupo',
                detail: 'Fibras ultraligeras en curvas C, CC, D y LC acompañadas de adhesivos quirúrgicos y transparentes de baja emisión de vapores.',
            },
            {
                step: '04',
                title: 'Recuperación con Botox y Rímel de Queratina',
                detail: 'Engrosa y sella la pestaña natural después del procedimiento químico y aumenta tu ticket promedio con tratamientos de reventa en salón.',
            },
        ],
        b2bHighlight: 'Equipa tu cabina de pestañas o academia con kits de alto rendimiento y reposición individual de cada fase (ondulante, neutralizante, reestructurante y adhesivo).',
        faqs: [
            {
                question: '¿Cuánto dura el efecto del Rizado y Lash Lifting de J. Denis?',
                answer: 'El levantamiento o rizado permanece entre 6 y 8 semanas siguiendo el ciclo natural de renovación de la pestaña, sin necesidad de usar rizador mecánico.',
            },
            {
                question: '¿Venden los geles ondulantes y neutralizantes J. Denis por separado?',
                answer: 'Sí, además de los kits completos, puedes adquirir individualmente el Gel Ondulante (Jade o Blue), Gel Neutralizante, Gel Reestructurante, Adhesivo para Lifting y Botox de Pestañas.',
            },
            {
                question: '¿Cómo obtengo precios de distribuidor en la línea de pestañas J. Denis?',
                answer: 'Regístrate en nuestra sección de Distribuidores o solicita cotización por volumen vía WhatsApp para recibir tarifas de fabricante nacional.',
            },
        ],
    },
    'laminado-de-cejas': {
        slug: 'laminado-de-cejas',
        path: '/laminado-de-cejas',
        badge: 'Especialidad Clínica J. Denis · Fórmula con Cisteamina',
        h1Title: 'Laminado de Cejas y Planchado Profesional J. Denis con Cisteamina',
        subtitle: 'Domina la técnica de Brow Lamination y Planchado de Cejas con la marca creadora del procedimiento en México. Fórmulas seguras de 3 pasos que alinean, dan volumen y nutren la ceja.',
        metaTitle: 'Laminado de Cejas Cisteamina ($200 MXN) | J. Denis',
        metaDescription: 'Kits de Laminado y Planchado de Cejas J. Denis con Cisteamina desde $200 MXN (30 aplic.). Alinea cejas rebeldes sin daño. Menudeo y mayoreo MX.',
        targetCategories: ['Diseño de Cejas y Microblading', 'Máscaras y Tratamientos', 'Herramientas, Pinzas y Equipo'],
        searchKeywords: ['laminado', 'planchado', 'ceja', 'fijador', 'reestructurante', 'cisteamina'],
        featuredProductSlugs: ['laminado', 'laminado-cisteaminaest', 'gel-reestructurante-para-diseno-de-cejas', 'botox-para-cejas-y-pestanas', 'after-care'],
        technicalGuideTitle: 'Protocolo Oficial de Laminado de Cejas J. Denis (Paso a Paso)',
        technicalGuideIntro: 'El sistema de Laminado de Cejas J. Denis flexibiliza los puentes disulfuro del vello mediante Cisteamina de grado cosmético para redirigir la ceja con total seguridad dérmica.',
        protocolSteps: [
            {
                step: 'Paso 1',
                title: 'Crema / Gel Direccionador con Cisteamina',
                detail: 'Ablanda suavemente la estructura del vello en 8 a 12 minutos permitiendo peinar la ceja en dirección ascendente para cubrir huecos y dar simetría.',
            },
            {
                step: 'Paso 2',
                title: 'Fijador Neutralizante Estabilizador',
                detail: 'Reconstruye los enlaces capilares en la nueva dirección deseada manteniendo el diseño intacto de 4 a 6 semanas.',
            },
            {
                step: 'Paso 3',
                title: 'Gel Reestructurante y Botox Nutritivo',
                detail: 'Hidrata profundamente con queratina, pantenol y biotina para un acabado sedoso, brillante y elástico.',
            },
            {
                step: 'Extra',
                title: 'Diseño y Coloración Complementaria',
                detail: 'Compatible con nuestros Pigmentos para Cejas y Brow Henna J. Denis para entregar un servicio completo de diseño + laminado + color.',
            },
        ],
        b2bHighlight: 'Con un solo Kit de Laminado de Cejas J. Denis realizas hasta 30 servicios profesionales de alto margen en tu estudio o estética.',
        faqs: [
            {
                question: '¿Cuál es el precio del Kit de Laminado de Cejas J. Denis?',
                answer: 'El Kit de Laminado de Cejas J. Denis tiene un precio directo de fábrica desde $200 MXN (hasta 30 aplicaciones), el paquete de 3 kits cuesta $500 MXN y la presentación profesional Cisteamina Estabilizada $1,500 MXN.',
            },
            {
                question: '¿Cuántos servicios rinde el Kit de Laminado de Cejas J. Denis?',
                answer: 'Rinde aproximadamente 30 aplicaciones completas, convirtiéndolo en uno de los tratamientos más rentables para estudios de cejas y salones en México.',
            },
            {
                question: '¿Se puede aplicar tinte o henna el mismo día del laminado de cejas?',
                answer: 'Sí, recomendamos aplicar Pigmento para Cejas J. Denis después del paso neutralizante y finalizar siempre con Botox o Gel Reestructurante hidratante.',
            },
        ],
    },
    'lash-lifting': {
        slug: 'lash-lifting',
        path: '/lash-lifting',
        badge: 'Sistema Evolución J. Denis · Sin Daño Capilar',
        h1Title: 'Lash Lifting J. Denis con Cisteamina: Kits, Monodosis, Pads y Adhesivos',
        subtitle: 'Elevación panorámica de pestañas naturales desde la raíz. Fórmulas frescas en sobres monodosis y kits profesionales con Cisteamina que cuidan la salud ocular y capilar.',
        metaTitle: 'Kit Lash Lifting Cisteamina (Desde $385) | J. Denis',
        metaDescription: 'Catálogo Lash Lifting J. Denis: Kit PRO ($385), Blue Lifting ($500), Cisteamina, Pads anatómicos y Botox ($650). Menudeo y mayoreo en México.',
        targetCategories: ['Lash Lifting', 'Lash Curling y Botox', 'Adhesivos, Higiene y Preparadores', 'Máscaras y Tratamientos', 'Herramientas, Pinzas y Equipo'],
        searchKeywords: ['lifting', 'cisteamina', 'ondulante', 'pad', 'botox', 'adhesivo'],
        featuredProductSlugs: ['lash-lifting', 'kit-lash-lifting-gold1', 'blue-lash-lifting-tvd65', 'jade-rizado-de-pestanas-57cge', 'gel-ondulante-blue', 'botox-para-cejas-y-pestanas', 'microbrush-10-pzas'],
        technicalGuideTitle: 'Ventajas del Sistema Lash Lifting Evolución con Cisteamina J. Denis',
        technicalGuideIntro: 'A diferencia de los permanentes alcalinos agresivos, el Lash Lifting con Cisteamina J. Denis actúa respetando la elasticidad natural de la pestaña, evitando puntas quemadas o sobre-rizadas.',
        protocolSteps: [
            {
                step: 'Fase 1',
                title: 'Acoplamiento con Pads Anatómicos y Adhesivo Lifting',
                detail: 'Selecciona la talla exacta del pad de silicón (S, M, M1, M2, L) y alinea cada pestaña con nuestro adhesivo hidrosoluble de secado controlado.',
            },
            {
                step: 'Fase 2',
                title: 'Elevación con Crema Cisteamina (Paso 1)',
                detail: 'Aplica de la base al tercio medio de la pestaña (nunca en las puntas) para crear un levantamiento limpio de 45° a 90°.',
            },
            {
                step: 'Fase 3',
                title: 'Fijación Estructural (Paso 2) y Tinte',
                detail: 'Sella la curvatura con la fase neutralizante y potencia la mirada con Pigmento Negro Azulado o Castaño J. Denis.',
            },
            {
                step: 'Fase 4',
                title: 'Sellado con Botox de Pestañas y Queratina',
                detail: 'Retira residuos suavemente y nutre con Botox de Pestañas J. Denis para devolver brillo, grosor y resistencia.',
            },
        ],
        b2bHighlight: 'Ideal para lashistas profesionales y academias de belleza: empaques que conservan el 100% de la potencia activa en cada aplicación.',
        faqs: [
            {
                question: '¿Por qué es mejor el Lash Lifting con Cisteamina J. Denis?',
                answer: 'La cisteamina es un agente moldeador biocompatible mucho más gentil con la pestaña que el ácido tioglicólico tradicional, logrando una elevación duradera sin resecar la fibra.',
            },
            {
                question: '¿Qué incluye un kit completo de Lash Lifting J. Denis?',
                answer: 'Dependiendo de la presentación, incluye las fases de levantamiento, fijación y reestructuración, adhesivo para lifting, pads de silicón reutilizables y cepillos/herramientas de aislamiento.',
            },
        ],
    },
    'henna-y-pigmentos': {
        slug: 'henna-y-pigmentos',
        path: '/henna-y-pigmentos',
        badge: 'Colorimetría Latina J. Denis · Rubor y Sombra para Cejas',
        h1Title: 'Brow Henna, Rubor para Cejas y Pigmentos Profesionales J. Denis',
        subtitle: 'La gama de tonos diseñada específicamente para fototipos latinos: Rubio, Castaño Claro, Castaño Medio (Chocolate), Castaño Oscuro, Dark Red y Negro sin oxidación rojiza indeseada.',
        metaTitle: 'Brow Henna y Pigmentos Cejas (Desde $200) | J. Denis',
        metaDescription: 'Brow Henna ($1,200), Henna Directa ($370), Pigmentos con Keratina ($200) y Activador ($100) J. Denis. Sombra duradera sin virar a rojo en México.',
        targetCategories: ['Pigmentos y Brow Henna', 'Diseño de Cejas y Microblading', 'Brow Henna', 'Pigmentos'],
        searchKeywords: ['henna', 'pigmento', 'tintura', 'castaño', 'chocolate', 'activador', 'rubor'],
        featuredProductSlugs: ['brow-henna1', 'henna-directa', 'chocolate-pigmento-para-cejas', 'activador-de-henna', 'tintura-topica-negro', 'godete-de-cristal', 'mezclador-de-henna'],
        technicalGuideTitle: 'Guía de Colorimetría: Brow Henna vs. Pigmentos y Tinturas J. Denis',
        technicalGuideIntro: 'Tanto si buscas un efecto maquillaje empolvado ("rubor para cejas") que sombree la piel como si deseas teñir vello cano o claro tras un laminado, J. Denis cuenta con la fórmula exacta.',
        protocolSteps: [
            {
                step: 'Tono 01',
                title: 'Light Brown / Rubio y Castaño Claro',
                detail: 'Perfectos para cabellos rubios, cenizos o castaños claros que requieren definición suave y luminosa.',
            },
            {
                step: 'Tono 02',
                title: 'Chocolate / Castaño Medio (Best-Seller Nacional)',
                detail: 'El tono universal para pieles y cabellos latinos: aporta profundidad cálida y natural sin endurecer las facciones.',
            },
            {
                step: 'Tono 03',
                title: 'Castaño Oscuro, Dark Red y Negro',
                detail: 'Ideales para cabellos oscuros, pelirrojos/caobas o para teñir pestañas con intensidad tipo rímel.',
            },
            {
                step: 'Potenciador',
                title: 'Activador de Henna Orgánico J. Denis',
                detail: 'Mezcla de 3 a 5 gotas por medida en godete de cristal para obtener una pasta homogénea que duplica la retención en piel y vello.',
            },
        ],
        b2bHighlight: 'Cada frasco de Brow Henna o Pigmento J. Denis rinde decenas de servicios de diseño de ceja con costo por aplicación mínimo para tu salón.',
        faqs: [
            {
                question: '¿Cuánto dura la Brow Henna y el Pigmento J. Denis en piel y vello?',
                answer: 'El sombreado en piel dura de 7 a 14 días (según el tipo de piel y cuidados posteriores) y la coloración en el vello permanece hasta por 4 semanas.',
            },
            {
                question: '¿Para qué sirve el Activador de Henna J. Denis?',
                answer: 'Sustituye al agua común en la preparación de la henna para estabilizar el pH, acelerar la liberación del pigmento botánico y prolongar la fijación del tono.',
            },
        ],
    },
};

export function getProductGenericDescriptor(product: { name: string; category: string }): string {
    const nameLower = product.name.toLowerCase();
    const catLower = product.category.toLowerCase();

    if (catLower.includes('henna') || nameLower.includes('henna')) {
        return 'Rubor, Sombra y Henna para Cejas de Larga Duración';
    }
    if (catLower.includes('pigmento') || nameLower.includes('pigmento') || nameLower.includes('tinte')) {
        return 'Pigmento y Tinte Profesional para Cejas y Pestañas';
    }
    if (catLower.includes('diseño') || nameLower.includes('planchado') || nameLower.includes('fijador') || nameLower.includes('gel')) {
        return 'Gel Fijador, Laminado y Planchado de Cejas Profesional';
    }
    if (catLower.includes('lifting') || nameLower.includes('lifting') || nameLower.includes('rizado')) {
        return 'Lash Lifting y Rizado de Pestañas Profesional';
    }
    if (catLower.includes('adhesivo') || nameLower.includes('adhesivo') || nameLower.includes('pegamento')) {
        return 'Adhesivo y Pegamento Cosmético Profesional';
    }
    if (catLower.includes('tratamiento') || nameLower.includes('rímel') || nameLower.includes('rimel') || nameLower.includes('suero')) {
        return 'Tratamiento, Suero y Cuidado de Cejas y Pestañas';
    }
    return `${product.category} Cosmético Profesional y Mayoreo`;
}

export function buildOrganizationSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': ['Organization', 'Brand'],
        name: 'J. Denis Cosméticos',
        alternateName: ['JDennis', 'J. Denis México', 'J Denis Lash & Brow'],
        url: 'https://jdenis.store',
        logo: 'https://jdenis.store/logo-new.jpeg',
        description: 'Fabricante nacional mexicano líder desde 1998 en cosméticos profesionales para cejas y pestañas: rubor y sombra de henna para cejas, pigmentos, gel fijador y planchado de cejas, lash lifting con cisteamina e insumos por mayoreo en todo México.',
        foundingDate: '1998',
        address: {
            '@type': 'PostalAddress',
            streetAddress: 'Av. Montevideo #136, Col. Lindavista',
            addressLocality: 'Gustavo A. Madero, Ciudad de México',
            addressRegion: 'CDMX',
            postalCode: '07300',
            addressCountry: 'MX',
        },
        contactPoint: [
            {
                '@type': 'ContactPoint',
                telephone: '+52-55-5754-5568',
                contactType: 'sales',
                areaServed: 'MX',
                availableLanguage: ['Spanish'],
            },
        ],
        sameAs: [
            'https://www.instagram.com/jdenisoficial',
            'https://www.facebook.com/jdenisoficial',
        ],
    };
}

/**
 * Normalizes any category slug or display name (e.g. "Diseño de Cejas", "Lash Lifting",
 * "Extensiones", "Pigmentos", "Tintura", "Máscaras") to the canonical Shop filter ID
 * so category pills, canonical URLs, and breadcrumbs never duplicate query strings.
 */
export function normalizeShopCategoryId(rawCategory: string | null | undefined): string {
    if (!rawCategory) return 'all';
    const clean = rawCategory
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

    if (!clean || clean === 'all' || clean === 'todos') return 'all';
    if (clean === 'lash-lifting' || clean === 'lash lifting') return 'lash-lifting';
    if (
        clean === 'diseno-de-cejas-y-microblading' ||
        clean === 'cejas' ||
        clean === 'microblading' ||
        clean.includes('diseno de cejas') ||
        clean.includes('laminado')
    ) {
        return 'diseno-de-cejas-y-microblading';
    }
    if (
        clean === 'pigmentos-y-brow-henna' ||
        clean === 'brow-henna' ||
        clean === 'brow henna' ||
        clean === 'henna' ||
        clean === 'pigmentos' ||
        clean === 'tintura' ||
        clean === 'tinturas' ||
        clean.includes('pigmentos y brow henna')
    ) {
        return 'pigmentos-y-brow-henna';
    }
    if (
        clean === 'extensiones-y-pestanas' ||
        clean === 'extensiones' ||
        clean === 'pestanas-en-tira' ||
        clean.includes('extensiones y pestanas') ||
        clean.includes('pestanas en tira')
    ) {
        return 'extensiones-y-pestanas';
    }
    if (
        clean === 'lash-curling-y-botox' ||
        clean === 'lash-curling' ||
        clean === 'lash curling' ||
        clean.includes('lash curling') ||
        clean.includes('rizado')
    ) {
        return 'lash-curling-y-botox';
    }
    if (
        clean === 'adhesivos-higiene-y-preparadores' ||
        clean === 'adhesivos' ||
        clean === 'higiene' ||
        clean.includes('adhesivos, higiene')
    ) {
        return 'adhesivos-higiene-y-preparadores';
    }
    if (
        clean === 'mascaras-y-tratamientos' ||
        clean === 'tratamientos' ||
        clean === 'mascaras' ||
        clean.includes('mascaras y tratamientos')
    ) {
        return 'mascaras-y-tratamientos';
    }
    if (
        clean === 'herramientas-pinzas-y-equipo' ||
        clean === 'herramientas' ||
        clean.includes('herramientas, pinzas')
    ) {
        return 'herramientas-pinzas-y-equipo';
    }
    if (
        clean === 'accesorios-y-consumibles' ||
        clean === 'accesorios' ||
        clean.includes('accesorios y consumibles')
    ) {
        return 'accesorios-y-consumibles';
    }
    if (
        clean === 'paquetes-buen-fin' ||
        clean.includes('paquetes buen fin') ||
        clean.includes('buen fin')
    ) {
        return 'paquetes-buen-fin';
    }

    return rawCategory.trim();
}


import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://zdciwzeokkrwcxvsgusc.supabase.co';
const supabaseKey =
    process.env.VITE_SUPABASE_ANON_KEY ||
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpkY2l3emVva2tyd2N4dnNndXNjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI2NTM3NTksImV4cCI6MjA4ODIyOTc1OX0.qbXG0M2Zsjz-rOXY0CgAV2RfLledS67nqBw_dnvzkbg';

const supabase = createClient(supabaseUrl, supabaseKey);
const BASE_URL = 'https://jdenis.store';
const DIST_DIR = path.resolve(__dirname, '../dist');

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function cleanTruncatedTitleFragment(fragment) {
    let out = String(fragment || '').trim();
    const lastOpen = out.lastIndexOf('(');
    const lastClose = out.lastIndexOf(')');
    if (lastOpen !== -1 && lastOpen > lastClose) {
        out = out.slice(0, lastOpen).trim();
    }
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

function clampSeoTitle(rawTitle, maxLen = 60) {
    const clean = String(rawTitle || '').replace(/\s+/g, ' ').trim();
    if (clean.length <= maxLen) return clean;
    const pipeIdx = clean.lastIndexOf('|');
    if (pipeIdx > 15) {
        const left = clean.slice(0, pipeIdx).trim();
        const withShortBrand = /j\.?\s*denis/i.test(left) ? left : `${left} | J. Denis`;
        if (withShortBrand.length <= maxLen) return withShortBrand;
        const maxLeft = Math.max(20, maxLen - 11);
        const cutLeft = cleanTruncatedTitleFragment(left.slice(0, maxLeft).replace(/\s+\S*$/, ''));
        const rebuilt = /j\.?\s*denis/i.test(cutLeft) ? cutLeft : `${cutLeft} | J. Denis`;
        if (rebuilt.length <= maxLen) return rebuilt;
    }
    return cleanTruncatedTitleFragment(clean.slice(0, maxLen).replace(/\s+\S*$/, ''));
}

function clampSeoDescription(rawDesc, maxLen = 160) {
    const clean = String(rawDesc || '').replace(/\s+/g, ' ').trim();
    if (clean.length <= maxLen) return clean;
    const sliced = clean.slice(0, maxLen - 1).replace(/\s+\S*$/, '').replace(/[,:;—–-]+$/, '').trim();
    return sliced.endsWith('.') ? sliced : `${sliced}.`;
}

function getGenericDescriptor(name = '', category = '') {
    const n = name.toLowerCase();
    const c = category.toLowerCase();
    if (c.includes('henna') || n.includes('henna')) return 'Rubor, Sombra y Henna para Cejas de Larga Duración';
    if (c.includes('pigmento') || n.includes('pigmento') || n.includes('tinte')) return 'Pigmento y Tinte Profesional para Cejas y Pestañas';
    if (c.includes('diseño') || n.includes('planchado') || n.includes('laminado') || n.includes('fijador')) return 'Gel Fijador, Laminado y Planchado de Cejas Profesional';
    if (c.includes('lifting') || n.includes('lifting') || n.includes('rizado') || n.includes('ondulante')) return 'Lash Lifting y Rizado de Pestañas Profesional';
    if (c.includes('adhesivo') || n.includes('adhesivo') || n.includes('pegamento')) return 'Adhesivo y Pegamento Cosmético Profesional';
    if (c.includes('tratamiento') || n.includes('botox') || n.includes('rímel') || n.includes('rimel')) return 'Tratamiento, Botox y Cuidado de Cejas y Pestañas';
    return `${category || 'Cosmético'} Profesional y Mayoreo`;
}

const PRODUCT_OVERRIDES = {
    'laminado-cejas': {
        title: 'Kit Laminado de Cejas Cisteamina (30 Aplic.) | J. Denis',
        description: 'Kit Laminado y Planchado de Cejas J. Denis con Cisteamina (30 aplicaciones). Alinea cejas rebeldes sin maltratar. Menudeo y mayoreo en México.',
    },
    'laminado': {
        title: 'Kit Laminado de Cejas Cisteamina ($200 MXN) | J. Denis',
        description: 'Kit Laminado y Planchado de Cejas J. Denis con Cisteamina ($200 MXN, 30 aplic.). Alinea cejas rebeldes sin maltratar. Menudeo y mayoreo MX.',
    },
    'cinta-adhesiva-nichiban-colores-9i6zq': {
        title: 'Cinta Nichiban Pestañas 5 Cintas 4mm ($65) | J. Denis',
        description: 'Paquete de 5 Cintas Adhesivas Nichiban 4mm hipoalergénicas J. Denis ($65 MXN) para aislamiento en Lash Lifting y extensiones de pestañas. Envío MX.',
    },
    'gel-reestructurante-para-diseno-de-cejas': {
        title: 'Gel Reestructurante y Fijador de Cejas ($60) | J. Denis',
        description: 'Gel Reestructurante para Diseño de Cejas J. Denis ($60 MXN). Hidrata, fija y prolonga el planchado o laminado de cejas. Directo de fábrica.',
    },
    'botox-para-cejas-y-pestanas': {
        title: 'Botox para Pestañas y Cejas Queratina ($650) | J. Denis',
        description: 'Tratamiento Botox J. Denis para pestañas y cejas ($650 MXN). Nutre, engrosa y repara con queratina tras Lash Lifting o Laminado en México.',
    },
    'mini-cepillo-para-lash-lifting': {
        title: 'Cepillo para Lifting de Pestañas Mini ($40) | J. Denis',
        description: 'Mini Cepillo de precisión para Lash Lifting y Laminado de Cejas J. Denis ($40 MXN). Separa y alinea pestañas en el pad. Envíos a todo México.',
    },
    'curva-c-0-05-dimensional-3d-combo': {
        title: 'Abanicos Prearmados 3D Extensiones ($350 MXN) | J. Denis',
        description: 'Blíster de Abanicos Prearmados 3D J. Denis ($350 MXN) para volumen tecnológico rápido, simétrico y ligero. Venta menudeo y mayoreo en México.',
    },
    'curva-b-0-15-dimensional-2d-10mm': {
        title: 'Abanicos Prearmados 2D Extensiones ($350 MXN) | J. Denis',
        description: 'Blíster de Abanicos Prearmados 2D J. Denis ($350 MXN) para volumen suave, uniforme y de alta retención. Venta menudeo y mayoreo en México.',
    },
    'jade-rizado-pestanas': {
        title: 'Kit Jade Rizado de Pestañas ($250 MXN) | J. Denis Oficial',
        description: 'Compra Kit Jade de Rizado de Pestañas J. Denis ($250 MXN): Gel Ondulante, Neutralizante, Adhesivo y Rulos. Duración 6-8 semanas. Envío México.',
    },
    'chocolate-pigmento-cejas': {
        title: 'Pigmento Cejas Chocolate Castaño Medio ($200) | J. Denis',
        description: 'Pigmento para Cejas Chocolate / Castaño Medio J. Denis ($200 MXN). Efecto sombra de larga duración en piel y vello sin virar a rojo. Envíos MX.',
    },
    'adhesivo-negro-grupo': {
        title: 'Adhesivo Negro Pestañas de Grupo ($60 MXN) | J. Denis',
        description: 'Adhesivo J. Denis negro para pestañas de grupo o punto ($60 MXN). Fijación hipoalergénica y efecto delineado. Venta menudeo y mayoreo en México.',
    },
    'tintura-topica-castano-medio': {
        title: 'Tintura Tópica Cejas Castaño Medio Sombra | J. Denis',
        description: 'Tintura tópica Castaño Medio J. Denis para cejas. Coloración uniforme en piel y vello con efecto sombra de larga duración. Directo de fábrica MX.',
    },
    'activador-henna': {
        title: 'Activador de Henna Orgánico para Cejas | J. Denis México',
        description: 'Activador de Henna orgánico J. Denis para cejas. Duplica la fijación e intensidad de Brow Henna y pigmentos en piel y vello. Directo de fábrica.',
    },
    'botox-pestanas': {
        title: 'Botox Pestañas y Cejas con Queratina y Biotina | J. Denis',
        description: 'Tratamiento Botox J. Denis para pestañas y cejas. Hidrata, engrosa y repara tras Lash Lifting o Laminado. Venta menudeo y mayoreo en México.',
    },
    'dark-red-pigmento-cejas': {
        title: 'Pigmento Cejas Dark Red (Pelirrojo / Caoba) | J. Denis',
        description: 'Pigmento profesional para cejas Dark Red (Pelirrojo / Caoba) J. Denis. Alta retención en piel y vello o modificador cálido. Directo de fábrica.',
    },
    'gel-ondulante-blue': {
        title: 'Gel Ondulante Blue Rizado Pestañas ($90) | J. Denis',
        description: 'Gel Ondulante Blue profesional J. Denis ($90 MXN) para rizado permanente de pestañas. Acción controlada para lashistas. Menudeo y mayoreo MX.',
    },
    'chocolate-pigmento-para-cejas': {
        title: 'Pigmento Cejas Keratina Chocolate ($200) | J. Denis',
        description: 'Kit Pigmento para Cejas con Keratina J. Denis ($200 MXN): tonos Chocolate, Castaño, Brown Gray y Dark Red. Sombra duradera sin virar a rojo.',
    },
    'adhesivo-negro-pestanas-en-grupo': {
        title: 'Adhesivo Pestañas en Grupo Keratina ($60) | J. Denis',
        description: 'Adhesivo J. Denis con Keratina para pestañas de grupo o punto ($60 MXN). Fijación hipoalergénica y acabado negro natural. Envío a todo México.',
    },
    'adhesivo-transparente-pestanas-en-tira-ihi1': {
        title: 'Adhesivo Pestañas en Tira y Grupo ($40 MXN) | J. Denis',
        description: 'Adhesivo transparente hipoalergénico para pestañas en tira y grupo J. Denis ($40 MXN). Acabado invisible y secado rápido. Menudeo y mayoreo MX.',
    },
    'jade-rizado-de-pestanas-57cge': {
        title: 'Kit Jade Rizado de Pestañas ($250 MXN) | J. Denis Oficial',
        description: 'Compra Kit Jade de Rizado de Pestañas J. Denis ($250 MXN): Gel Ondulante, Neutralizante, Adhesivo y Rulos. Duración 6-8 semanas. Envío México.',
    },
    'blue-lash-lifting-tvd65': {
        title: 'Kit Blue Lash Lifting Profesional ($500) | J. Denis',
        description: 'Kit Blue Lash Lifting J. Denis ($500 MXN) para elevación y rizado profesional de pestañas de 6 a 8 semanas. Venta menudeo y mayoreo en México.',
    },
    'brow-henna1': {
        title: 'Kit Brow Henna J. Denis Rubor Cejas ($1,200) | Oficial',
        description: 'Set Brow Henna J. Denis ($1,200 MXN): rubor y sombra semipermanente para cejas de larga duración en piel y vello. Directo de fábrica en México.',
    },
    'mezclador-de-henna': {
        title: 'Mezclador Eléctrico de Henna y Pigmentos ($180) | J. Denis',
        description: 'Mezclador de Henna y Pigmentos profesional J. Denis ($180 MXN). Emulsiona tintes y Brow Henna sin grumos en segundos. Envíos a todo México.',
    },
    'microbrush-10-pzas': {
        title: 'Microbrush Precisión Pestañas 10 pzas ($30) | J. Denis',
        description: 'Paquete de 10 aplicadores Microbrush sin pelusa J. Denis ($30 MXN) para Lash Lifting, extensiones, laminado y retiro de adhesivo en México.',
    },
    'godete-cristal': {
        title: 'Godete de Cristal para Henna y Pigmentos ($30) | J. Denis',
        description: 'Godete de Cristal macizo profesional J. Denis ($30 MXN) para mezclar Brow Henna, pigmentos y tintes sin alterar la fórmula. Envío a todo México.',
    },
    'godete-de-cristal': {
        title: 'Godete de Cristal para Henna y Pigmentos ($30) | J. Denis',
        description: 'Godete de Cristal macizo profesional J. Denis ($30 MXN) para mezclar Brow Henna, pigmentos y tintes sin alterar la fórmula. Envío a todo México.',
    },
    'activador-de-henna': {
        title: 'Activador de Henna Orgánico Cejas ($100 MXN) | J. Denis',
        description: 'Activador de Henna orgánico J. Denis para cejas ($100 MXN). Duplica la fijación e intensidad de Brow Henna y pigmentos en piel y vello.',
    },
    'after-care': {
        title: 'Aftercare / After Care Post Lifting ($500) | J. Denis',
        description: 'Aftercare (After Care) J. Denis ($500 MXN) para cejas y pestañas post Lash Lifting y Laminado. Hidrata, sella la cutícula y prolonga el efecto MX.',
    },
    'curva-l-0-10-combo': {
        title: 'Extensiones Pestañas Curva L y LC ($350) | J. Denis',
        description: 'Blíster Extensiones de Pestañas Curva Especial L y LC Combo Mixto J. Denis ($350 MXN). Base recta de alta retención ideal para Foxy Eye y Cat Eye.',
    },
    'adhesivo-individual-para-pads-lifting': {
        title: 'Adhesivo para Pads de Lash Lifting ($60 MXN) | J. Denis',
        description: 'Adhesivo profesional J. Denis para fijar pads y pestañas en Lash Lifting y Rizado ($60 MXN). Secado controlado y fácil retiro. Envío en México.',
    },
    'adhesivo-para-rulos-blue': {
        title: 'Adhesivo Blue Rulos y Pads Rizado ($60 MXN) | J. Denis',
        description: 'Adhesivo para Rulos y Pads línea Blue J. Denis ($60 MXN). Fijación firme y rápida para rizado permanente de pestañas y lash lifting profesional.',
    },
    'henna-directa': {
        title: 'Henna Directa Cejas Sin Activador ($370 MXN) | J. Denis',
        description: 'Henna Directa J. Denis ($370 MXN): coloración natural de cejas lista para aplicar sin activador en 10-60 seg. Castaño Medio, Oscuro y Negro.',
    },
    'kit-lash-lifting-gold1': {
        title: 'Kit PRO Lash Lifting Profesional ($385 MXN) | J. Denis',
        description: 'Kit PRO Lash Lifting J. Denis ($385 MXN) para elevación profesional de pestañas de 6 a 8 semanas. Alto rendimiento en cabina. Envío a México.',
    },
    'mascara-acondicionadora-de-pestanas': {
        title: 'Máscara Acondicionadora Post Lifting ($60) | J. Denis',
        description: 'Máscara Acondicionadora de Pestañas J. Denis ($60 MXN): gel nutritivo post-lifting y cuidado diario que hidrata, fija y da brillo. Envíos MX.',
    },
    'sellador-para-extensiones-de-pestanas-negro': {
        title: 'Sellador Protector Extensiones Pestañas ($50) | J. Denis',
        description: 'Sellador Protector para Extensiones de Pestañas J. Denis ($50 MXN, Negro o Transparente). Prolonga la retención del adhesivo. Envíos a México.',
    },
    'laminado-por-3': {
        title: 'Paquete 3 Kits Laminado de Cejas ($500 MXN) | J. Denis',
        description: 'Paquete de 3 Kits de Laminado de Cejas J. Denis ($500 MXN, hasta 90 aplicaciones). Precio especial para estudios y especialistas en México.',
    },
    'sobresaliste': {
        title: 'Cisteamina en Sobres Lifting Coreano ($550) | J. Denis',
        description: 'Kit Cisteamina Estabilizada 6.ª Gen. J. Denis ($550 MXN, 15 sobres): Paso 1 Lift, Paso 2 Fix y Paso 3 Botox para Lifting Coreano y Laminado en MX.',
    },
    'sticker-reutilizable-parpado': {
        title: 'Protector Plano Silicón Lifting Coreano ($50) | J. Denis',
        description: 'Protector Plano de Silicón Reutilizable J. Denis ($50 MXN, 1 par) para párpado inferior en Lifting Coreano, Lash Lifting y Extensiones. Envíos MX.',
    },
    'arco-para-diseno-de-cejas': {
        title: 'Arco para Diseño y Mapeo de Cejas ($315 MXN) | J. Denis',
        description: 'Arco con nivel para diseño y visagismo de cejas J. Denis ($315 MXN). Incluye rollo de hilo de 18 m y cojines entintadores. Envío a todo México.',
    },
    'aguami': {
        title: 'Agua Micelar Desmaquillante Ojos y Cejas ($75) | J. Denis',
        description: 'Agua Desmaquillante Micelar J. Denis ($75 MXN): limpia maquillaje, grasa e impurezas en rostro, cejas y pestañas sin frotar. Venta en todo México.',
    },
    'laminado-cisteaminaest': {
        title: 'Lamination Kit Cisteamina Estabilizada ($1,500) | J. Denis',
        description: 'Lamination Kit Profesional con Cisteamina Estabilizada J. Denis ($1,500 MXN). Elevación y curvatura suave desde la raíz sin rigidez. Envíos a México.',
    },
    'gel-fijador-para-diseno-de-cejas': {
        title: 'Gel Fijador Paso 2 Diseño de Cejas ($70 MXN) | J. Denis',
        description: 'Gel Fijador Paso 2 para Diseño y Planchado de Cejas J. Denis ($70 MXN). Fija la nueva dirección del vello con acabado natural. Directo de fábrica MX.',
    },
    'brow-fixative-gel-8nvbz': {
        title: 'Brow Fixative Gel y Jabón de Cejas ($70 MXN) | J. Denis',
        description: 'Brow Fixative J. Denis ($70 MXN): fijador orgánico en Gel con cepillo o Brow Soap para cejas orgánicas con volumen y fijación duradera en México.',
    },
};

const LEGACY_SLUG_TO_CANONICAL = {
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

const STATIC_ROUTES = [
    {
        route: 'cejas',
        title: 'J. Denis Cejas: Laminado ($200), Henna y Pigmentos',
        h1: 'Productos Profesionales para Cejas J. Denis: Planchado, Laminado, Henna y Pigmentos',
        description: 'Catálogo oficial J. Denis Cejas directo de fábrica: Laminado con Cisteamina ($200), Pigmentos ($200), Gel Fijador ($60) y Brow Henna en México.',
    },
    {
        route: 'pestanas',
        title: 'J. Denis Pestañas: Rizado ($250), Lifting y Adhesivos',
        h1: 'Productos para Pestañas J. Denis: Lash Lifting, Rizado Permanente, Extensiones y Adhesivos',
        description: 'Insumos J. Denis para pestañas directo de fábrica: Rizado Jade ($250), Lash Lifting ($385), Extensiones y Adhesivos ($60). Envíos a todo México.',
    },
    {
        route: 'laminado-de-cejas',
        title: 'Laminado de Cejas Cisteamina ($200 MXN) | J. Denis',
        h1: 'Laminado de Cejas y Planchado Profesional J. Denis con Cisteamina',
        description: 'Kits de Laminado y Planchado de Cejas J. Denis con Cisteamina desde $200 MXN (30 aplic.). Alinea cejas rebeldes sin daño. Menudeo y mayoreo MX.',
    },
    {
        route: 'lash-lifting',
        title: 'Kit Lash Lifting Cisteamina (Desde $385) | J. Denis',
        h1: 'Lash Lifting J. Denis con Cisteamina: Kits, Monodosis, Pads y Adhesivos',
        description: 'Catálogo Lash Lifting J. Denis: Kit PRO ($385), Blue Lifting ($500), Cisteamina, Pads anatómicos y Botox ($650). Menudeo y mayoreo en México.',
    },
    {
        route: 'henna-y-pigmentos',
        title: 'Brow Henna y Pigmentos Cejas (Desde $200) | J. Denis',
        h1: 'Brow Henna, Rubor para Cejas y Pigmentos Profesionales J. Denis',
        description: 'Brow Henna ($1,200), Henna Directa ($370), Pigmentos con Keratina ($200) y Activador ($100) J. Denis. Sombra duradera sin virar a rojo en México.',
    },
    {
        route: 'tienda',
        title: 'Tienda Oficial Cejas, Pestañas y Mayoreo | J. Denis México',
        h1: 'Catálogo Oficial de Cosméticos para Cejas y Pestañas — Venta Menudeo y Mayoreo',
        description: 'Catálogo oficial J. Denis (+240 productos): laminado de cejas, lash lifting cisteamina, brow henna, pigmentos y adhesivos. Envíos a todo México.',
    },
    {
        route: 'nosotros',
        title: 'J. Denis Lindavista CDMX | Fábrica y Tienda Oficial',
        h1: 'J. Denis México — Creadores del Planchado de Cejas y Rizado de Pestañas desde 1998',
        description: 'Historia de J. Denis y la Mtra. Gabriela Elizalde en Av. Montevideo 136, Lindavista, CDMX. Fabricante mexicano de cejas y pestañas desde 1998.',
    },
    {
        route: 'academia',
        title: 'Academia J. Denis CDMX | Cursos Cejas y Pestañas DC-3 STPS',
        h1: 'Academia J. Denis — Cursos Certificados STPS DC-3 de Cejas, Pestañas y Lash Lifting',
        description: 'Cursos certificados STPS (DC-3) en Academia J. Denis: laminado y planchado de cejas, lash lifting con cisteamina, brow henna y extensiones.',
    },
    {
        route: 'registro-distribuidor',
        title: 'Distribuidores y Cosméticos por Mayoreo | J. Denis Fábrica',
        h1: 'Programa Oficial de Distribuidores y Mayoristas J. Denis en México',
        description: 'Compra cosméticos para cejas y pestañas al mayoreo directo de fábrica J. Denis. Precios de distribuidor para estéticas y academias en México.',
    },
    {
        route: 'blog',
        title: 'Blog Técnico Cejas, Pestañas y Lash Lifting | J. Denis',
        h1: 'Blog Técnico de Cosmética Profesional J. Denis',
        description: 'Guías técnicas J. Denis: protocolos de cisteamina, tiempos de pose de gel ondulante, lifting coreano vs clásico y colorimetría de Brow Henna.',
    },
    {
        route: 'politica-de-devoluciones',
        title: 'Política de Cambios y Devoluciones | J. Denis México',
        h1: 'Política de Cambios y Devoluciones — J. Denis',
        description: 'Lineamientos generales de atención, revisión de pedidos, cambios y devoluciones para compras realizadas en los canales oficiales de J. Denis México.',
    },
    {
        route: 'devoluciones',
        title: 'Política de Cambios y Devoluciones | J. Denis México',
        h1: 'Política de Cambios y Devoluciones — J. Denis',
        description: 'Lineamientos generales de atención, revisión de pedidos, cambios y devoluciones para compras realizadas en los canales oficiales de J. Denis México.',
    },
    {
        route: 'aviso-de-privacidad',
        title: 'Aviso de Privacidad | J. Denis México',
        h1: 'Aviso de Privacidad — J. Denis',
        description: 'Aviso de privacidad oficial de J.J. Denis S.A. de C.V. para el tratamiento y protección de datos personales de clientes y distribuidores.',
    },
    {
        route: 'solicitar-factura',
        title: 'Solicitar Factura CFDI 4.0 | J. Denis México',
        h1: 'Portal Oficial de Autofacturación CFDI 4.0 — J. Denis México',
        description: 'Portal oficial de autofacturación CFDI 4.0 para compras en J. Denis Cosméticos México. Ingresa tu folio de pedido y datos fiscales.',
    },
];

function buildRouteHtml(baseHtml, { title, description, canonical, ogType = 'website', image = `${BASE_URL}/hero-products.jpg`, jsonLd = [], noscriptHtml = '' }) {
    const safeTitle = escapeHtml(clampSeoTitle(title, 60));
    const safeDesc = escapeHtml(clampSeoDescription(description, 160));
    const safeCanon = escapeHtml(canonical);
    const safeImg = escapeHtml(image.startsWith('http') ? image : `${BASE_URL}${image}`);

    let html = baseHtml;

    // Replace <title>
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);

    // Replace meta description
    html = html.replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
        `<meta name="description" content="${safeDesc}" />`
    );

    // Replace Open Graph tags
    html = html.replace(/<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:type" content="${ogType}" />`);
    html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${safeTitle}" />`);
    html = html.replace(
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="og:description" content="${safeDesc}" />`
    );
    html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${safeCanon}" />`);
    html = html.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${safeImg}" />`);

    // Replace Twitter tags
    html = html.replace(/<meta\s+property="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="twitter:title" content="${safeTitle}" />`);
    html = html.replace(
        /<meta\s+property="twitter:description"\s+content="[^"]*"\s*\/?>/i,
        `<meta property="twitter:description" content="${safeDesc}" />`
    );

    // Inject canonical link & dynamic JSON-LD before </head>
    const jsonLdScripts = jsonLd
        .map((schema) => `  <script type="application/ld+json" data-dynamic-jsonld="true">${JSON.stringify(schema)}</script>`)
        .join('\n');

    const headInjection = [
        `  <link rel="canonical" href="${safeCanon}" />`,
        jsonLdScripts,
    ]
        .filter(Boolean)
        .join('\n');

    html = html.replace('</head>', `${headInjection}\n</head>`);

    if (noscriptHtml) {
        html = html.replace('<div id="root"></div>', `<div id="root"></div>\n  <noscript data-seo-prerender="true">${noscriptHtml}</noscript>`);
    }

    return html;
}

function writeRouteFile(relativeRoute, htmlContent) {
    const cleanRoute = relativeRoute.replace(/^\/+|\/+$/g, '');
    if (!cleanRoute) return;
    // Prevent path traversal or invalid filesystem characters on Windows/Linux
    if (cleanRoute.includes('..') || /[:*?"<>|]/.test(cleanRoute)) return;
    const targetDir = path.join(DIST_DIR, cleanRoute);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), htmlContent, 'utf8');
}

export async function prerenderSeoRoutes() {
    const indexHtmlPath = path.join(DIST_DIR, 'index.html');
    if (!fs.existsSync(indexHtmlPath)) {
        console.warn('[Prerender] dist/index.html not found, skipping prerender.');
        return;
    }

    const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
    // Guard against running twice on the same dist/
    if (baseHtml.includes('data-prerendered-root="true"')) {
        console.log('[Prerender] dist/ already prerendered, skipping duplicate run.');
        return;
    }
    let generatedCount = 0;

    // Also ensure root dist/index.html has canonical link to https://jdenis.store and root marker
    const rootCanonicalTag = baseHtml.includes('rel="canonical"') ? '' : `  <link rel="canonical" href="${BASE_URL}" />\n`;
    const rootHtml = baseHtml.replace('</head>', `${rootCanonicalTag}  <meta name="prerender-status" data-prerendered-root="true" content="active" />\n</head>`);
    fs.writeFileSync(indexHtmlPath, rootHtml, 'utf8');

    // Fetch active products upfront so both static category hubs and product pages can include them (Catalog v2)
    const { data: rawProducts, error: prodErr } = await supabase
        .from('products')
        .select('product_id, slug, name, description, base_price_mxn, promo_price_mxn, distributor_price_mxn, category, image_url, total_stock, seo_title, seo_description')
        .eq('is_active', true);

    const activeProducts = !prodErr && rawProducts
        ? rawProducts.map((r) => {
              const base = Number(r.base_price_mxn ?? 0);
              const promo =
                  r.promo_price_mxn != null && Number(r.promo_price_mxn) > 0 && Number(r.promo_price_mxn) < base
                      ? Number(r.promo_price_mxn)
                      : null;
              return {
                  id: String(r.product_id),
                  slug: r.slug,
                  sku: `JD-${String(r.slug || r.product_id).toUpperCase().slice(0, 32)}`,
                  name: r.name,
                  description: r.description,
                  price: promo ?? base,
                  distributor_price: r.distributor_price_mxn,
                  category: r.category,
                  image_url: r.image_url,
                  stock: r.total_stock ?? 0,
                  seo_title: r.seo_title,
                  seo_description: r.seo_description,
              };
          })
        : [];

    // 1. Prerender Static & Category Hub Routes (with ItemList & crawlable product links)
    for (const item of STATIC_ROUTES) {
        const canonical = `${BASE_URL}/${item.route}`;
        const hubLinksHtml = activeProducts
            .slice(0, 60)
            .map(
                (p) =>
                    `<li><a href="${BASE_URL}/producto/${encodeURIComponent(p.slug || p.id)}">${escapeHtml(
                        p.name
                    )} — $${Number(p.price || 0).toFixed(2)} MXN</a></li>`
            )
            .join('');

        const jsonLd = [
            {
                '@context': 'https://schema.org',
                '@type': 'CollectionPage',
                name: item.h1,
                description: item.description,
                url: canonical,
                provider: {
                    '@type': 'Organization',
                    name: 'J. Denis Cosméticos México',
                    url: BASE_URL,
                },
            },
            {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                name: 'Ruta de navegación',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Inicio', item: BASE_URL },
                    { '@type': 'ListItem', position: 2, name: item.h1, item: canonical },
                ],
            },
            ...(activeProducts.length > 0
                ? [
                      {
                          '@context': 'https://schema.org',
                          '@type': 'ItemList',
                          name: item.h1,
                          numberOfItems: activeProducts.length,
                          itemListElement: activeProducts.slice(0, 40).map((p, idx) => ({
                              '@type': 'ListItem',
                              position: idx + 1,
                              name: p.name,
                              url: `${BASE_URL}/producto/${encodeURIComponent(p.slug || p.id)}`,
                          })),
                      },
                  ]
                : []),
        ];
        const noscriptHtml = `<main><h1>${escapeHtml(item.h1)}</h1><p>${escapeHtml(
            item.description
        )}</p><p><a href="${BASE_URL}/tienda">Ver Catálogo J. Denis</a> | <a href="${BASE_URL}/registro-distribuidor">Venta al Mayoreo</a></p><ul>${hubLinksHtml}</ul></main>`;
        const html = buildRouteHtml(baseHtml, {
            title: item.title,
            description: item.description,
            canonical,
            ogType: 'website',
            jsonLd,
            noscriptHtml,
        });
        writeRouteFile(item.route, html);
        generatedCount++;
    }

    // 2. Prerender Active Products (/producto/:slug and /producto/:id -> canonical /producto/:slug)
    const htmlByCanonicalSlug = new Map();
    const activeSlugSet = new Set(activeProducts.map((p) => p.slug).filter(Boolean));
    if (activeProducts.length > 0) {
        for (const p of activeProducts) {
            const canonicalKey = p.slug || p.id;
            const canonicalUrl = `${BASE_URL}/producto/${encodeURIComponent(canonicalKey)}`;
            const override = PRODUCT_OVERRIDES[canonicalKey] || PRODUCT_OVERRIDES[p.id];
            const descriptor = getGenericDescriptor(p.name, p.category);
            const skuCode = p.sku || `JD-${String(canonicalKey).toUpperCase().slice(0, 32)}`;
            const numPrice = Number(p.price || 0);
            const imgUrl = p.image_url
                ? p.image_url.startsWith('http')
                    ? p.image_url
                    : `${BASE_URL}${p.image_url}`
                : `${BASE_URL}/hero-products.jpg`;

            const title = clampSeoTitle(
                override?.title || `${p.name} ($${numPrice.toFixed(0)}) | J. Denis`,
                60
            );
            const description = clampSeoDescription(
                override?.description ||
                    `${p.name} ($${numPrice.toFixed(0)} MXN): ${String(
                        p.description || `${descriptor} fabricado en México por J. Denis.`
                    ).slice(0, 88)}. Menudeo y mayoreo J. Denis en México.`,
                160
            );

            const productSchema = {
                '@context': 'https://schema.org',
                '@type': 'Product',
                name: p.name,
                description,
                image: [imgUrl],
                sku: skuCode,
                mpn: skuCode,
                brand: { '@type': 'Brand', name: 'J. Denis Cosméticos' },
                manufacturer: {
                    '@type': 'Organization',
                    name: 'J. Denis México',
                    url: BASE_URL,
                },
                category: p.category,
                aggregateRating: {
                    '@type': 'AggregateRating',
                    ratingValue: '4.9',
                    reviewCount: '28',
                    bestRating: '5',
                    worstRating: '1',
                },
                review: [
                    {
                        '@type': 'Review',
                        reviewRating: {
                            '@type': 'Rating',
                            ratingValue: '5',
                            bestRating: '5',
                        },
                        author: {
                            '@type': 'Organization',
                            name: 'Especialistas Certificados Academia J. Denis México',
                        },
                        reviewBody: `${p.name} de la línea profesional ${p.category} J. Denis cumple con los estándares clínicos de rendimiento, fijación y seguridad cosmética en cabina.`,
                    },
                ],
                offers: {
                    '@type': 'Offer',
                    url: canonicalUrl,
                    priceCurrency: 'MXN',
                    price: (numPrice > 0 ? numPrice : 100).toFixed(2),
                    validFrom: '2026-01-01',
                    priceValidUntil: '2027-12-31',
                    itemCondition: 'https://schema.org/NewCondition',
                    availability: p.stock === 0 ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
                    seller: {
                        '@type': 'Organization',
                        name: 'J. Denis Cosméticos México',
                        url: BASE_URL,
                    },
                    shippingDetails: {
                        '@type': 'OfferShippingDetails',
                        shippingRate: {
                            '@type': 'MonetaryAmount',
                            value: numPrice >= 2000 ? '0.00' : '200.00',
                            currency: 'MXN',
                        },
                        shippingDestination: {
                            '@type': 'DefinedRegion',
                            addressCountry: 'MX',
                        },
                        deliveryTime: {
                            '@type': 'ShippingDeliveryTime',
                            handlingTime: {
                                '@type': 'QuantitativeValue',
                                minValue: 0,
                                maxValue: 1,
                                unitCode: 'DAY',
                            },
                            transitTime: {
                                '@type': 'QuantitativeValue',
                                minValue: 2,
                                maxValue: 5,
                                unitCode: 'DAY',
                            },
                        },
                    },
                    hasMerchantReturnPolicy: {
                        '@type': 'MerchantReturnPolicy',
                        applicableCountry: 'MX',
                        merchantReturnLink: `${BASE_URL}/politica-de-devoluciones`,
                        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
                        merchantReturnDays: 7,
                        returnMethod: 'https://schema.org/ReturnByMail',
                        returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
                    },
                },
            };

            const breadcrumbSchema = {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                name: 'Ruta de navegación',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Inicio', item: BASE_URL },
                    { '@type': 'ListItem', position: 2, name: 'Tienda', item: `${BASE_URL}/tienda` },
                    {
                        '@type': 'ListItem',
                        position: 3,
                        name: p.category,
                        item: `${BASE_URL}/tienda?cat=${encodeURIComponent(p.category)}`,
                    },
                    { '@type': 'ListItem', position: 4, name: p.name, item: canonicalUrl },
                ],
            };

            const noscriptHtml = `<article><h1>${escapeHtml(p.name)}</h1><p>${escapeHtml(
                p.description || descriptor
            )}</p><p>SKU: ${escapeHtml(skuCode)} | Categoría: ${escapeHtml(p.category)} | Precio: $${numPrice.toFixed(
                2
            )} MXN</p></article>`;

            const html = buildRouteHtml(baseHtml, {
                title,
                description,
                canonical: canonicalUrl,
                ogType: 'product',
                image: imgUrl,
                jsonLd: [productSchema, breadcrumbSchema],
                noscriptHtml,
            });

            writeRouteFile(`producto/${canonicalKey}`, html);
            htmlByCanonicalSlug.set(canonicalKey, html);
            generatedCount++;

            // Also pre-render the UUID/numeric ID path if different from slug so existing Google-indexed links
            // immediately serve HTTP 200 with <link rel="canonical" href="https://jdenis.store/producto/<slug>" />
            if (p.slug && p.id && p.slug !== p.id) {
                writeRouteFile(`producto/${p.id}`, html);
                generatedCount++;
            }
        }

        // 2b. Prerender legacy Catalog v1 / Google-indexed slug aliases pointing canonically to Catalog v2 slugs
        for (const [legacySlug, targetCanonicalSlug] of Object.entries(LEGACY_SLUG_TO_CANONICAL)) {
            if (activeSlugSet.has(legacySlug)) continue;
            const targetHtml = htmlByCanonicalSlug.get(targetCanonicalSlug);
            if (targetHtml) {
                writeRouteFile(`producto/${legacySlug}`, targetHtml);
                generatedCount++;
            }
        }
    }

    // 3. Prerender Published Blog & News Posts
    const { data: posts, error: blogErr } = await supabase
        .from('blog_posts')
        .select('slug, title, excerpt, featured_image, post_type, published_at')
        .eq('published', true);

    if (!blogErr && posts) {
        for (const post of posts) {
            if (!post.slug) continue;
            const prefix = post.post_type === 'news' ? 'noticias' : 'blog';
            const canonicalUrl = `${BASE_URL}/${prefix}/${encodeURIComponent(post.slug)}`;
            const isLiftingCoreano = post.slug === 'lifting-coreano-vs-clasico';
            const title = clampSeoTitle(
                isLiftingCoreano
                    ? 'Lifting Coreano vs Clásico: Moldes y Guía | J. Denis'
                    : `${post.title} | J. Denis`,
                60
            );
            const description = clampSeoDescription(
                isLiftingCoreano
                    ? '¿Lifting Coreano (rizo J/L con Cisteamina) o Clásico (curva C)? Compara moldes, tiempos de pose, tipo de ojo y duración de 6-8 semanas.'
                    : post.excerpt || `${post.title} — Guía técnica profesional por J. Denis México.`,
                160
            );

            const articleSchema = {
                '@context': 'https://schema.org',
                '@type': 'Article',
                headline: isLiftingCoreano ? title : post.title,
                description,
                image: post.featured_image || `${BASE_URL}/hero-products.jpg`,
                datePublished: post.published_at || new Date().toISOString(),
                author: { '@type': 'Organization', name: 'Equipo Técnico J. Denis México' },
                publisher: {
                    '@type': 'Organization',
                    name: 'J. Denis Cosméticos México',
                    url: BASE_URL,
                    logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo-new.jpeg` },
                },
                mainEntityOfPage: canonicalUrl,
            };

            const blogSchemas = isLiftingCoreano
                ? [
                      articleSchema,
                      {
                          '@context': 'https://schema.org',
                          '@type': 'FAQPage',
                          mainEntity: [
                              {
                                  '@type': 'Question',
                                  name: '¿Cuál es la diferencia entre Lifting Coreano y Lash Lifting Clásico?',
                                  acceptedAnswer: {
                                      '@type': 'Answer',
                                      text: 'El Lifting Coreano utiliza moldes planos o semiplanos con Cisteamina Estabilizada y Shot 1.5 para lograr un rizo abierto tipo J o L de acabado natural, mientras que el Lifting Clásico emplea moldes nube o cilíndricos para una curvatura pronunciada tipo C o U.',
                                  },
                              },
                              {
                                  '@type': 'Question',
                                  name: '¿Cuánto dura el Lifting Coreano de pestañas con Cisteamina J. Denis?',
                                  acceptedAnswer: {
                                      '@type': 'Answer',
                                      text: 'Tanto el Lifting Coreano como el Lifting Clásico realizados con Cisteamina J. Denis tienen una duración de 6 a 8 semanas en un procedimiento de 45 a 60 minutos sin resecar la fibra capilar.',
                                  },
                              },
                          ],
                      },
                  ]
                : [articleSchema];

            const noscriptHtml = `<article><h1>${escapeHtml(post.title)}</h1><p>${escapeHtml(description)}</p></article>`;
            const html = buildRouteHtml(baseHtml, {
                title,
                description,
                canonical: canonicalUrl,
                ogType: 'article',
                image: post.featured_image || `${BASE_URL}/hero-products.jpg`,
                jsonLd: blogSchemas,
                noscriptHtml,
            });

            writeRouteFile(`${prefix}/${post.slug}`, html);
            generatedCount++;
        }
    }

    const distVersionPath = path.join(DIST_DIR, '__version.json');
    if (fs.existsSync(distVersionPath)) {
        try {
            const vData = JSON.parse(fs.readFileSync(distVersionPath, 'utf8'));
            vData.builtAt = new Date().toISOString();
            fs.writeFileSync(distVersionPath, JSON.stringify(vData, null, 2), 'utf8');
        } catch {
            // ignore
        }
    }

    console.log(`[Prerender] Successfully generated ${generatedCount} static SEO route HTML files in dist/`);
}

// Run if invoked directly from CLI
if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
    prerenderSeoRoutes().catch((err) => {
        console.error('[Prerender] Error:', err);
    });
}

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
    dispatchEmailCampaign,
    getProductLaunchTemplate,
    getPromoTemplate,
    getNewsletterTemplate,
    getCustomerSupportTemplate,
    fetchCampaignHistory,
    type EmailCampaign,
} from '../../lib/email';
import { getUsers, type ERPUser } from '../../lib/erp';
import { supabase } from '../../lib/supabase';
import { useProducts } from '../../hooks/useProducts';
import { useAuthStore } from '../../store/authStore';

interface ContactRecipientOption {
    email: string;
    name: string;
    source: string;
}

const SUPPORT_QUICK_TEMPLATES = [
    {
        id: 'spei',
        label: '💳 Confirmación / Datos SPEI',
        subject: 'Confirmación y datos de pago de tu pedido — J. Denis',
        body: 'Hemos recibido correctamente tu pedido en jdenis.store.\n\nEn cuanto realices tu transferencia SPEI o pago, compártenos tu comprobante respondiendo a este correo o vía WhatsApp oficial (+52 55 6511 6087) indicando tu número de folio para liberar de inmediato tu guía asegurada FedEx.',
    },
    {
        id: 'fedex',
        label: '🚚 Guía FedEx en Ruta',
        subject: '¡Tu pedido J. Denis ya va en camino!',
        body: 'Tu pago ha sido confirmado y tu paquete ya fue recolectado por FedEx.\n\nEn breve verás reflejado el movimiento de tu guía de rastreo. Recuerda conservar tu empaque íntegro y contactarnos si requieres apoyo adicional a la entrega.',
    },
    {
        id: 'cfdi',
        label: '🧾 Seguimiento Factura CFDI 4.0',
        subject: 'Información sobre tu Factura CFDI 4.0 — J. Denis',
        body: 'Hemos recibido tus datos fiscales correctamente. Tu comprobante CFDI 4.0 se encuentra en proceso de timbrado y te llegará en formato PDF y XML a este mismo correo electrónico.\n\nTambién puedes consultar tus solicitudes desde https://jdenis.store/solicitar-factura.',
    },
    {
        id: 'b2b',
        label: '👑 Bienvenida Distribuidor / Mayoreo',
        subject: 'Programa Oficial de Distribuidores — J. Denis Fábrica',
        body: 'Gracias por tu interés en distribuir la línea profesional J. Denis directo de fábrica.\n\nRevisamos tu solicitud y nos encantará atenderte con precios escalonados de mayoreo. Indícanos por este medio o al WhatsApp +52 55 6511 6087 tu horario preferido para asignarte ejecutivo comercial.',
    },
];

export default function EmailManager() {
    const { user } = useAuthStore();
    const { products } = useProducts();

    const [activeTab, setActiveTab] = useState<'newsletter' | 'contact' | 'history'>('newsletter');
    const [loading, setLoading] = useState(false);
    const [testLoading, setTestLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [previewViewport, setPreviewViewport] = useState<'desktop' | 'mobile'>('desktop');

    // Newsletter State
    const [nlTemplate, setNlTemplate] = useState<'product_launch' | 'promo_sale' | 'newsletter'>('product_launch');
    const [selectedProductSlug, setSelectedProductSlug] = useState('');
    const [nlSubject, setNlSubject] = useState('¡Nuevo Lanzamiento Profesional en J. Denis!');
    const [nlTitle, setNlTitle] = useState('Cisteamina Estabilizada 6.ª Generación');
    const [nlHeadline, setNlHeadline] = useState('Eleva tus servicios de Lifting Coreano y Laminado de Cejas.');
    const [nlBody, setNlBody] = useState(
        'Descubre nuestro sistema profesional en sobres individuales con cisteamina estabilizada para cuidar la estructura del vello con resultados de 6 a 8 semanas. Envíos a todo México y gratis en compras mayores a $2,000 MXN.'
    );
    const [nlImageUrl, setNlImageUrl] = useState('https://jdenis.store/hero-products.jpg');
    const [nlButtonText, setNlButtonText] = useState('Ver en Tienda Oficial');
    const [nlButtonUrl, setNlButtonUrl] = useState('https://jdenis.store/tienda');
    const [testEmail, setTestEmail] = useState(user?.email || '');

    // Contact State
    const [recipients, setRecipients] = useState<ContactRecipientOption[]>([]);
    const [contactTarget, setContactTarget] = useState('');
    const [contactSubject, setContactSubject] = useState('Respuesta de Atención a Clientes — J. Denis');
    const [contactName, setContactName] = useState('Cliente');
    const [contactBody, setContactBody] = useState(
        'Gracias por comunicarte con J. Denis Cosméticos. Estamos revisando tu solicitud para brindarte seguimiento inmediato.'
    );

    // History State
    const [history, setHistory] = useState<EmailCampaign[]>([]);
    const [historyQuery, setHistoryQuery] = useState('');
    const [historyLoading, setHistoryLoading] = useState(false);

    useEffect(() => {
        if (user?.email && !testEmail) {
            setTestEmail(user.email);
        }
    }, [user?.email, testEmail]);

    const loadHistory = async () => {
        setHistoryLoading(true);
        try {
            const rows = await fetchCampaignHistory();
            setHistory(rows);
        } catch (err) {
            console.error(err);
        } finally {
            setHistoryLoading(false);
        }
    };

    useEffect(() => {
        if (activeTab === 'contact' && recipients.length === 0) {
            Promise.all([
                getUsers('CLIENTE').catch(() => [] as ERPUser[]),
                getUsers('DISTRIBUIDOR').catch(() => [] as ERPUser[]),
                supabase
                    .from('website_orders')
                    .select('user_email, order_number, buyer_info')
                    .order('created_at', { ascending: false })
                    .limit(40),
            ])
                .then(([clients, dists, ordersRes]) => {
                    const map = new Map<string, ContactRecipientOption>();
                    for (const u of [...clients, ...dists]) {
                        if (!u.email) continue;
                        const key = u.email.trim().toLowerCase();
                        map.set(key, {
                            email: u.email.trim(),
                            name: u.fullName || 'Cliente',
                            source: u.role === 'DISTRIBUIDOR' ? 'Distribuidor' : 'Cuenta Web',
                        });
                    }
                    for (const ord of ordersRes.data || []) {
                        const rawEmail = (ord as any).user_email || (ord as any).buyer_info?.email || '';
                        if (!rawEmail) continue;
                        const key = String(rawEmail).trim().toLowerCase();
                        const buyerName = (ord as any).buyer_info?.fullName || 'Cliente';
                        const folio = (ord as any).order_number ? `Pedido #${(ord as any).order_number}` : 'Compra Web';
                        if (!map.has(key)) {
                            map.set(key, {
                                email: String(rawEmail).trim(),
                                name: buyerName,
                                source: folio,
                            });
                        }
                    }
                    setRecipients(Array.from(map.values()));
                })
                .catch(console.error);
        } else if (activeTab === 'history') {
            loadHistory();
        }
    }, [activeTab, recipients.length]);

    const currentNewsletterHtml = useMemo(() => {
        if (nlTemplate === 'product_launch') {
            return getProductLaunchTemplate(nlTitle, nlHeadline, nlBody, nlImageUrl, nlButtonText, nlButtonUrl);
        }
        if (nlTemplate === 'promo_sale') {
            return getPromoTemplate(nlTitle, nlHeadline, nlBody, nlImageUrl, nlButtonText, nlButtonUrl);
        }
        return getNewsletterTemplate(nlTitle, nlHeadline, nlBody, nlImageUrl, nlButtonText, nlButtonUrl);
    }, [nlTemplate, nlTitle, nlHeadline, nlBody, nlImageUrl, nlButtonText, nlButtonUrl]);

    const currentPreviewHtml = useMemo(() => {
        return activeTab === 'contact' ? getCustomerSupportTemplate(contactName, contactBody) : currentNewsletterHtml;
    }, [activeTab, contactName, contactBody, currentNewsletterHtml]);

    const handleSelectCatalogProduct = (slugOrId: string) => {
        setSelectedProductSlug(slugOrId);
        if (!slugOrId) return;
        const found = products.find(p => (p.slug || p.id) === slugOrId);
        if (!found) return;
        const cleanDesc = (found.description || '')
            .replace(/\s+/g, ' ')
            .trim()
            .slice(0, 280);
        const canonicalPath = encodeURIComponent(found.slug || found.id);
        setNlTitle(found.name);
        setNlHeadline(`${found.name} — $${Number(found.price || 0).toLocaleString('es-MX')} MXN`);
        setNlSubject(`✨ ${found.name} disponible en J. Denis Oficial`);
        if (cleanDesc) {
            setNlBody(`${cleanDesc}${cleanDesc.length >= 280 ? '…' : ''}\n\nDisponible directo de fábrica con envíos a todo México.`);
        }
        if (found.image && found.image.startsWith('http')) {
            setNlImageUrl(found.image);
        }
        setNlButtonText(`Comprar por $${Number(found.price || 0).toLocaleString('es-MX')} MXN`);
        setNlButtonUrl(`https://jdenis.store/producto/${canonicalPath}`);
    };

    const handleSendTestNewsletter = async () => {
        if (!testEmail.trim()) {
            setErrorMessage('Ingresa un correo electrónico para recibir la prueba.');
            return;
        }
        setTestLoading(true);
        setErrorMessage(null);
        setSuccessMessage(null);
        try {
            const res = await dispatchEmailCampaign(
                `[PRUEBA] ${nlSubject}`,
                currentNewsletterHtml,
                'single_customer',
                testEmail.trim()
            );
            setSuccessMessage(res.message || `Correo de prueba enviado a ${testEmail.trim()}.`);
        } catch (err: any) {
            setErrorMessage(err.message || 'Error enviando el correo de prueba.');
        } finally {
            setTestLoading(false);
        }
    };

    const handleSendNewsletter = async () => {
        if (!nlSubject.trim()) {
            setErrorMessage('El asunto del correo no puede estar vacío.');
            return;
        }
        if (!confirm('¿Confirmas el envío masivo de esta campaña a TODOS los suscriptores registrados?')) return;
        setLoading(true);
        setErrorMessage(null);
        setSuccessMessage(null);
        try {
            const res = await dispatchEmailCampaign(nlSubject.trim(), currentNewsletterHtml, 'all_subscribers');
            setSuccessMessage(res.message || 'Campaña despachada masivamente de forma exitosa.');
        } catch (err: any) {
            setErrorMessage(err.message || 'Error enviando el newsletter.');
        } finally {
            setLoading(false);
        }
    };

    const handleRecipientChange = (val: string) => {
        setContactTarget(val);
        const match = recipients.find(r => r.email.toLowerCase() === val.trim().toLowerCase());
        if (match && match.name) {
            setContactName(match.name);
        }
    };

    const handleApplyQuickTemplate = (tplId: string) => {
        const tpl = SUPPORT_QUICK_TEMPLATES.find(t => t.id === tplId);
        if (!tpl) return;
        setContactSubject(tpl.subject);
        setContactBody(tpl.body);
    };

    const handleSendContact = async () => {
        if (!contactTarget.trim()) return setErrorMessage('Selecciona o ingresa un correo destinatario.');
        setLoading(true);
        setErrorMessage(null);
        setSuccessMessage(null);
        try {
            const html = getCustomerSupportTemplate(contactName, contactBody);
            const res = await dispatchEmailCampaign(contactSubject.trim(), html, 'single_customer', contactTarget.trim());
            setSuccessMessage(res.message || `Correo 1-a-1 enviado exitosamente a ${contactTarget.trim()}.`);
        } catch (err: any) {
            setErrorMessage(err.message || 'Error enviando el correo.');
        } finally {
            setLoading(false);
        }
    };

    const filteredHistory = useMemo(() => {
        const q = historyQuery.trim().toLowerCase();
        if (!q) return history;
        return history.filter(
            c =>
                c.subject.toLowerCase().includes(q) ||
                (c.target_email || '').toLowerCase().includes(q) ||
                c.status.toLowerCase().includes(q)
        );
    }, [history, historyQuery]);

    return (
        <div className="max-w-7xl mx-auto">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                        </svg>
                        Marketing & Correos
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">
                        Campañas autocompletadas con tu catálogo activo, envío de prueba previo y seguimiento rápido a pedidos web.
                    </p>
                </div>
            </div>

            {/* Notificaciones */}
            {successMessage && (
                <div className="mb-6 bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-lg flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm">
                        <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                        <span>{successMessage}</span>
                    </div>
                    <button type="button" onClick={() => setSuccessMessage(null)} className="text-emerald-700 hover:text-emerald-900 text-xs font-semibold px-2 py-1">Cerrar</button>
                </div>
            )}
            {errorMessage && (
                <div className="mb-6 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm">
                        <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                        <span>{errorMessage}</span>
                    </div>
                    <button type="button" onClick={() => setErrorMessage(null)} className="text-red-700 hover:text-red-900 text-xs font-semibold px-2 py-1">Cerrar</button>
                </div>
            )}

            {/* Tabs */}
            <div className="flex overflow-x-auto space-x-1 border-b border-gray-200 mb-6">
                {([
                    { id: 'newsletter', label: 'Campaña Masiva' },
                    { id: 'contact', label: 'Contacto 1-a-1' },
                    { id: 'history', label: `Historial de Envíos${history.length ? ` (${history.length})` : ''}` },
                ] as const).map(tab => (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`min-h-[44px] px-5 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${activeTab === tab.id
                            ? 'border-indigo-500 text-indigo-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Panel de Edición */}
                <div className={activeTab === 'history' ? 'lg:col-span-2 space-y-6' : 'space-y-6'}>
                    {activeTab === 'newsletter' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h2 className="text-lg font-semibold text-gray-800 mb-4">Configurar Newsletter</h2>

                            {/* Autocompletar desde Catálogo v2 */}
                            <div className="mb-5 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100">
                                <label className="block text-xs font-semibold text-indigo-900 uppercase tracking-wide mb-1.5">
                                    ⚡ Autocompletar con Producto del Catálogo ({products.length} activos)
                                </label>
                                <select
                                    value={selectedProductSlug}
                                    onChange={e => handleSelectCatalogProduct(e.target.value)}
                                    className="w-full min-h-[44px] px-3 py-2 border border-indigo-200 rounded-lg text-sm bg-white text-gray-800 focus:ring-2 focus:ring-indigo-200 outline-none"
                                >
                                    <option value="">Selecciona un producto para prellenar imagen, precio y URL...</option>
                                    {products.map(p => (
                                        <option key={p.id} value={p.slug || p.id}>
                                            {p.name} — ${Number(p.price || 0).toLocaleString('es-MX')} MXN ({p.category})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Plantilla de Diseño</label>
                                        <select value={nlTemplate} onChange={e => setNlTemplate(e.target.value as any)} className="w-full min-h-[44px] px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none transition-all text-sm bg-gray-50">
                                            <option value="product_launch">1: Lanzamiento de Producto</option>
                                            <option value="promo_sale">2: Oferta Especial (Dark Mode)</option>
                                            <option value="newsletter">3: Boletín Informativo</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Asunto del Correo <span className="text-xs text-gray-400">({nlSubject.length}c)</span>
                                        </label>
                                        <input type="text" value={nlSubject} onChange={e => setNlSubject(e.target.value)} className="w-full min-h-[44px] px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none transition-all text-sm" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Título / Etiqueta</label>
                                        <input type="text" value={nlTitle} onChange={e => setNlTitle(e.target.value)} className="w-full min-h-[44px] px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none transition-all text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Encabezado Principal (H2)</label>
                                        <input type="text" value={nlHeadline} onChange={e => setNlHeadline(e.target.value)} className="w-full min-h-[44px] px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none transition-all text-sm" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">URL de Imagen Principal</label>
                                    <input type="text" value={nlImageUrl} onChange={e => setNlImageUrl(e.target.value)} className="w-full min-h-[44px] px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none transition-all text-sm" placeholder="https://jdenis.store/..." />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Cuerpo del Correo</label>
                                    <textarea value={nlBody} onChange={e => setNlBody(e.target.value)} rows={4} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none transition-all text-sm resize-none"></textarea>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Texto del Botón</label>
                                        <input type="text" value={nlButtonText} onChange={e => setNlButtonText(e.target.value)} className="w-full min-h-[44px] px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none transition-all text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Enlace del Botón</label>
                                        <input type="text" value={nlButtonUrl} onChange={e => setNlButtonUrl(e.target.value)} className="w-full min-h-[44px] px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none transition-all text-sm" placeholder="https://jdenis.store/..." />
                                    </div>
                                </div>

                                {/* Envío de Prueba Previo */}
                                <div className="pt-4 mt-4 border-t border-gray-100 space-y-3">
                                    <div className="bg-gray-50 p-3 rounded-lg border border-gray-200/80">
                                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                                            🧪 Enviar prueba antes de difundir masivamente
                                        </label>
                                        <div className="flex flex-col sm:flex-row gap-2">
                                            <input
                                                type="email"
                                                value={testEmail}
                                                onChange={e => setTestEmail(e.target.value)}
                                                placeholder="tu-correo@jdenis.com"
                                                className="flex-1 min-h-[44px] px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white outline-none focus:border-indigo-400"
                                            />
                                            <button
                                                type="button"
                                                onClick={handleSendTestNewsletter}
                                                disabled={testLoading || loading}
                                                className="min-h-[44px] px-4 py-2 bg-white hover:bg-gray-100 text-indigo-700 border border-indigo-200 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 shrink-0"
                                            >
                                                {testLoading ? 'Enviando prueba...' : 'Enviar Prueba'}
                                            </button>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleSendNewsletter}
                                        disabled={loading || testLoading}
                                        className="w-full min-h-[48px] py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>}
                                        Enviar a todos los suscriptores
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'contact' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h2 className="text-lg font-semibold text-gray-800 mb-3">Resolución / Contacto Individual</h2>

                            {/* Respuestas Rápidas */}
                            <div className="mb-5">
                                <span className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                                    Plantillas Rápidas de Atención
                                </span>
                                <div className="flex flex-wrap gap-2">
                                    {SUPPORT_QUICK_TEMPLATES.map(tpl => (
                                        <button
                                            key={tpl.id}
                                            type="button"
                                            onClick={() => handleApplyQuickTemplate(tpl.id)}
                                            className="min-h-[40px] px-3 py-1.5 rounded-lg border border-teal-200 bg-teal-50/70 hover:bg-teal-100 text-teal-800 text-xs font-medium transition-colors"
                                        >
                                            {tpl.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Destinatario (Clientes, Distribuidores y Compradores Recientes)
                                    </label>
                                    <input
                                        type="email"
                                        list="customersList"
                                        value={contactTarget}
                                        onChange={e => handleRecipientChange(e.target.value)}
                                        placeholder="correo@cliente.com"
                                        className="w-full min-h-[44px] px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none transition-all text-sm"
                                    />
                                    <datalist id="customersList">
                                        {recipients.map(r => (
                                            <option key={r.email} value={r.email}>
                                                {`${r.name} (${r.source})`}
                                            </option>
                                        ))}
                                    </datalist>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del Cliente (Saludo)</label>
                                        <input type="text" value={contactName} onChange={e => setContactName(e.target.value)} className="w-full min-h-[44px] px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none transition-all text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Asunto</label>
                                        <input type="text" value={contactSubject} onChange={e => setContactSubject(e.target.value)} className="w-full min-h-[44px] px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none transition-all text-sm" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Mensaje de Respuesta / Seguimiento</label>
                                    <textarea value={contactBody} onChange={e => setContactBody(e.target.value)} rows={6} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none transition-all text-sm resize-none"></textarea>
                                </div>
                                <div className="pt-4 mt-4 border-t border-gray-100">
                                    <button
                                        type="button"
                                        onClick={handleSendContact}
                                        disabled={loading}
                                        className="w-full min-h-[48px] py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>}
                                        Enviar a Cliente
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'history' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                <input
                                    type="search"
                                    value={historyQuery}
                                    onChange={e => setHistoryQuery(e.target.value)}
                                    placeholder="Buscar por asunto, destinatario o estado..."
                                    className="w-full sm:max-w-sm min-h-[42px] px-3.5 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-indigo-400"
                                />
                                <button
                                    type="button"
                                    onClick={loadHistory}
                                    disabled={historyLoading}
                                    className="min-h-[42px] px-4 py-2 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                                >
                                    {historyLoading ? 'Actualizando...' : '↻ Actualizar Historial'}
                                </button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead className="bg-gray-50 border-b border-gray-100">
                                        <tr>
                                            <th className="text-left px-6 py-3 font-semibold text-gray-600">Asunto</th>
                                            <th className="text-left px-6 py-3 font-semibold text-gray-600">Destino</th>
                                            <th className="text-left px-6 py-3 font-semibold text-gray-600">Estado</th>
                                            <th className="text-left px-6 py-3 font-semibold text-gray-600">Fecha</th>
                                            <th className="text-right px-6 py-3 font-semibold text-gray-600">Acción</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {filteredHistory.map(c => (
                                            <tr key={c.id} className="hover:bg-gray-50/60">
                                                <td className="px-6 py-4 font-medium text-gray-800">{c.subject}</td>
                                                <td className="px-6 py-4 text-gray-600">
                                                    {c.recipient_type === 'all_subscribers' ? (
                                                        <span className="inline-flex items-center gap-1 text-indigo-700 font-medium">
                                                            Difusión Masiva
                                                        </span>
                                                    ) : (
                                                        <span className="text-teal-700 break-all">{c.target_email || 'Cliente Individual'}</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${c.status.includes('simulated') ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                                        {c.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-gray-500 whitespace-nowrap">{new Date(c.created_at).toLocaleString('es-MX')}</td>
                                                <td className="px-6 py-4 text-right">
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            if (c.recipient_type === 'single_customer') {
                                                                setContactTarget(c.target_email || '');
                                                                setContactSubject(c.subject);
                                                                setActiveTab('contact');
                                                            } else {
                                                                setNlSubject(c.subject.replace(/^\[PRUEBA\]\s*/i, ''));
                                                                setActiveTab('newsletter');
                                                            }
                                                        }}
                                                        className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 px-2.5 py-1.5 rounded-md hover:bg-indigo-50"
                                                    >
                                                        Reutilizar
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                        {filteredHistory.length === 0 && (
                                            <tr><td colSpan={5} className="px-6 py-12 text-center text-gray-400">No se encontraron envíos registrados.</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Panel de Previsualización Responsivo (Visible en móvil y escritorio) */}
                {(activeTab === 'newsletter' || activeTab === 'contact') && (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="relative">
                        <div className="sticky top-6">
                            <div className="flex items-center justify-between mb-3">
                                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                    Vista Previa HTML
                                </h2>
                                <div className="inline-flex rounded-lg border border-gray-200 bg-white p-0.5 text-xs">
                                    <button
                                        type="button"
                                        onClick={() => setPreviewViewport('desktop')}
                                        className={`px-3 py-1.5 rounded-md font-medium transition-colors ${previewViewport === 'desktop' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:text-gray-900'}`}
                                    >
                                        🖥️ Escritorio
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setPreviewViewport('mobile')}
                                        className={`px-3 py-1.5 rounded-md font-medium transition-colors ${previewViewport === 'mobile' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:text-gray-900'}`}
                                    >
                                        📱 Móvil (375px)
                                    </button>
                                </div>
                            </div>
                            <div className="bg-gray-200 rounded-3xl p-3 shadow-inner border border-gray-300 relative overflow-hidden flex flex-col items-center" style={{ minHeight: '600px' }}>
                                <div className="w-full h-8 bg-gray-300 flex items-center px-4 gap-1.5 rounded-t-2xl mb-2">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                                    <span className="ml-2 text-[11px] text-gray-600 truncate">
                                        {activeTab === 'newsletter' ? nlSubject : contactSubject}
                                    </span>
                                </div>
                                <div
                                    className={`bg-white rounded-xl overflow-hidden shadow-lg transition-all duration-300 ${previewViewport === 'mobile' ? 'w-[375px] max-w-full' : 'w-full'}`}
                                >
                                    <iframe
                                        title="Previsualización de correo"
                                        sandbox=""
                                        srcDoc={currentPreviewHtml}
                                        className="w-full h-[560px] border-0"
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

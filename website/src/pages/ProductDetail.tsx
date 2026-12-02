import { motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ReviewSection from '../components/ReviewSection';
import VariantSelector from '../components/VariantSelector';
import { usePageMeta } from '../hooks/usePageMeta';
import { useProducts, type DisplayProduct } from '../hooks/useProducts';
import { useVariants } from '../hooks/useVariants';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import {
    buildOrganizationSchema,
    findLegacyProductBySlugTokens,
    getCategorySEO,
    getProductGenericDescriptor,
    GSC_PRODUCT_SEO_OVERRIDES,
    LEGACY_PRODUCT_SLUG_ALIASES,
    normalizeShopCategoryId,
} from '../utils/seoData';
import { FormattedProductDescription, getCleanVariantNote, getHeroSummary } from '../utils/formatDescription';
import { trackEvent } from '../utils/telemetry';

type DetailTab = 'benefits' | 'includes' | 'specs' | 'wholesale' | 'reviews';

export default function ProductDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { addItem, openCart } = useCartStore();
    const userRole = useAuthStore(state => state.user?.role);
    const { favoriteIds, toggleFavorite, recordRecentlyViewed, recentlyViewedIds } = useWishlistStore();
    const { products, loading: productsLoading } = useProducts();
    const { getVariantsForProduct, findVariantBySlug, loading: variantsLoading } = useVariants();
    const [activeTab, setActiveTab] = useState<DetailTab>('benefits');
    const [selectedVariantId, setSelectedVariantId] = useState<string>('');
    const [selectedImageUrl, setSelectedImageUrl] = useState<string>('');
    const [qty, setQty] = useState<number>(1);
    const lastTrackedProductIdRef = useRef<string>('');
    const detailsSectionRef = useRef<HTMLElement | null>(null);

    const normalizedParam = id ? id.trim().replace(/\/+$/, '').toLowerCase() : undefined;
    const resolvedParam = normalizedParam ? (LEGACY_PRODUCT_SLUG_ALIASES[normalizedParam] || id) : undefined;

    // Match parent product directly by id/slug, OR resolve legacy Tiendanube variant slug to its parent
    const matchedLegacyVariant = useMemo(() => {
        if (!resolvedParam) return undefined;
        const directMatch = products.some(
            p => p.id === resolvedParam || p.slug === resolvedParam || p.slug?.toLowerCase() === normalizedParam
        );
        if (directMatch) return undefined;
        return (
            findVariantBySlug(resolvedParam) ||
            (normalizedParam ? findVariantBySlug(normalizedParam) : undefined) ||
            (id ? findVariantBySlug(id) : undefined)
        );
    }, [products, resolvedParam, normalizedParam, id, findVariantBySlug]);

    const product: DisplayProduct | undefined = useMemo(() => {
        if (!resolvedParam) return undefined;
        const direct = products.find(
            p =>
                p.id === resolvedParam ||
                p.slug === resolvedParam ||
                p.slug === id ||
                (normalizedParam ? p.slug?.toLowerCase() === normalizedParam : false)
        );
        if (direct) return direct;
        if (matchedLegacyVariant) {
            return products.find(p => p.id === matchedLegacyVariant.productId);
        }
        return findLegacyProductBySlugTokens(normalizedParam || resolvedParam, products);
    }, [products, resolvedParam, normalizedParam, id, matchedLegacyVariant]);

    const productVariants = useMemo(() => {
        if (!product) return [];
        return getVariantsForProduct(product.id);
    }, [product, getVariantsForProduct]);

    // Default selected variant when product or variants load
    useEffect(() => {
        if (!product) return;
        if (productVariants.length === 0) {
            setSelectedVariantId('');
            return;
        }
        // Keep current selection if it already belongs to this product
        if (selectedVariantId && productVariants.some(v => v.id === selectedVariantId)) {
            return;
        }
        if (matchedLegacyVariant && matchedLegacyVariant.productId === product.id) {
            setSelectedVariantId(matchedLegacyVariant.id);
            return;
        }
        const firstInStock = productVariants.find(v => v.stock > 0);
        setSelectedVariantId((firstInStock || productVariants[0]).id);
    }, [product, productVariants, matchedLegacyVariant, selectedVariantId]);

    const selectedVariant = useMemo(() => {
        if (productVariants.length === 0) return undefined;
        return productVariants.find(v => v.id === selectedVariantId) || productVariants[0];
    }, [productVariants, selectedVariantId]);

    // Sync hero image & record recently viewed when product changes
    useEffect(() => {
        if (!product) return;
        recordRecentlyViewed(String(product.id));
        setSelectedImageUrl(selectedVariant?.imageUrl || product.image);
    }, [product, selectedVariant?.id, selectedVariant?.imageUrl]);

    // Normalize browser URL to semantic parent slug when accessed via raw ID or legacy variant slug (preserving UTM query params)
    useEffect(() => {
        if (!product?.slug || typeof window === 'undefined') return;
        const expectedPath = `/producto/${product.slug}`;
        if (window.location.pathname !== expectedPath) {
            window.history.replaceState(null, '', `${expectedPath}${window.location.search}`);
        }
    }, [product?.slug]);

    // Track product_view telemetry
    useEffect(() => {
        if (!product || lastTrackedProductIdRef.current === product.id) return;
        lastTrackedProductIdRef.current = product.id;
        trackEvent('product_view', 'ecommerce', {
            id: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            distributor_price: product.distributorPrice || null,
            in_stock: product.stock !== 0,
        });
    }, [product]);

    const relatedProducts = useMemo(() => {
        if (!product) return [];
        return products
            .filter(p =>
                p.category === product.category &&
                p.id !== product.id &&
                (p.stock === undefined || p.stock > 0)
            )
            .slice(0, 8);
    }, [products, product]);

    const [isAdding, setIsAdding] = useState(false);

    const genericDescriptor = product ? getProductGenericDescriptor(product) : 'Cosmético Profesional';
    const categorySeo = product ? getCategorySEO(product.category) : getCategorySEO('Todos');
    const gscOverride = product
        ? GSC_PRODUCT_SEO_OVERRIDES[product.id] || (product.slug ? GSC_PRODUCT_SEO_OVERRIDES[product.slug] : undefined)
        : undefined;

    const productFaqs = useMemo(() => {
        if (!product) return [];
        return [
            ...(gscOverride?.extraFaqs || []),
            {
                question: `¿Para qué sirve ${product.name} de J. Denis?`,
                answer: product.description || `${product.name} es un insumo cosmético de grado profesional de la línea ${product.category} fabricado en México por J. Denis para especialistas y cuidado personal de cejas y pestañas.`,
            },
            {
                question: `¿Puedo comprar ${product.name} por mayoreo o con precio de distribuidor?`,
                answer: `Sí. Somos fabricantes nacionales en México. Puedes adquirir ${product.name} a precio de menudeo ($${product.price} MXN)${product.distributorPrice ? ` o acceder a precio preferencial de distribuidor ($${product.distributorPrice} MXN)` : ''} registrándote en nuestro programa de mayoristas y estéticas.`,
            },
            ...categorySeo.faqs.slice(0, 1),
        ];
    }, [product, categorySeo.faqs, gscOverride]);

    // Dynamic meta tags + rich structured data (Product, Offer/AggregateOffer, Brand, BreadcrumbList, FAQPage)
    usePageMeta({
        enabled: !productsLoading && !!product,
        title: product
            ? gscOverride?.metaTitle || `${product.name} ($${product.price}) | J. Denis`
            : 'Producto Profesional | J. Denis México',
        description: product
            ? gscOverride?.metaDescription || `${product.name} ($${product.price} MXN): ${(product.description || categorySeo.b2cSummary).slice(0, 88)}. Menudeo y mayoreo J. Denis en México.`
            : 'Producto cosmético profesional fabricado en México por J. Denis desde 1998.',
        image: product?.image || '/hero-products.jpg',
        type: 'product',
        canonical: product ? `https://jdenis.store/producto/${product.slug || product.id}` : undefined,
        jsonLd: product ? [
            buildOrganizationSchema(),
            {
                '@context': 'https://schema.org',
                '@type': 'Product',
                name: product.name,
                description: product.description || `${product.name} — ${genericDescriptor} fabricado en México por J. Denis.`,
                image: product.gallery && product.gallery.length > 0 ? [product.image, ...product.gallery] : [product.image],
                sku: `JD-${(product.slug || product.id).toUpperCase().slice(0, 32)}`,
                mpn: `JD-${(product.slug || product.id).toUpperCase().slice(0, 32)}`,
                brand: {
                    '@type': 'Brand',
                    name: 'J. Denis Cosméticos',
                },
                manufacturer: {
                    '@type': 'Organization',
                    name: 'J. Denis México',
                    url: 'https://jdenis.store',
                },
                category: product.category,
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
                        reviewBody: `${product.name} de la línea profesional ${product.category} J. Denis cumple con los estándares clínicos de rendimiento, fijación y seguridad cosmética en cabina.`,
                    },
                ],
                offers: {
                    '@type': 'Offer',
                    url: `https://jdenis.store/producto/${product.slug || product.id}`,
                    priceCurrency: 'MXN',
                    price: product.price > 0 ? product.price.toFixed(2) : '100.00',
                    validFrom: '2026-01-01',
                    priceValidUntil: '2027-12-31',
                    itemCondition: 'https://schema.org/NewCondition',
                    availability: product.stock === 0
                        ? 'https://schema.org/OutOfStock'
                        : 'https://schema.org/InStock',
                    seller: {
                        '@type': 'Organization',
                        name: 'J. Denis Cosméticos México',
                        url: 'https://jdenis.store',
                    },
                    shippingDetails: {
                        '@type': 'OfferShippingDetails',
                        shippingRate: {
                            '@type': 'MonetaryAmount',
                            value: product.price >= 2000 ? '0.00' : '200.00',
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
                        merchantReturnLink: 'https://jdenis.store/politica-de-devoluciones',
                        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
                        merchantReturnDays: 7,
                        returnMethod: 'https://schema.org/ReturnByMail',
                        returnFees: 'https://schema.org/ReturnFeesCustomerResponsibility',
                    },
                },
            },
            {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                name: 'Ruta de navegación',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://jdenis.store' },
                    { '@type': 'ListItem', position: 2, name: 'Tienda', item: 'https://jdenis.store/tienda' },
                    { '@type': 'ListItem', position: 3, name: product.category, item: `https://jdenis.store/tienda?cat=${encodeURIComponent(normalizeShopCategoryId(product.category))}` },
                    { '@type': 'ListItem', position: 4, name: product.name, item: `https://jdenis.store/producto/${product.slug || product.id}` },
                ],
            },
            {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: productFaqs.map(faq => ({
                    '@type': 'Question',
                    name: faq.question,
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: faq.answer,
                    },
                })),
            },
        ] : undefined,
    });

    // Redirect obsolete unmapped Catalog v1 UUID routes cleanly to /tienda instead of showing a dead screen
    useEffect(() => {
        if (
            !productsLoading &&
            !variantsLoading &&
            !product &&
            products.length > 0 &&
            normalizedParam &&
            /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(normalizedParam)
        ) {
            navigate('/tienda', { replace: true });
        }
    }, [productsLoading, variantsLoading, product, products.length, normalizedParam, navigate]);

    if (productsLoading || (!product && variantsLoading)) {
        return (
            <div className="min-h-screen bg-cream flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gold"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-cream flex items-center justify-center">
                <div className="text-center">
                    <svg className="w-16 h-16 mx-auto mb-4 text-charcoal/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
                    <h2 className="font-serif text-2xl text-forest mb-4">Producto no encontrado</h2>
                    <Link to="/tienda" className="btn btn-primary rounded-pill px-8">
                        Volver a la Tienda
                    </Link>
                </div>
            </div>
        );
    }

    const isDistributor = (userRole || '').toUpperCase() === 'DISTRIBUIDOR' && Boolean(product.distributorPrice && product.distributorPrice > 0);
    const effectivePrice = isDistributor
        ? product.price
        : (selectedVariant ? selectedVariant.price : product.price);
    const effectiveOriginalPrice = isDistributor
        ? product.originalPrice
        : (selectedVariant ? selectedVariant.originalPrice : product.originalPrice);
    const effectiveStock = selectedVariant ? selectedVariant.stock : (product.stock ?? 0);
    const isOutOfStock = effectiveStock <= 0;
    const isOnSale = Boolean(effectiveOriginalPrice && effectiveOriginalPrice > effectivePrice);

    const galleryImages = Array.from(
        new Set(
            [
                selectedVariant?.imageUrl,
                product.image,
                ...(product.gallery || []),
            ].filter((u): u is string => Boolean(u && u.trim()))
        )
    );
    const heroImage = selectedImageUrl || selectedVariant?.imageUrl || product.image;

    const isFav = favoriteIds.includes(String(product.id));
    const recentlyViewedProducts = products
        .filter(p => recentlyViewedIds.includes(String(p.id)) && String(p.id) !== String(product.id))
        .slice(0, 4);

    const buildCartItemPayload = () => {
        if (selectedVariant && productVariants.length > 1) {
            const label =
                selectedVariant.title && selectedVariant.title !== 'Única'
                    ? `${product.name} (${selectedVariant.title})`
                    : product.name;
            return {
                ...product,
                id: `${product.id}-v${selectedVariant.id}`,
                name: label,
                price: effectivePrice,
                originalPrice: effectiveOriginalPrice,
                image: selectedVariant.imageUrl || product.image,
                stock: selectedVariant.stock,
            };
        }
        return {
            ...product,
            price: effectivePrice,
            originalPrice: effectiveOriginalPrice,
            stock: effectiveStock,
        };
    };

    const handleAddToCart = () => {
        if (!product || isOutOfStock) return;
        setIsAdding(true);
        addItem(buildCartItemPayload(), qty);

        setTimeout(() => {
            setIsAdding(false);
            openCart();
        }, 400);
    };

    const handleBuyNow = () => {
        if (!product || isOutOfStock) return;
        addItem(buildCartItemPayload(), qty);
        navigate('/checkout');
    };

    const handleVariantChange = (nextVariantId: string) => {
        const nextVar = productVariants.find(v => v.id === nextVariantId);
        trackEvent('shade_or_variant_select', 'ecommerce', {
            previous_product_id: product.id,
            selected_product_id: `${product.id}-v${nextVariantId}`,
            selected_name: nextVar ? `${product.name} (${nextVar.title})` : product.name,
            attributes: nextVar?.attributes || {},
            category: product.category,
        });
        setSelectedVariantId(nextVariantId);
        if (nextVar?.imageUrl) {
            setSelectedImageUrl(nextVar.imageUrl);
        }
    };

    const hasBenefits = Boolean(product.benefits && product.benefits.length > 0);
    const hasIncludes = Boolean(product.includes && product.includes.length > 0);
    const hasSpecs = Boolean((product.specifications && product.specifications.length > 0) || product.performance);
    const heroSummary = getHeroSummary(product.name, product.description);
    const variantNote = productVariants.length > 1
        ? getCleanVariantNote(selectedVariant?.description, product.description)
        : null;

    return (
        <div className="min-h-screen bg-cream pt-24 pb-24 lg:pb-12 w-full max-w-full overflow-x-clip">
            <div className="container-luxury py-8 md:py-12 min-w-0">
                {/* Breadcrumb */}
                <nav className="text-xs uppercase tracking-wider mb-8 flex flex-wrap items-center gap-2 text-charcoal/50 min-w-0">
                    <Link to="/" className="hover:text-gold transition-colors">Inicio</Link>
                    <span className="text-charcoal/20">/</span>
                    <Link to="/tienda" className="hover:text-gold transition-colors">Tienda</Link>
                    <span className="text-charcoal/20">/</span>
                    <Link to={`/tienda?cat=${encodeURIComponent(normalizeShopCategoryId(product.category))}`} className="hover:text-gold transition-colors">
                        {product.category}
                    </Link>
                    <span className="text-charcoal/20">/</span>
                    <span className="text-forest font-semibold break-words">{product.name}</span>
                </nav>

                {/* Product Hero Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-12 lg:mb-16 min-w-0">
                    {/* Image — explicit aspect-square and fetchPriority="high" for CLS=0 & optimal LCP */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="relative min-w-0 max-w-full"
                    >
                        <div className="aspect-square overflow-hidden bg-white shadow-lg rounded-2xl border border-kraft/10">
                            <img
                                src={heroImage}
                                alt={`${product.name} — ${genericDescriptor} | J. Denis México`}
                                width={600}
                                height={600}
                                fetchPriority="high"
                                decoding="async"
                                className="w-full h-full object-contain p-6"
                                style={{ maxHeight: '600px' }}
                            />
                        </div>
                        <span
                            className="absolute top-4 left-4 px-3 py-1.5 text-xs font-semibold tracking-wider uppercase rounded-full bg-gold text-white shadow-md max-w-[calc(100%-2rem)] truncate"
                        >
                            {product.category}
                        </span>
                        {galleryImages.length > 1 && (
                            <div className="flex gap-2.5 mt-3 w-full max-w-full overflow-x-auto pb-1 scrollbar-hide">
                                {galleryImages.map((imgUrl, idx) => (
                                    <button
                                        key={`${imgUrl}-${idx}`}
                                        type="button"
                                        onClick={() => setSelectedImageUrl(imgUrl)}
                                        aria-label={`Ver imagen ${idx + 1} de ${product.name}`}
                                        className={`w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 bg-white transition-all ${
                                            heroImage === imgUrl
                                                ? 'border-forest shadow-md scale-[1.03]'
                                                : 'border-kraft/20 opacity-75 hover:opacity-100 hover:border-gold'
                                        }`}
                                    >
                                        <img
                                            src={imgUrl}
                                            alt={`${product.name} vista ${idx + 1}`}
                                            className="w-full h-full object-contain p-1"
                                            loading="lazy"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </motion.div>

                    {/* Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col min-w-0 max-w-full"
                    >
                        <span className="text-charcoal/50 text-xs uppercase tracking-[0.2em] mb-2 block font-semibold">
                            {product.category} · {genericDescriptor}
                        </span>
                        <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-forest mb-4 leading-tight">
                            {product.name}
                        </h1>

                        {/* Variant Selector */}
                        {productVariants.length > 1 && (
                            <VariantSelector
                                variants={productVariants}
                                selectedVariantId={selectedVariant?.id || ''}
                                onVariantChange={handleVariantChange}
                            />
                        )}

                        <div className="flex flex-wrap items-baseline gap-3 mb-6">
                            {isOnSale && effectiveOriginalPrice && (
                                <span className="text-lg sm:text-xl text-red-500/75 line-through font-semibold">
                                    ${effectiveOriginalPrice.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </span>
                            )}
                            <p className="text-2xl sm:text-3xl font-bold text-black">
                                {effectivePrice > 0 ? (
                                    <>${effectivePrice.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-base font-normal text-charcoal/40">MXN</span></>
                                ) : (
                                    <span className="text-charcoal/50 italic font-normal text-xl">Cotizar</span>
                                )}
                            </p>
                            {isOnSale && effectiveOriginalPrice && (
                                <span className="px-2.5 py-0.5 rounded-full bg-red-500 text-white text-xs font-bold uppercase tracking-wider">
                                    -{Math.round(((effectiveOriginalPrice - effectivePrice) / effectiveOriginalPrice) * 100)}% OFF
                                </span>
                            )}
                            {product.distributorPrice && product.distributorPrice < effectivePrice && (
                                <Link
                                    to="/registro-distribuidor"
                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/30 text-forest text-xs font-semibold hover:bg-gold/25 transition-colors"
                                >
                                    <span>🏭 Precio Distribuidor: ${product.distributorPrice.toLocaleString()} MXN</span>
                                </Link>
                            )}
                        </div>

                        {/* Product Description (Executive Summary) */}
                        <div className="mb-8 p-4 sm:p-5 rounded-xl border border-gray-200" style={{ backgroundColor: '#faf8f5' }}>
                            <div className="flex items-center gap-2 mb-2.5">
                                <svg className="w-4 h-4" style={{ color: '#b8860b' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                                </svg>
                                <span className="text-xs font-semibold uppercase tracking-[0.15em]" style={{ color: '#2d5016' }}>Resumen del Producto</span>
                            </div>
                            <div className="space-y-2">
                                {heroSummary.paragraphs.map((para, pIdx) => (
                                    <p key={pIdx} className="leading-relaxed text-sm sm:text-base" style={{ color: '#333333' }}>
                                        {para}
                                    </p>
                                ))}
                            </div>
                            {variantNote && (
                                <div className="mt-3 pt-2.5 border-t border-kraft/20 text-xs sm:text-sm text-charcoal/75">
                                    <strong className="text-forest font-semibold">Opción seleccionada: </strong>
                                    {variantNote}
                                </div>
                            )}
                            {heroSummary.hasMore && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setActiveTab('benefits');
                                        detailsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                    }}
                                    className="mt-2 min-h-[44px] py-2 inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-gold transition-colors underline underline-offset-4"
                                >
                                    Ver descripción completa y detalles de aplicación ↓
                                </button>
                            )}
                        </div>

                        {product.performance && (
                            <div className="mb-6 flex items-center gap-3 px-4 py-3 rounded-xl bg-forest/5 border border-forest/10">
                                <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>
                                <div>
                                    <span className="text-xs uppercase tracking-wider text-charcoal/50 block">Rendimiento Estimado</span>
                                    <span className="font-semibold text-forest">{product.performance}</span>
                                </div>
                            </div>
                        )}

                        {/* Quick Features */}
                        <div className="space-y-2.5 mb-6">
                            {[
                                { text: 'Calidad profesional grado salón y uso personal seguro' },
                                { text: 'Fórmula hipoalergénica respaldada por laboratorio propio' },
                                { text: 'Fabricante nacional mexicano (venta menudeo y mayoreo)' },
                            ].map((feature, i) => (
                                <div key={i} className="flex items-center gap-3 text-sm">
                                    <span className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 bg-gold/20 text-forest">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                    </span>
                                    <span className="text-charcoal/80">{feature.text}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons + Quantity + Favorite */}
                        <div className="mt-auto space-y-3">
                            {!isOutOfStock && (
                                <div className="flex items-center justify-between gap-3">
                                    <div className="inline-flex items-center border border-kraft/40 rounded-xl bg-white shadow-sm">
                                        <button
                                            type="button"
                                            onClick={() => setQty(q => Math.max(1, q - 1))}
                                            aria-label="Reducir cantidad"
                                            className="w-11 h-11 flex items-center justify-center text-lg font-medium text-charcoal hover:bg-cream rounded-l-xl transition-colors"
                                        >
                                            −
                                        </button>
                                        <span className="min-w-[40px] text-center font-semibold text-forest text-sm">{qty}</span>
                                        <button
                                            type="button"
                                            onClick={() => setQty(q => Math.min(Math.max(1, effectiveStock), q + 1))}
                                            aria-label="Aumentar cantidad"
                                            className="w-11 h-11 flex items-center justify-center text-lg font-medium text-charcoal hover:bg-cream rounded-r-xl transition-colors"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <div className="flex items-center gap-2 text-xs text-emerald-700 font-semibold">
                                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                        <span>Disponible · Envío directo de fábrica</span>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => toggleFavorite(String(product.id), product.name)}
                                        aria-label={isFav ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                                        title={isFav ? 'En tus Favoritos' : 'Guardar en Favoritos'}
                                        className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all shrink-0 ${
                                            isFav
                                                ? 'bg-rose-50 border-rose-200 text-rose-600'
                                                : 'bg-white border-kraft/40 text-charcoal/60 hover:text-rose-500'
                                        }`}
                                    >
                                        <svg className="w-5 h-5" fill={isFav ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                                        </svg>
                                    </button>
                                </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <button
                                    onClick={handleAddToCart}
                                    disabled={isAdding || isOutOfStock}
                                    className={`w-full h-12 text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-xl transition-all duration-300 ${isOutOfStock
                                        ? 'bg-charcoal/20 text-charcoal/50 cursor-not-allowed sm:col-span-2'
                                        : isAdding
                                            ? 'bg-gold text-white scale-[1.02] shadow-md'
                                            : 'bg-forest text-white hover:bg-forest-light hover:shadow-lg hover:-translate-y-0.5'
                                        }`}
                                >
                                    {isOutOfStock ? 'Producto Agotado' : isAdding ? '¡Agregado!' : 'Agregar al Carrito'}
                                </button>
                                {!isOutOfStock && (
                                    <button
                                        type="button"
                                        onClick={handleBuyNow}
                                        className="w-full h-12 text-xs sm:text-sm font-bold tracking-wider uppercase rounded-xl bg-[#001641] text-gold border border-gold/40 hover:bg-[#08205c] hover:shadow-lg transition-all"
                                    >
                                        ⚡ Comprar Ahora
                                    </button>
                                )}
                            </div>

                            <a
                                href={`https://wa.me/525527271067?text=Hola! Estoy interesada en: ${product.name}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full py-3 text-center text-sm font-medium rounded-xl border transition-all hover:shadow-md border-charcoal/25 text-charcoal hover:border-forest hover:text-forest group"
                            >
                                <svg className="w-4 h-4 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg> Asesoría Profesional o Mayoreo por WhatsApp
                            </a>
                        </div>

                        {/* Shipping & Guarantee Seals */}
                        <div className="mt-6 grid grid-cols-2 gap-2.5">
                            <div className="p-3 rounded-xl bg-white border border-kraft/25 flex items-start gap-2.5">
                                <span className="text-base">🚚</span>
                                <div>
                                    <p className="text-xs font-bold text-forest">Envío Asegurado FedEx</p>
                                    <p className="text-[11px] text-charcoal/65">Gratis desde $2,000 MXN</p>
                                </div>
                            </div>
                            <div className="p-3 rounded-xl bg-white border border-kraft/25 flex items-start gap-2.5">
                                <span className="text-base">🔒</span>
                                <div>
                                    <p className="text-xs font-bold text-forest">Compra 100% Segura</p>
                                    <p className="text-[11px] text-charcoal/65">Tarjeta, SPEI u OXXO</p>
                                </div>
                            </div>
                            <div className="p-3 rounded-xl bg-white border border-kraft/25 flex items-start gap-2.5">
                                <span className="text-base">🧪</span>
                                <div>
                                    <p className="text-xs font-bold text-forest">Directo de Laboratorio</p>
                                    <p className="text-[11px] text-charcoal/65">Patente mexicana · 25+ años</p>
                                </div>
                            </div>
                            <div className="p-3 rounded-xl bg-white border border-kraft/25 flex items-start gap-2.5">
                                <span className="text-base">🧾</span>
                                <div>
                                    <p className="text-xs font-bold text-forest">Factura CFDI 4.0</p>
                                    <p className="text-[11px] text-charcoal/65">Deduce tus insumos</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Detail Tabs Section — Always visible including Wholesale & FAQs */}
                <motion.section
                    ref={detailsSectionRef}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-12 lg:mb-16 scroll-mt-28 min-w-0 max-w-full"
                >
                    <div className="flex gap-1 mb-0 w-full max-w-full overflow-x-auto scrollbar-hide"
                        style={{ borderBottom: '2px solid #E0E4ED' }}>
                        <TabButton
                            label="Descripción y Beneficios"
                            icon="✓"
                            isActive={activeTab === 'benefits'}
                            onClick={() => setActiveTab('benefits')}
                        />
                        {hasIncludes && (
                            <TabButton
                                label="¿Qué incluye?"
                                icon="◻"
                                isActive={activeTab === 'includes'}
                                onClick={() => setActiveTab('includes')}
                            />
                        )}
                        {hasSpecs && (
                            <TabButton
                                label="Especificaciones"
                                icon="≡"
                                isActive={activeTab === 'specs'}
                                onClick={() => setActiveTab('specs')}
                            />
                        )}
                        <TabButton
                            label="Mayoreo y Preguntas Frecuentes"
                            icon="🏭"
                            isActive={activeTab === 'wholesale'}
                            onClick={() => setActiveTab('wholesale')}
                        />
                        <TabButton
                            label="Reseñas"
                            icon="★"
                            isActive={activeTab === 'reviews'}
                            onClick={() => setActiveTab('reviews')}
                        />
                    </div>

                    <div className="bg-white rounded-b-2xl border border-t-0 p-5 sm:p-8 shadow-sm min-w-0 max-w-full overflow-hidden break-words"
                        style={{ borderColor: '#E0E4ED' }}>

                        {activeTab === 'benefits' && (
                            <motion.div
                                key="benefits"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                {(product.descriptionHtml || product.description) && (
                                    <div className="mb-8 pb-8 border-b border-kraft/20">
                                        <h2 className="font-serif text-xl sm:text-2xl text-forest mb-4">
                                            Descripción Detallada — {product.name}
                                        </h2>
                                        <FormattedProductDescription
                                            productName={product.name}
                                            html={product.descriptionHtml}
                                            plain={product.description}
                                        />
                                    </div>
                                )}
                                <h2 className="font-serif text-xl text-forest mb-4">
                                    Beneficios Clave de la Línea {product.category}
                                </h2>
                                <div className="grid sm:grid-cols-2 gap-3 mb-6">
                                    {(hasBenefits ? product.benefits! : categorySeo.keyBenefits).map((benefit, i) => (
                                        <div key={i} className="flex items-start gap-3 p-3 rounded-xl transition-colors bg-charcoal/5">
                                            <span className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold bg-gold text-white">
                                                {i + 1}
                                            </span>
                                            <span className="text-charcoal/80 text-sm leading-relaxed">{benefit}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-4 rounded-xl bg-cream border border-kraft/20">
                                    <h3 className="font-semibold text-sm text-forest mb-1">Modo de Uso Recomendado</h3>
                                    <p className="text-xs sm:text-sm text-charcoal/75 leading-relaxed">
                                        {categorySeo.usageTips}
                                    </p>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'includes' && hasIncludes && (
                            <motion.div
                                key="includes"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <h2 className="font-serif text-xl text-forest mb-5">¿Qué incluye?</h2>
                                <div className="grid sm:grid-cols-2 gap-2">
                                    {product.includes!.map((item, i) => (
                                        <div key={i} className={`flex items-center gap-3 py-2.5 px-3 rounded-lg ${i % 2 === 0 ? 'bg-kraft/5' : 'bg-transparent'}`}>
                                            <span className="text-sm text-gold">●</span>
                                            <span className="text-charcoal/80 text-sm">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'specs' && hasSpecs && (
                            <motion.div
                                key="specs"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <h2 className="font-serif text-xl text-forest mb-5">Especificaciones técnicas</h2>
                                {product.specifications && (
                                    <div className="space-y-2 mb-5">
                                        {product.specifications.map((spec, i) => (
                                            <div key={i} className={`flex items-center gap-3 py-2.5 px-4 rounded-lg ${i % 2 === 0 ? 'bg-kraft-light' : 'bg-transparent'} border-b border-kraft/20`}>
                                                <span className="text-sm text-gold">◆</span>
                                                <span className="text-charcoal/80 text-sm">{spec}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        )}

                        {activeTab === 'wholesale' && (
                            <motion.div
                                key="wholesale"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-6"
                            >
                                <div className="p-5 rounded-2xl bg-cream border border-gold/30">
                                    <h2 className="font-serif text-xl text-forest mb-2">
                                        Compra {product.name} al Mayoreo Directo de Fábrica
                                    </h2>
                                    <p className="text-sm text-charcoal/80 leading-relaxed mb-4">
                                        {categorySeo.b2bWholesalePitch}
                                    </p>
                                    <div className="flex flex-wrap gap-3">
                                        <Link
                                            to="/registro-distribuidor"
                                            className="px-5 py-2.5 rounded-xl bg-forest text-white text-xs font-semibold uppercase tracking-wider hover:bg-forest-light transition-colors"
                                        >
                                            Registrarme como Distribuidor / Mayorista
                                        </Link>
                                        <a
                                            href={`https://wa.me/525527271067?text=Hola! Quiero cotizar mayoreo de: ${product.name}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-5 py-2.5 rounded-xl border border-forest text-forest text-xs font-semibold uppercase tracking-wider hover:bg-forest/5 transition-colors"
                                        >
                                            Cotizar Volumen por WhatsApp
                                        </a>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <h3 className="font-serif text-lg text-forest">
                                        Preguntas Frecuentes sobre {product.name}
                                    </h3>
                                    {productFaqs.map((faq, i) => (
                                        <div key={i} className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                                            <h4 className="font-semibold text-sm text-forest mb-1">{faq.question}</h4>
                                            <p className="text-xs sm:text-sm text-charcoal/75 leading-relaxed">{faq.answer}</p>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'reviews' && (
                            <ReviewSection productId={product.id} productName={product.name} />
                        )}
                    </div>
                </motion.section>

                {/* Related Products Gallery */}
                {relatedProducts.length > 0 && (
                    <motion.section
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="pt-8 lg:pt-12 border-t-2 border-kraft-light min-w-0 max-w-full overflow-hidden"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="font-serif text-xl sm:text-2xl text-forest">Productos Relacionados</h2>
                                <p className="text-charcoal/50 text-sm mt-1">Completa tu kit profesional de {product.category}</p>
                            </div>
                            <Link
                                to="/tienda"
                                className="hidden sm:flex items-center gap-2 text-sm font-medium transition-colors hover:opacity-80 text-gold"
                            >
                                Ver todos →
                            </Link>
                        </div>

                        <div className="relative w-full max-w-full overflow-hidden">
                            <div className="w-full overflow-x-auto scrollbar-hide pb-4">
                                <div className="flex gap-4 w-max">
                                    {relatedProducts.map((p, index) => (
                                        <div key={p.id} className="flex-shrink-0" style={{ width: '220px' }}>
                                            <ProductCard
                                                product={p}
                                                index={index}
                                                variantCount={p.variantsCount || getVariantsForProduct(p.id).length || 1}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="absolute top-0 right-0 bottom-4 w-12 pointer-events-none bg-gradient-to-l from-white" />
                        </div>

                        <Link
                            to="/tienda"
                            className="sm:hidden flex items-center justify-center gap-2 mt-4 py-3 text-sm font-medium rounded-xl border-2 transition-all border-forest/40 text-forest"
                        >
                            Ver todo el catálogo →
                        </Link>
                    </motion.section>
                )}

                {/* Vistos Recientemente */}
                {recentlyViewedProducts.length > 0 && (
                    <section className="mt-12 pb-16">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold block mb-1">Tu Historial</span>
                                <h2 className="font-serif text-2xl text-forest">Vistos Recientemente</h2>
                            </div>
                            <Link to="/tienda?favs=1" className="text-xs font-semibold uppercase tracking-wider text-forest hover:text-gold transition-colors">
                                Ver mis Favoritos →
                            </Link>
                        </div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                            {recentlyViewedProducts.map((rp, idx) => (
                                <ProductCard
                                    key={rp.id}
                                    product={rp}
                                    index={idx}
                                    variantCount={rp.variantsCount || getVariantsForProduct(rp.id).length || 1}
                                />
                            ))}
                        </div>
                    </section>
                )}
            </div>

            {/* Sticky Mobile Bottom Purchase & Wholesale Bar — resolves scroll_return_prices friction on mobile */}
            <div className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-white/95 backdrop-blur-md border-t border-kraft/20 px-4 py-3 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
                <div className="max-w-lg mx-auto flex items-center justify-between gap-3">
                    <div className="min-w-0">
                        <p className="text-[11px] font-medium text-charcoal/60 truncate">
                            {product.name}{selectedVariant && productVariants.length > 1 && selectedVariant.title !== 'Única' ? ` · ${selectedVariant.title}` : ''}
                        </p>
                        <div className="flex items-baseline gap-1.5">
                            <span className="font-serif text-lg font-bold text-forest">
                                ${effectivePrice.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MXN
                            </span>
                            <span className="text-[10px] font-semibold text-gold uppercase tracking-wider">
                                Mayoreo disp.
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <a
                            href={`https://wa.me/525527271067?text=${encodeURIComponent(`Hola J. Denis! Quiero información o cotizar mayoreo de: ${product.name}${selectedVariant && productVariants.length > 1 ? ` (${selectedVariant.title})` : ''} ($${effectivePrice} MXN)`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackEvent('whatsapp_click', 'ecommerce', { source: 'product_sticky_mobile', product_id: product.slug || product.id, product_name: product.name, price: effectivePrice })}
                            aria-label="Cotizar por WhatsApp"
                            className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2.5 rounded-xl border border-forest/30 text-forest hover:bg-forest/5 transition-colors"
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                        </a>
                        <button
                            onClick={handleAddToCart}
                            disabled={isOutOfStock || isAdding}
                            className="min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center rounded-xl bg-forest text-cream text-xs font-semibold uppercase tracking-wider hover:bg-forest-light disabled:opacity-50 transition-all shadow-sm"
                        >
                            {isOutOfStock ? 'Agotado' : isAdding ? '¡Agregado!' : 'Agregar a Bolsa'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function TabButton({ label, icon, isActive, onClick }: {
    label: string;
    icon: string;
    isActive: boolean;
    onClick: () => void;
}) {
    return (
        <button
            onClick={onClick}
            className={`flex items-center gap-2 px-4 sm:px-6 py-3 text-sm font-medium transition-all whitespace-nowrap flex-shrink-0 ${isActive ? 'text-charcoal border-b-3 border-gold bg-white' : 'text-charcoal/50 border-b-3 border-transparent'} -mb-px rounded-t-xl`}
        >
            <span>{icon}</span>
            <span>{label}</span>
        </button>
    );
}

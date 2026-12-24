import { motion } from 'motion/react';
import { Flame, Sparkles, UtensilsCrossed } from 'lucide-react';

const SectionHeader = ({ variant = 'signatures' }) => {
    if (variant === 'atelier') {
        return (
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="mx-auto mt-24 mb-12 w-[80%]"
            >
                <div className="relative overflow-hidden rounded-3xl border border-[#c9a063]/30 bg-gradient-to-r from-[#1a110c] via-[#241711] to-[#1a110c] px-6 py-8 shadow-[0_18px_45px_rgba(0,0,0,0.4)] sm:px-10">
                    <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#c9a063]/10 blur-2xl" />
                    <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
                        <div className="flex items-center gap-5">
                            <span className="hidden text-4xl font-bold tracking-tighter text-[#c9a063]/35 sm:block">
                                02
                            </span>
                            <div className="hidden h-12 w-px bg-gradient-to-b from-transparent via-[#c9a063]/60 to-transparent sm:block" />
                            <div>
                                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
                                    <Flame className="h-3.5 w-3.5" />
                                    <span>House Atelier</span>
                                </div>
                                <h2 className="mea-culpa-regular mt-1 text-4xl leading-none text-cream sm:text-5xl">
                                    Maison Doré
                                </h2>
                            </div>
                        </div>

                        <div className="max-w-md border-l-2 border-[#c9a063]/50 pl-4">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-goldsoft">
                                Evening Tasting Showcase
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-parchment">
                                Bold fire-kissed reductions, plated with quiet precision and timeless French-inspired warmth.
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        );
    }

    if (variant === 'patisserie') {
        return (
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="mx-auto mt-24 mb-12 w-[80%] text-center"
            >
                <div className="flex items-center justify-center gap-4">
                    <span className="h-px flex-1 max-w-28 bg-gradient-to-r from-transparent to-[#c9a063]/60" />
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#c9a063]/40 bg-[#1a110c] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-goldsoft">
                        <UtensilsCrossed className="h-3 w-3 text-gold" />
                        03 &bull; Artisan Patisserie
                    </span>
                    <span className="h-px flex-1 max-w-28 bg-gradient-to-l from-transparent to-[#c9a063]/60" />
                </div>

                <h2 className="mea-culpa-regular mt-4 text-4xl leading-none text-gold sm:text-6xl">
                    Cocoa &amp; Crust
                </h2>

                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-parchment">
                    Crisp golden pastry meets velvety dark cocoa, finished fresh from the oven for the final course.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-[11px] uppercase tracking-[0.18em] text-goldsoft">
                    {['Slow-Baked', 'Single-Origin Cocoa', 'Served Warm'].map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full border border-[#3d2a1f] bg-[#1a110c]/80 px-3.5 py-1"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mx-auto mt-20 w-[80%] text-center"
        >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c9a063]/35 bg-[#1a110c] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
                <Sparkles className="h-3.5 w-3.5" />
                <span>01 &bull; Chef&apos;s Signatures</span>
            </div>

            <div className="mt-4 flex items-center justify-center gap-4">
                <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9a063]/70 sm:w-24" />
                <span className="h-2 w-2 rotate-45 border border-[#c9a063] bg-[#c9a063]/30" />
                <h2 className="mea-culpa-regular px-2 text-4xl leading-none text-cream sm:text-6xl">
                    Bites &amp; Bliss
                </h2>
                <span className="h-2 w-2 rotate-45 border border-[#c9a063] bg-[#c9a063]/30" />
                <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9a063]/70 sm:w-24" />
            </div>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-parchment">
                Handcrafted plates balanced for warmth, texture, and unforgettable flavor in every bite.
            </p>
        </motion.div>
    );
};

export default SectionHeader;

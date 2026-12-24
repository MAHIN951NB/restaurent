import { motion } from 'motion/react';

const phrases = [
    'HAND-ROASTED SPICES',
    'SLOW-SIMMERED STOCKS',
    'WOOD-FIRED HEARTH',
    'SEASONAL HARVEST',
    'ARTISAN PLATING',
    'TABLE HOSPITALITY',
];

const CulinaryMarquee = () => {
    const tickerItems = [...phrases, ...phrases];

    return (
        <section className="mx-auto mt-28 mb-8 w-full overflow-hidden">
            {/* Kinetic Marquee Band */}
            <div className="relative border-y border-[#c9a063]/20 bg-[#1a110c]/70 py-4">
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#241711] to-transparent sm:w-28" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#241711] to-transparent sm:w-28" />

                <motion.div
                    className="flex w-max items-center gap-8 whitespace-nowrap"
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{
                        repeat: Infinity,
                        duration: 24,
                        ease: 'linear',
                    }}
                >
                    {tickerItems.map((text, idx) => (
                        <div key={`${text}-${idx}`} className="flex items-center gap-8">
                            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-goldsoft/80 sm:text-sm">
                                {text}
                            </span>
                            <span className="h-1.5 w-1.5 rounded-full bg-[#c9a063]/70" />
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Minimalist Serif Pull-Quote */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="mx-auto mt-16 max-w-3xl px-6 text-center"
            >
                <span className="block font-serif text-5xl leading-none text-[#c9a063]/40">
                    &ldquo;
                </span>
                <blockquote className="mt-1 font-serif text-xl italic leading-relaxed text-cream sm:text-2xl">
                    Great dining is never rushed &mdash; it lingers in warmth, aroma, and conversation long after the final course.
                </blockquote>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-gold">
                    &mdash; Note From The Kitchen
                </p>
            </motion.div>
        </section>
    );
};

export default CulinaryMarquee;

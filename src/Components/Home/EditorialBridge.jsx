import { motion } from 'motion/react';

const pillars = [
    { code: 'I', label: 'Open Flame', note: 'Slow-charred depth & smoky aroma' },
    { code: 'II', label: 'Crisp & Velvet', note: 'Contrasting textures in every course' },
    { code: 'III', label: 'Warm Finish', note: 'Plated fresh at peak temperature' },
];

const EditorialBridge = () => {
    return (
        <motion.section
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative mx-auto mt-32 mb-12 w-[80%] overflow-hidden py-10"
        >
            {/* Subtle typographic watermark */}
            <p
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-6xl font-black uppercase tracking-[0.22em] text-[#c9a063]/[0.05] sm:text-8xl lg:text-9xl"
            >
                CURATED
            </p>

            <div className="relative z-10 flex flex-col gap-10 border-y border-[#c9a063]/25 py-10 lg:flex-row lg:items-end lg:justify-between">
                {/* Left: High-contrast editorial statement */}
                <div className="max-w-2xl">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.38em] text-[#a6693a]">
                        Between Courses &bull; Kitchen Philosophy
                    </p>
                    <h2 className="mt-3 text-3xl font-light leading-tight tracking-tight text-cream sm:text-5xl">
                        Where <span className="font-serif italic text-gold">patience</span> meets{' '}
                        <span className="font-bold uppercase tracking-wide text-goldsoft">
                            bold flavor
                        </span>
                        .
                    </h2>
                </div>

                {/* Right: 3 minimal vertical-divided pillars */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:max-w-xl">
                    {pillars.map((item) => (
                        <div
                            key={item.code}
                            className="border-l border-[#c9a063]/35 pl-4"
                        >
                            <span className="font-serif text-xs italic text-gold">
                                {item.code}.
                            </span>
                            <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-cream">
                                {item.label}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-muted">
                                {item.note}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
};

export default EditorialBridge;

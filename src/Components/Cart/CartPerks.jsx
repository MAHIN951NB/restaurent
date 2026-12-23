import { Clock, Flame, UtensilsCrossed } from 'lucide-react';

const perks = [
    {
        icon: Flame,
        title: 'Prepared Fresh',
        description: 'Every dish is fired to order using seasonal, locally sourced ingredients.',
    },
    {
        icon: Clock,
        title: 'Express Table & Pickup',
        description: 'Priority kitchen timing ensures your meal arrives hot and aromatic.',
    },
    {
        icon: UtensilsCrossed,
        title: 'Curated Pairings',
        description: 'Explore our signature sides and beverages to complete your course.',
    },
];

const CartPerks = () => {
    return (
        <section className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {perks.map((perk) => {
                const Icon = perk.icon;
                return (
                    <div
                        key={perk.title}
                        className="rounded-2xl border border-[#3d2a1f] bg-[#1a110c]/90 p-5 shadow-md transition-colors hover:border-[#c9a063]/40"
                    >
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#c9a063]/40 bg-[#241711] text-gold">
                            <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="text-base font-semibold text-cream">{perk.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-parchment">
                            {perk.description}
                        </p>
                    </div>
                );
            })}
        </section>
    );
};

export default CartPerks;

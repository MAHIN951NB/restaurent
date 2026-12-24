import React, { useContext, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import {
    ArrowLeft,
    Check,
    Minus,
    Package,
    Plus,
    ShoppingBag,
    ShoppingCart,
    Tag,
    UtensilsCrossed,
} from 'lucide-react';
import { contextprovider } from '../../Auth/AuthContext';
import Review from './Review';

const Details = () => {
    const { cart, setCart } = useContext(contextprovider);
    const loadedData = useLoaderData();
    const product = Array.isArray(loadedData) ? loadedData[0] : loadedData;

    const {
        name = '',
        category = '',
        price = 0,
        stock = 0,
        image = '',
        description = '',
        ingredients = [],
    } = product || {};

    const [count, setCount] = useState(0);

    const handleIncrease = () => {
        if (count < stock) {
            setCount(count + 1);
        }
    };

    const handleDecrease = () => {
        if (count > 0) {
            setCount(count - 1);
        }
    };

    const total = count * price;

    return (
        <div className="mocha min-h-screen w-full px-4 pt-24 pb-16 text-cream sm:px-8 lg:px-12">
            <div className="mx-auto max-w-6xl">
                {/* Back Link */}
                <Link
                    to="/home/categories"
                    className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-goldsoft transition-colors hover:text-gold"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Menu
                </Link>

                {/* Main Card */}
                <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#3d2a1f] bg-[#1a110c] shadow-[0_25px_70px_rgba(0,0,0,0.6)] lg:grid-cols-2">
                    {/* Left: Product Image */}
                    <div className="relative min-h-[320px] overflow-hidden bg-[#2e1e16] lg:min-h-[520px]">
                        <img
                            src={image}
                            alt={name}
                            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                        {category && (
                            <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-[#c9a063]/60 bg-[#1a110c]/85 px-4 py-1.5 text-xs font-semibold tracking-wide text-goldsoft backdrop-blur-sm">
                                <Tag className="h-3.5 w-3.5 text-gold" />
                                {category}
                            </span>
                        )}
                    </div>

                    {/* Right: Product Details */}
                    <div className="flex flex-col justify-between p-6 sm:p-10">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                                Signature Dish
                            </p>
                            <h1 className="mt-2 text-3xl font-bold tracking-tight text-cream sm:text-4xl">
                                {name}
                            </h1>

                            <p className="mt-4 text-sm leading-relaxed text-parchment sm:text-base">
                                {description}
                            </p>

                            {/* Price & Stock Row */}
                            <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-[#3d2a1f] bg-[#241711] p-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#c9a063]/40 bg-[#1a110c] text-gold">
                                        <Tag className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <span className="block text-[11px] uppercase tracking-wider text-muted">
                                            Unit Price
                                        </span>
                                        <span className="text-2xl font-bold text-gold">
                                            ${price}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#a6693a]/40 bg-[#1a110c] text-goldsoft">
                                        <Package className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <span className="block text-[11px] uppercase tracking-wider text-muted">
                                            Availability
                                        </span>
                                        <span
                                            className={`text-sm font-semibold ${
                                                stock > 0 ? 'text-goldsoft' : 'text-red-300'
                                            }`}
                                        >
                                            {stock > 0 ? `${stock} in stock` : 'Out of stock'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Ingredients List */}
                            <div className="mt-7">
                                <div className="mb-3 flex items-center gap-2">
                                    <UtensilsCrossed className="h-4 w-4 text-gold" />
                                    <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-goldsoft">
                                        Ingredients
                                    </h2>
                                </div>
                                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                    {ingredients.map((item, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-center gap-2.5 rounded-xl border border-[#3d2a1f] bg-[#241711]/70 px-3.5 py-2 text-sm text-parchment"
                                        >
                                            <Check className="h-4 w-4 shrink-0 text-gold" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Quantity Selector & Total */}
                        <div className="mt-8 border-t border-[#3d2a1f] pt-6">
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <div>
                                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                                        Quantity
                                    </span>
                                    {count >= stock && stock > 0 && (
                                        <span className="text-[11px] text-gold">
                                            Maximum stock reached
                                        </span>
                                    )}
                                </div>

                                <div className="flex items-center gap-3 rounded-full border border-[#3d2a1f] bg-[#241711] p-1.5">
                                    <button
                                        type="button"
                                        onClick={handleDecrease}
                                        disabled={count <= 0}
                                        aria-label="Decrease quantity"
                                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#3d2a1f] bg-[#1a110c] text-goldsoft transition-colors hover:border-[#c9a063] hover:text-gold disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <Minus className="h-4 w-4" />
                                    </button>

                                    <span className="min-w-8 text-center text-lg font-bold text-cream">
                                        {count}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={handleIncrease}
                                        disabled={count >= stock}
                                        aria-label="Increase quantity"
                                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#3d2a1f] bg-[#1a110c] text-goldsoft transition-colors hover:border-[#c9a063] hover:text-gold disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Total Bar */}
                            <div className="mt-6 flex items-center justify-between rounded-2xl border border-[#c9a063]/40 bg-[#241711] px-5 py-4">
                                <div className="flex items-center gap-2.5 text-parchment">
                                    <ShoppingBag className="h-5 w-5 text-gold" />
                                    <span className="text-sm font-medium uppercase tracking-wider">
                                        Total ({count} {count === 1 ? 'item' : 'items'})
                                    </span>
                                </div>
                                <span className="text-2xl font-bold text-gold">
                                    ${total}
                                </span>
                            </div>

                            <button
                                type="button"
                                onClick={() => setCart([...cart, { ...product, quantity: count }])}
                                disabled={count < 1 || stock <= 0}
                                className="btn mt-4 flex w-full items-center justify-center gap-2 text-xs disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ShoppingCart className="h-4 w-4" />
                                {count < 1 ? 'Select at least 1 item' : 'Add to Cart'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Product Reviews */}
                <Review productId={product?._id} />
            </div>
        </div>
    );
};

export default Details;

import React from 'react';

const BigImage = () => {
    return (
        <div className="relative w-full  overflow-hidden rounded-2xl select-none">

        
            <img
                src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=2000&q=90"
                alt="Luxury perfume collection"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Dark Overlay */}
        

            {/* Content */}
            <div className="relative z-10 flex flex-col justify-center items-center text-center  px-6 py-16 text-white">

                <p className="z-[-0]  uppercase tracking-[0.4em] text-sm md:text-base mb-6 text-amber-200">
                    Discover Your Signature Scent
                </p>

                <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-wide max-w-5xl leading-tight">
                    Elegance in Every Drop
                </h1>

                <p className="text-base md:text-lg lg:text-xl font-normal text-gray-200 max-w-2xl mt-8 leading-relaxed">
                    Experience the art of luxury fragrances, where timeless elegance
                    meets unforgettable aromas. Discover scents that express your
                    personality and leave a lasting impression.
                </p>

                <button className="mt-10 px-9 py-4 bg-[#C6A27E] hover:bg-[#aa805c] text-black font-semibold uppercase tracking-widest rounded-full transition-all duration-300 hover:scale-105">
                    Explore Collection
                </button>

            </div>
        </div>
    );
};

export default BigImage;
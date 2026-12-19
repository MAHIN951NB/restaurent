import React from 'react';

const Card = () => {
  return (
    <div className="w-full min-h-screen bg-[#C6A27E] py-16 px-4">

      <div className="flex justify-center flex-wrap w-full bg-red-400">

        <div className="w-[80%] flex flex-col gap-y-4">

          {/* Top 3 Cards */}
<div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] max-[500px]:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-2.5">
    <div className="h-48 bg-black rounded-2xl"></div>
    <div className="h-48 bg-black rounded-2xl"></div>
    <div className="h-48 bg-black rounded-2xl max-[1181px]:col-span-2 max-[798px]:col-span-1"></div>
    </div>

          {/* Bottom 3 Cards */}
          <div className="flex  justify-center gap-8 w-full flex-wrap">

                <div className=" bg-black text-white rounded-2xl p-8 flex-1">
                <h2 className="text-2xl font-semibold mb-4">Luxury Perfume</h2>
                <p className="text-gray-300 leading-relaxed">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Voluptatem, consequatur. Lorem ipsum dolor sit amet consectetur
                    adipisicing elit. Quisquam, voluptatibus.
                </p>
                </div>

                <div className=" bg-black text-white rounded-2xl p-8 flex-1">
                <h2 className="text-2xl font-semibold mb-4">Premium Collection</h2>
                <p className="text-gray-300 leading-relaxed">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Voluptatem, consequatur. Lorem ipsum dolor sit amet consectetur
                    adipisicing elit. Quisquam, voluptatibus.
                </p>
                </div>

                <div className=" bg-black text-white rounded-2xl p-8 flex-1">
                <h2 className="text-2xl font-semibold mb-4">Exclusive Fragrance</h2>
                <p className="text-gray-300 leading-relaxed">
                    Lorem 
    
                </p>
                </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Card;
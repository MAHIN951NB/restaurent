
import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

const Sidebar = () => {

    const [open, setOpen] = useState(null);

    const categories = [
        {
            id: 1,
            name: 'Food',
            subcategories: ['Burger', 'Pizza', 'Pasta']
        },
        {
            id: 2,
            name: 'Drinks',
            subcategories: ['Coffee', 'Juice', 'Milkshake']
        },
        {
            id: 3,
            name: 'Desserts',
            subcategories: ['Cake', 'Ice Cream', 'Brownies']
        }
    ];

    const handleToggle = (id) => {
       if(id){
        setOpen(open === id ? null : id)
       }
    };

    return (
        <aside className="w-full border-b md:border-b-0 md:border-r md:h-full md:overflow-y-auto p-4">

            <h2 className="text-xl font-bold mb-6">
                Categories
            </h2>

            <div className='flex flex-col gap-3'>
                {categories.map(list=> <div  key={list.id}>
                    <button onClick={()=>handleToggle(list.id)} className='cursor-pointer flex justify-between bg-red-600 w-full p-1'>
                        {list.name}
                        {open === list.id ? <ChevronDown/> : <ChevronRight/> }
                    </button>
                    <div>
                        {list.subcategories.map(newlist=><div newlist={newlist}>
                            {open === list.id && newlist}
                        </div>)}
                    </div>
                </div>)}
            </div>

        </aside>
    );
};

export default Sidebar;

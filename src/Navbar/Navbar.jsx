import React, { useEffect, useRef, useState } from 'react';
import Burger from '../assets/restaurent_icon.png';
import Yummy from '../assets/text.png';
import { NavLink } from 'react-router';
import { ChevronDown } from 'lucide-react';

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [visible, setVisible] = useState(true);
    const lastScrollYRef = useRef(0);

    useEffect(() => {
        lastScrollYRef.current = window.scrollY;

        const handleScroll = () => {
            const currentY = window.scrollY;
            const prevY = lastScrollYRef.current;

            if (currentY <= 10) {
                setVisible(true);
            } else if (currentY > prevY + 2) {
                setVisible(false);
                setOpen(false);
            } else if (currentY < prevY - 2) {
                setVisible(true);
            }

            lastScrollYRef.current = currentY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const arrow = () => {
        setOpen((prev) => !prev);
    };

    return (
        <>
            <div
                className={`rounded-3xl bg-black px-1 transition-all duration-300 sm:px-2 sm:border-x border-white ${
                    visible
                        ? 'opacity-100 translate-y-0 pointer-events-auto'
                        : 'opacity-0 -translate-y-full pointer-events-none'
                }`}
            >
                <div className='text-white capitalize rounded-2xl border-0 flex justify-between items-center px-1 sm:px-2 text-xs sm:text-sm md:text-base'>
                    <div className='text-2xl max-[1050px]:text-xl hidden sm:flex gap-2 sm:gap-4 md:gap-8'>
                        <NavLink>Home</NavLink>
                        <NavLink>Categories</NavLink>
                        <NavLink>Menu</NavLink>
                    </div>
                    <div className='flex items-center flex-col mx-auto sm:mx-0'>
                        <div className='relative shrink-0 mx-6'>
                            <img className='w-[100px] sm:w-20' width={60} src={Burger} alt="" />
                            <img className='hidden sm:block absolute top-3 sm:scale-100 md:scale-152' width={200} src={Yummy} alt="" />
                        </div>
                        <div className='block sm:hidden'>
                            <div onClick={arrow}>
                                <div className='flex justify-center'><ChevronDown className={`transition-transform duration-500 ${open ? 'rotate-180' : 'rotate-0'}`} /></div>
                                <div className={`bg-yellow-300 w-screen text-center overflow-hidden transition-all duration-700 ease-in-out ${open ? 'max-h-96' : 'max-h-0'}`}>
                                    <div>hello</div>
                                    <div>bye</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='hidden sm:flex items-center gap-2 sm:gap-4 md:gap-8 text-2xl max-[1050px]:text-xl'>
                        <NavLink>avatar</NavLink>
                        <button className='bg-amber-100 text-black px-1 border-0 rounded-[5px] capitalize font-bold cursor-pointer'>logout</button>
                        <NavLink>about</NavLink>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;

import React, { useEffect, useRef, useState } from 'react';
import Burger from '../assets/restaurent_icon.png';
import Yummy from '../assets/text.png';
import { NavLink, useLocation } from 'react-router';
import { ChevronDown, ShoppingCart, User } from 'lucide-react';
import { Link } from 'react-router';
import { contextprovider } from '../Auth/AuthContext';
import { useContext } from 'react';

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [visible, setVisible] = useState(true);
    const lastScrollYRef = useRef(0);
    const { pathname } = useLocation();
    const isCategoriesPage = pathname.includes('/categories');
    const {user, loading, logout, cart = []} = useContext(contextprovider)

    useEffect(() => {
        if (isCategoriesPage) {
            setVisible(true);
            return;
        }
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
    }, [isCategoriesPage]);

    const isNavbarVisible = isCategoriesPage || visible;

    const arrow = () => {
        setOpen((prev) => !prev);
    };

    return (
        <>
            <div
                className={`select-none min-h-18 flex items-center py-2 montecarlo-regular text-gold border-walnut espresso px-1 transition-all duration-300 sm:px-2 ${
                    isNavbarVisible
                        ? 'opacity-100 translate-y-0 pointer-events-auto'
                        : 'opacity-0 -translate-y-full pointer-events-none'
                }`}
            >
                <div className='w-full capitalize border-0 flex justify-between items-center px-1 sm:px-2 text-xs sm:text-sm md:text-base'>
                    <div className='text-base md:text-xl lg:text-2xl hidden sm:flex gap-2 sm:gap-3 md:gap-6 lg:gap-8'>
                        <NavLink to={'/home'}>Home</NavLink>
                        <NavLink to={'/home/categories'}>Categories</NavLink>
                        {!loading && user && <NavLink to={'/home/dashboard'}>Dashboard</NavLink>}
                        <NavLink>Menu</NavLink>
                    </div>
                    <div className='flex items-center flex-col mx-auto sm:mx-0 shrink-0'>
                        <div className='relative shrink-0 mx-2 md:mx-6'>
                            <img className='w-[56px] sm:w-14 md:w-16 lg:w-20 shrink-0' width={60} src={Burger} alt="" />
                            <img className='hidden md:block absolute top-3 md:scale-125 lg:scale-152' width={200} src={Yummy} alt="" />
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
                    <div className='hidden sm:flex items-center gap-2 sm:gap-3 md:gap-6 lg:gap-8 text-base md:text-xl lg:text-2xl'>
                        <Link
                            to={'/home/cart'}
                            aria-label="Cart"
                            className='relative inline-flex items-center justify-center text-gold hover:text-goldsoft transition-colors'
                        >
                            <ShoppingCart className='h-6 w-6' />
                            <span className='absolute -top-2 -right-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c9a063] px-1 text-xs font-bold text-[#1a110c]'>
                                {cart.length}
                            </span>
                        </Link>
                        {loading ? (
                            <>
                                <div className='h-9 w-9 animate-pulse rounded-full border border-[#3d2a1f] bg-[#241711]' />
                                <div className='h-8 w-20 animate-pulse rounded-full border border-[#3d2a1f] bg-[#241711]' />
                            </>
                        ) : (
                            <>
                                <div
                                    className='avatar'
                                    title={user?.displayName || user?.email || 'Guest'}
                                >
                                    <div className='flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[#c9a063]/60 bg-[#241711] text-gold'>
                                        {user?.photoURL ? (
                                            <img
                                                src={user.photoURL}
                                                alt={user.displayName || 'User avatar'}
                                                referrerPolicy='no-referrer'
                                                className='h-full w-full object-cover'
                                            />
                                        ) : (
                                            <User className='h-5 w-5' />
                                        )}
                                    </div>
                                </div>
                                {user ? <Link onClick={logout} to={'/signin'} className='btn-outline'>logout</Link> : <Link to={'/signin'} className='btn-outline'>signin</Link>}
                            </>
                        )}
                        <NavLink>about</NavLink>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;

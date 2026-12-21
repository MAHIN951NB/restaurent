import { Phone, Mail, MapPin, Clock, UtensilsCrossed } from 'lucide-react';

const Footer = () => {
    return (
        <div className="espresso text-[#cdbba5] border-t border-[#c9a063]/25 mt-24">
            <div className="w-[90%] max-w-7xl mx-auto py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                {/* Brand & About */}
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <span className="p-2.5 rounded-full bg-[#241711] border border-[#c9a063]/40 text-[#c9a063]">
                            <UtensilsCrossed className="w-5 h-5" />
                        </span>
                        <span className="mea-culpa-regular text-4xl text-[#e0c08a] leading-none">
                            Maison Doré
                        </span>
                    </div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#c9a063] pt-1">
                        About Us
                    </h3>
                    <p className="text-sm leading-relaxed text-[#cdbba5]/90">
                        Crafting unforgettable culinary moments with slow-simmered heritage recipes,
                        hand-roasted spices, and warm hospitality in the heart of the city.
                    </p>
                    <div className="flex items-center gap-2.5 text-xs text-[#e0c08a] pt-1">
                        <Clock className="w-4 h-4 text-[#c9a063] shrink-0" />
                        <span>Open Daily: 11:00 AM – 11:30 PM</span>
                    </div>
                </div>

                {/* Locations */}
                <div className="space-y-4">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#c9a063]">
                        Our Locations
                    </h3>
                    <ul className="space-y-4 text-sm">
                        <li className="flex items-start gap-3">
                            <MapPin className="w-4 h-4 text-[#c9a063] mt-1 shrink-0" />
                            <div>
                                <p className="font-semibold text-[#f3e9dc]">Main Headquarters</p>
                                <p className="text-[#cdbba5]/85">New Market, Dhaka 1205, Bangladesh</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <MapPin className="w-4 h-4 text-[#c9a063] mt-1 shrink-0" />
                            <div>
                                <p className="font-semibold text-[#f3e9dc]">Gulshan Lounge</p>
                                <p className="text-[#cdbba5]/85">Road 71, Gulshan-2, Dhaka 1212</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <MapPin className="w-4 h-4 text-[#c9a063] mt-1 shrink-0" />
                            <div>
                                <p className="font-semibold text-[#f3e9dc]">Dhanmondi Bistro</p>
                                <p className="text-[#cdbba5]/85">Satmasjid Road, Dhaka 1209</p>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Quick Info */}
                <div className="space-y-4">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#c9a063]">
                        Explore
                    </h3>
                    <ul className="space-y-3 text-sm">
                        <li>
                            <a
                                href="#menu"
                                className="no-underline hover:no-underline text-[#cdbba5] hover:text-[#e0c08a] transition-colors"
                            >
                                Signature Menu
                            </a>
                        </li>
                        <li>
                            <a
                                href="#reservations"
                                className="no-underline hover:no-underline text-[#cdbba5] hover:text-[#e0c08a] transition-colors"
                            >
                                Table Reservations
                            </a>
                        </li>
                        <li>
                            <a
                                href="#catering"
                                className="no-underline hover:no-underline text-[#cdbba5] hover:text-[#e0c08a] transition-colors"
                            >
                                Private Dining &amp; Catering
                            </a>
                        </li>
                        <li>
                            <a
                                href="#story"
                                className="no-underline hover:no-underline text-[#cdbba5] hover:text-[#e0c08a] transition-colors"
                            >
                                Our Culinary Story
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Contacts & Socials */}
                <div className="space-y-4">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#c9a063]">
                        Contact &amp; Socials
                    </h3>
                    <div className="space-y-3.5 text-sm">
                        <a
                            href="tel:+8801700000000"
                            className="no-underline hover:no-underline flex items-center gap-3 text-[#cdbba5] hover:text-[#e0c08a] transition-colors group"
                        >
                            <span className="p-2 rounded-lg bg-[#241711] border border-[#3d2a1f] group-hover:border-[#c9a063]/60 transition-colors">
                                <Phone className="w-4 h-4 text-[#c9a063]" />
                            </span>
                            <span>+880 1700-000000</span>
                        </a>

                        <a
                            href="mailto:hello@maisondore.com"
                            className="no-underline hover:no-underline flex items-center gap-3 text-[#cdbba5] hover:text-[#e0c08a] transition-colors group"
                        >
                            <span className="p-2 rounded-lg bg-[#241711] border border-[#3d2a1f] group-hover:border-[#c9a063]/60 transition-colors">
                                <Mail className="w-4 h-4 text-[#c9a063]" />
                            </span>
                            <span>hello@maisondore.com</span>
                        </a>

                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noreferrer"
                            className="no-underline hover:no-underline flex items-center gap-3 text-[#cdbba5] hover:text-[#e0c08a] transition-colors group"
                        >
                            <span className="p-2 rounded-lg bg-[#241711] border border-[#3d2a1f] group-hover:border-[#c9a063]/60 transition-colors">
                                <svg className="w-4 h-4 text-[#c9a063]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                                </svg>
                            </span>
                            <span>Facebook</span>
                        </a>

                        <a
                            href="https://youtube.com"
                            target="_blank"
                            rel="noreferrer"
                            className="no-underline hover:no-underline flex items-center gap-3 text-[#cdbba5] hover:text-[#e0c08a] transition-colors group"
                        >
                            <span className="p-2 rounded-lg bg-[#241711] border border-[#3d2a1f] group-hover:border-[#c9a063]/60 transition-colors">
                                <svg className="w-4 h-4 text-[#c9a063]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                                    <path d="m10 15 5-3-5-3z" />
                                </svg>
                            </span>
                            <span>YouTube</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-[#3d2a1f]/80">
                <div className="w-[90%] max-w-7xl mx-auto py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8f7b69]">
                    <p>&copy; {new Date().getFullYear()} Maison Doré. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <a href="#privacy" className="no-underline hover:no-underline text-[#8f7b69] hover:text-[#e0c08a] transition-colors">
                            Privacy Policy
                        </a>
                        <a href="#terms" className="no-underline hover:no-underline text-[#8f7b69] hover:text-[#e0c08a] transition-colors">
                            Terms of Service
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;

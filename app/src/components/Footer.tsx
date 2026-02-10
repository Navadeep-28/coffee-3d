"use client";

import { motion } from "framer-motion";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        shop: [
            { name: "All Products", href: "#" },
            { name: "Best Sellers", href: "#" },
            { name: "New Arrivals", href: "#" },
            { name: "Subscriptions", href: "#" },
        ],
        company: [
            { name: "Our Story", href: "#" },
            { name: "Sourcing", href: "#" },
            { name: "Sustainability", href: "#" },
            { name: "Careers", href: "#" },
        ],
        support: [
            { name: "FAQ", href: "#" },
            { name: "Shipping", href: "#" },
            { name: "Returns", href: "#" },
            { name: "Contact", href: "#" },
        ],
    };

    return (
        <footer className="relative bg-[#1A0F0A] border-t border-[#5A4034]/30">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-1"
                    >
                        <h3 className="text-2xl font-serif font-bold text-[#F5E6D3]">
                            Artisan Coffee
                        </h3>
                        <p className="mt-4 text-[#C9B8A0] text-sm leading-relaxed">
                            Crafting exceptional coffee experiences since 2010. Every cup tells
                            a story of passion, quality, and dedication.
                        </p>
                        <div className="mt-6 flex gap-4">
                            {["Twitter", "Instagram", "Facebook"].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-[#2D1810] border border-[#5A4034] flex items-center justify-center text-[#C9B8A0] hover:bg-[#4F9C8F] hover:text-[#F5E6D3] hover:border-[#4F9C8F] transition-all"
                                >
                                    <span className="text-xs">{social[0]}</span>
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([category, links], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: (index + 1) * 0.1 }}
                        >
                            <h4 className="text-sm uppercase tracking-widest text-[#4F9C8F] font-semibold mb-4">
                                {category}
                            </h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.href}
                                            className="text-[#C9B8A0] hover:text-[#F5E6D3] transition-colors text-sm"
                                        >
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Newsletter */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 pt-12 border-t border-[#5A4034]/30"
                >
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h4 className="text-xl font-serif font-semibold text-[#F5E6D3]">
                                Stay in the Loop
                            </h4>
                            <p className="text-[#C9B8A0] text-sm">
                                Get exclusive offers and coffee tips delivered to your inbox.
                            </p>
                        </div>
                        <div className="flex gap-2 w-full md:w-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 md:w-64 px-4 py-3 bg-[#2D1810] border border-[#5A4034] rounded-lg text-[#F5E6D3] placeholder-[#8B7355] focus:outline-none focus:border-[#4F9C8F] transition-colors"
                            />
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="px-6 py-3 bg-[#4F9C8F] text-[#F5E6D3] rounded-lg font-medium hover:bg-[#5CB8A8] transition-colors"
                            >
                                Subscribe
                            </motion.button>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-[#5A4034]/30 py-6">
                <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#8B7355]">
                    <p>© {currentYear} Artisan Coffee. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-[#C9B8A0] transition-colors">
                            Privacy Policy
                        </a>
                        <a href="#" className="hover:text-[#C9B8A0] transition-colors">
                            Terms of Service
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

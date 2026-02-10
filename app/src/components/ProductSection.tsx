"use client";

import { motion } from "framer-motion";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

export default function ProductSection() {
    return (
        <section className="relative py-24 px-4 md:px-8 bg-gradient-to-b from-[#1A0F0A] to-[#2D1810]">
            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-[#D4A574]/5 rounded-full blur-3xl" />
                <div className="absolute bottom-40 right-10 w-96 h-96 bg-[#4F9C8F]/5 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-[#4F9C8F] text-sm uppercase tracking-[0.3em] font-medium">
                        Our Collection
                    </span>
                    <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#F5E6D3]">
                        Premium Coffee Blends
                    </h2>
                    <p className="mt-4 text-lg text-[#C9B8A0] max-w-2xl mx-auto">
                        From single-origin to carefully crafted blends, discover coffees
                        that will transform your daily ritual into an extraordinary experience.
                    </p>
                </motion.div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index} />
                    ))}
                </div>

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-16 text-center"
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 bg-transparent border-2 border-[#4F9C8F] text-[#4F9C8F] rounded-full font-semibold text-lg transition-all hover:bg-[#4F9C8F] hover:text-[#F5E6D3]"
                    >
                        View All Products
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
}

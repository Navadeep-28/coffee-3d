"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Product } from "@/data/products";

interface ProductCardProps {
    product: Product;
    index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
    const renderStars = (rating: number) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;

        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars.push(
                    <span key={i} className="text-[#FFD700]">
                        ★
                    </span>
                );
            } else if (i === fullStars && hasHalfStar) {
                stars.push(
                    <span key={i} className="text-[#FFD700]">
                        ★
                    </span>
                );
            } else {
                stars.push(
                    <span key={i} className="text-[#5A4034]">
                        ★
                    </span>
                );
            }
        }
        return stars;
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative bg-[#2D1810] rounded-2xl overflow-hidden border border-[#5A4034] card-hover"
        >
            {/* Badge */}
            {product.badge && (
                <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-[#4F9C8F] text-[#F5E6D3] text-xs font-semibold rounded-full">
                    {product.badge}
                </div>
            )}

            {/* Image Container */}
            <div className="relative h-56 overflow-hidden bg-[#3D2820]">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D1810] via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="p-6">
                {/* Category */}
                <span className="text-xs uppercase tracking-widest text-[#4F9C8F] font-medium">
                    {product.category.replace("-", " ")}
                </span>

                {/* Title */}
                <h3 className="mt-2 text-xl font-serif font-semibold text-[#F5E6D3] group-hover:text-[#D4A574] transition-colors">
                    {product.name}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm text-[#C9B8A0] line-clamp-2">
                    {product.description}
                </p>

                {/* Rating */}
                <div className="mt-3 flex items-center gap-2">
                    <div className="flex">{renderStars(product.rating)}</div>
                    <span className="text-sm text-[#C9B8A0]">({product.rating})</span>
                </div>

                {/* Price & CTA */}
                <div className="mt-4 flex items-center justify-between">
                    <span className="text-2xl font-bold text-[#F5E6D3]">
                        ${product.price.toFixed(2)}
                    </span>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-[#4F9C8F] text-[#F5E6D3] rounded-lg font-medium text-sm transition-all hover:bg-[#5CB8A8] hover:shadow-lg hover:shadow-[#4F9C8F]/30"
                    >
                        Add to Cart
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
}

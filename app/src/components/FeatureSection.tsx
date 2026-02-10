"use client";

import { motion } from "framer-motion";
import { features } from "@/data/products";
import Image from "next/image";

export default function FeatureSection() {
    return (
        <section className="relative py-24 px-4 md:px-8 bg-[#2D1810] overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, #D4A574 1px, transparent 0)`,
                        backgroundSize: "40px 40px",
                    }}
                />
            </div>

            <div className="relative max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <span className="text-[#4F9C8F] text-sm uppercase tracking-[0.3em] font-medium">
                        Why Choose Us
                    </span>
                    <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#F5E6D3]">
                        The Artisan Difference
                    </h2>
                </motion.div>

                {/* Features Grid with Center Image */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                    {/* Left Features */}
                    <div className="space-y-8">
                        {features.slice(0, 2).map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className="text-right lg:pr-8"
                            >
                                <div className="inline-flex items-center justify-end gap-4 mb-3">
                                    <h3 className="text-xl font-serif font-semibold text-[#F5E6D3]">
                                        {feature.title}
                                    </h3>
                                    <span className="text-3xl">{feature.icon}</span>
                                </div>
                                <p className="text-[#C9B8A0] leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Center Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative mx-auto order-first lg:order-none"
                    >
                        <div className="relative w-64 h-64 md:w-80 md:h-80">
                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-b from-[#D4A574]/30 to-[#4F9C8F]/30 rounded-full blur-3xl scale-150" />

                            {/* Coffee Cup Image */}
                            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-[#5A4034]">
                                <Image
                                    src="/frames/frame_40.gif"
                                    alt="Premium Coffee"
                                    fill
                                    className="object-cover"
                                    unoptimized
                                />
                            </div>

                            {/* Decorative Ring */}
                            <div className="absolute -inset-4 border-2 border-[#D4A574]/20 rounded-full" />
                            <div className="absolute -inset-8 border border-[#D4A574]/10 rounded-full" />
                        </div>
                    </motion.div>

                    {/* Right Features */}
                    <div className="space-y-8">
                        {features.slice(2, 4).map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className="text-left lg:pl-8"
                            >
                                <div className="inline-flex items-center gap-4 mb-3">
                                    <span className="text-3xl">{feature.icon}</span>
                                    <h3 className="text-xl font-serif font-semibold text-[#F5E6D3]">
                                        {feature.title}
                                    </h3>
                                </div>
                                <p className="text-[#C9B8A0] leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-24 text-center"
                >
                    <div className="glass rounded-2xl p-8 md:p-12 max-w-3xl mx-auto">
                        <h3 className="text-2xl md:text-3xl font-serif font-semibold text-[#F5E6D3] mb-4">
                            Start Your Coffee Journey
                        </h3>
                        <p className="text-[#C9B8A0] mb-6">
                            Join thousands of coffee lovers who trust us for their daily brew.
                            Free shipping on orders over $50.
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn-primary text-lg"
                        >
                            Shop Now
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

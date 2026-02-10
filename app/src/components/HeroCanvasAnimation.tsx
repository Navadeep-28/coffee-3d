"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useScroll, useSpring, useTransform, MotionValue } from "framer-motion";

const TOTAL_FRAMES = 80;
const FRAME_PATH = "/frames/frame_";
const FRAME_EXT = ".gif";

interface TextOverlay {
    text: string;
    subtext?: string;
    startProgress: number;
    endProgress: number;
}

const textOverlays: TextOverlay[] = [
    {
        text: "Artisan Coffee",
        subtext: "Experience the ritual",
        startProgress: 0,
        endProgress: 0.25,
    },
    {
        text: "Hand Roasted",
        subtext: "Small batch perfection",
        startProgress: 0.25,
        endProgress: 0.5,
    },
    {
        text: "Pure Aroma",
        subtext: "Every cup tells a story",
        startProgress: 0.5,
        endProgress: 0.75,
    },
    {
        text: "Crafted for You",
        subtext: "Discover your perfect blend",
        startProgress: 0.75,
        endProgress: 1,
    },
];

const getTextOpacity = (overlay: TextOverlay, progress: number): number => {
    const fadeInStart = overlay.startProgress;
    const fadeInEnd = overlay.startProgress + 0.05;
    const fadeOutStart = overlay.endProgress - 0.05;
    const fadeOutEnd = overlay.endProgress;

    if (progress < fadeInStart || progress > fadeOutEnd) return 0;
    if (progress >= fadeInEnd && progress <= fadeOutStart) return 1;
    if (progress < fadeInEnd)
        return (progress - fadeInStart) / (fadeInEnd - fadeInStart);
    return (fadeOutEnd - progress) / (fadeOutEnd - fadeOutStart);
};

function TextOverlayItem({
    overlay,
    springProgress,
}: {
    overlay: TextOverlay;
    springProgress: MotionValue<number>;
}) {
    const opacity = useTransform(springProgress, (progress) =>
        getTextOpacity(overlay, progress)
    );

    return (
        <motion.div
            className="absolute text-center px-4"
            style={{ opacity }}
        >
            <motion.h1
                className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold tracking-tight"
                style={{
                    color: "#F5E6D3",
                    textShadow: "0 0 60px rgba(212, 165, 116, 0.4)",
                }}
            >
                {overlay.text}
            </motion.h1>
            {overlay.subtext && (
                <motion.p
                    className="mt-4 text-xl md:text-2xl lg:text-3xl text-[#C9B8A0] font-sans tracking-wide"
                    style={{
                        textShadow: "0 0 30px rgba(0, 0, 0, 0.8)",
                    }}
                >
                    {overlay.subtext}
                </motion.p>
            )}
        </motion.div>
    );
}

function ScrollIndicator({
    springProgress,
}: {
    springProgress: MotionValue<number>;
}) {
    const opacity = useTransform(springProgress, [0, 0.15], [1, 0]);

    return (
        <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
            style={{ opacity }}
        >
            <span className="text-sm text-[#C9B8A0] mb-2 tracking-widest uppercase">
                Scroll to explore
            </span>
            <div className="w-6 h-10 border-2 border-[#C9B8A0] rounded-full flex justify-center">
                <motion.div
                    className="w-1.5 h-3 bg-[#D4A574] rounded-full mt-2"
                    animate={{
                        y: [0, 12, 0],
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            </div>
        </motion.div>
    );
}

export default function HeroCanvasAnimation() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [loadedFrames, setLoadedFrames] = useState<HTMLImageElement[]>([]);
    const [loadProgress, setLoadProgress] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);
    const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });

    // Scroll progress within the container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Spring physics for smooth animation
    const springProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    // Anti-gravity Y offset based on scroll velocity
    const yOffset = useTransform(springProgress, [0, 0.5, 1], [15, 0, -15]);

    // Preload all frames
    useEffect(() => {
        const frames: HTMLImageElement[] = [];
        let loadedCount = 0;

        const loadFrame = (index: number): Promise<HTMLImageElement> => {
            return new Promise((resolve, reject) => {
                const img = new Image();
                img.onload = () => {
                    loadedCount++;
                    setLoadProgress((loadedCount / TOTAL_FRAMES) * 100);
                    resolve(img);
                };
                img.onerror = reject;
                img.src = `${FRAME_PATH}${index}${FRAME_EXT}`;
            });
        };

        const preloadAllFrames = async () => {
            try {
                const loadPromises = Array.from({ length: TOTAL_FRAMES }, (_, i) =>
                    loadFrame(i)
                );
                const loadedImages = await Promise.all(loadPromises);
                frames.push(...loadedImages);
                setLoadedFrames(frames);
                setIsLoaded(true);
            } catch (error) {
                console.error("Error loading frames:", error);
            }
        };

        preloadAllFrames();
    }, []);

    // Handle canvas resize
    useEffect(() => {
        const updateCanvasSize = () => {
            if (typeof window !== "undefined") {
                setCanvasSize({
                    width: window.innerWidth,
                    height: window.innerHeight,
                });
            }
        };

        updateCanvasSize();
        window.addEventListener("resize", updateCanvasSize);
        return () => window.removeEventListener("resize", updateCanvasSize);
    }, []);

    // Draw frame on canvas
    const drawFrame = useCallback(
        (frameIndex: number, yOffsetValue: number) => {
            const canvas = canvasRef.current;
            const ctx = canvas?.getContext("2d");

            if (!canvas || !ctx || !loadedFrames[frameIndex]) return;

            const img = loadedFrames[frameIndex];

            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Calculate scaling to contain image
            const scale = Math.max(
                canvas.width / img.width,
                canvas.height / img.height
            );
            const scaledWidth = img.width * scale;
            const scaledHeight = img.height * scale;
            const x = (canvas.width - scaledWidth) / 2;
            const y = (canvas.height - scaledHeight) / 2 + yOffsetValue;

            // Draw the frame
            ctx.drawImage(img, x, y, scaledWidth, scaledHeight);
        },
        [loadedFrames]
    );

    // Render animation based on scroll
    useEffect(() => {
        if (!isLoaded || loadedFrames.length === 0) return;

        const unsubscribeProgress = springProgress.on("change", (progress) => {
            const frameIndex = Math.min(
                Math.floor(progress * (TOTAL_FRAMES - 1)),
                TOTAL_FRAMES - 1
            );
            const currentYOffset = yOffset.get();
            drawFrame(frameIndex, currentYOffset);
        });

        // Initial draw
        drawFrame(0, 0);

        return () => {
            unsubscribeProgress();
        };
    }, [isLoaded, loadedFrames, springProgress, yOffset, drawFrame]);

    return (
        <div
    	    ref={containerRef}
            className="relative h-[500vh]"
            style={{ background: "#1A0F0A", position: "relative" }}
	>
            {/* Loading Screen */}
            {!isLoaded && (
                <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1A0F0A]">
                    <motion.div
                        className="text-4xl md:text-5xl font-serif text-[#F5E6D3] mb-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        Loading Experience...
                    </motion.div>
                    <div className="w-64 h-2 bg-[#2D1810] rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-[#D4A574] to-[#4F9C8F]"
                            style={{ width: `${loadProgress}%` }}
                            transition={{ duration: 0.1 }}
                        />
                    </div>
                    <p className="mt-4 text-[#C9B8A0]">{Math.round(loadProgress)}%</p>
                </div>
            )}

            {/* Sticky Canvas Container */}
            <div className="sticky top-0 h-screen overflow-hidden">
                <canvas
                    ref={canvasRef}
                    width={canvasSize.width}
                    height={canvasSize.height}
                    className="absolute inset-0"
                    style={{ background: "#1A0F0A" }}
                />

                {/* Text Overlays */}
                {isLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        {textOverlays.map((overlay, index) => (
                            <TextOverlayItem
                                key={index}
                                overlay={overlay}
                                springProgress={springProgress}
                            />
                        ))}
                    </div>
                )}

                {/* Scroll Indicator */}
                {isLoaded && (
                    <ScrollIndicator springProgress={springProgress} />
                )}
            </div>
        </div>
    );
}
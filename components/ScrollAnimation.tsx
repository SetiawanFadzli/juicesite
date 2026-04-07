"use client";
import React, { useEffect, useRef } from "react";

const frameCount = 151;
const currentFrame = (index: number) =>
    `/images/ezgif-frame-${index.toString().padStart(3, "0")}.jpg`;

function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, w: number, h: number) {
    const imageAspect = img.width / img.height;
    const canvasAspect = w / h;
    let renderableHeight, renderableWidth, xStart, yStart;

    if (imageAspect < canvasAspect) {
        // image is taller than canvas, based on aspect ratio
        renderableWidth = w;
        renderableHeight = w / imageAspect;
        xStart = 0;
        yStart = (h - renderableHeight) / 2;
    } else {
        // image is wider than canvas
        renderableHeight = h;
        renderableWidth = h * imageAspect;
        yStart = 0;
        xStart = (w - renderableWidth) / 2;
    }
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, xStart, yStart, renderableWidth, renderableHeight);
}

export default function ScrollAnimation({ children }: { children?: React.ReactNode }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext("2d");
        if (!context) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const img = new Image();
        img.src = currentFrame(1);
        img.onload = () => {
            drawCover(context, img, canvas.width, canvas.height);
        };

        // Preload images
        const preloadImages = () => {
            for (let i = 1; i <= frameCount; i++) {
                const _img = new Image();
                _img.src = currentFrame(i);
            }
        };
        preloadImages();

        let lastFrame = 0;

        const updateImage = (index: number) => {
            if (index === lastFrame) return; // Optimize
            lastFrame = index;
            const _img = new Image();
            _img.src = currentFrame(index);
            _img.onload = () => {
                drawCover(context, _img, canvas.width, canvas.height);
            };
        };

        const handleScroll = () => {
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            const containerTop = window.scrollY + rect.top;
            const containerHeight = rect.height;

            let scrollTop = window.scrollY - containerTop;
            if (scrollTop < 0) scrollTop = 0;

            const maxScrollTop = containerHeight - window.innerHeight;

            let scrollFraction = scrollTop / maxScrollTop;
            if (scrollFraction < 0) scrollFraction = 0;
            if (scrollFraction > 1) scrollFraction = 1;

            const frameIndex = Math.min(
                frameCount - 1,
                Math.floor(scrollFraction * frameCount)
            );

            requestAnimationFrame(() => updateImage(frameIndex + 1));
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        let resizeTimer: NodeJS.Timeout;
        const handleResize = () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
                handleScroll();
            }, 50);
        };
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <div ref={containerRef} className="h-[400vh] bg-black w-full relative">
            <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-black">
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0 opacity-80" />
            </div>
            <div className="absolute top-0 left-0 w-full z-10 text-white">
                {children}
            </div>
        </div>
    );
}

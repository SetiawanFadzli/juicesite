"use client";

import Link from "next/link";
import { useState } from "react";

export default function ExperiencePage() {
    const [showModal, setShowModal] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');

    return (
        <main className="min-h-screen bg-zinc-950 font-sans text-white selection:bg-red-900 selection:text-white">
            {/* Navigation */}
            <nav className="fixed top-0 w-full p-6 z-40 flex justify-between items-center bg-zinc-950/80 backdrop-blur-md border-b border-white/5">
                <div className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-red-500 via-rose-600 to-red-900">
                    POMEBANK
                </div>
                <Link href="/" className="text-sm font-medium tracking-widest uppercase hover:text-red-500 transition-colors">
                    Back to Home
                </Link>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-8 max-w-5xl mx-auto flex flex-col items-center text-center">
                <h1 className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-lg">
                    The Miracle of <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-700">Pomegranate</span>
                </h1>
                <p className="text-xl text-zinc-400 font-light max-w-2xl leading-relaxed">
                    Unlock the ancient secrets of cellular health with our premium formulation. Choose your preferred package below to start your journey.
                </p>
            </section>

            {/* Pricing / Products */}
            <section className="px-8 pb-32 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Basic Tier */}
                <div className="bg-zinc-900/50 rounded-3xl p-8 border border-white/5 flex flex-col hover:border-red-500/50 transition-colors duration-300">
                    <h3 className="text-2xl font-bold text-white mb-2">Starter Elixir</h3>
                    <p className="text-zinc-500 mb-6">Perfect for discovering the benefits.</p>
                    <div className="text-5xl font-black text-white mb-8">$49<span className="text-xl text-zinc-500 font-medium">/mo</span></div>
                    <ul className="space-y-4 mb-8 flex-1">
                        <li className="flex items-center text-zinc-300">
                            <span className="text-red-500 mr-3">✦</span> 30-day supply
                        </li>
                        <li className="flex items-center text-zinc-300">
                            <span className="text-red-500 mr-3">✦</span> Standard antioxidant level
                        </li>
                    </ul>
                    <button
                        onClick={() => setShowModal(true)}
                        className="w-full py-4 rounded-xl font-bold bg-zinc-800 hover:bg-zinc-700 transition-colors cursor-pointer mt-auto"
                    >
                        Select Starter
                    </button>
                </div>

                {/* Premium Tier */}
                <div className="bg-gradient-to-b from-red-950/40 to-zinc-900/50 rounded-3xl p-8 border border-red-500/30 flex flex-col transform hover:-translate-y-2 transition-transform duration-300 shadow-[0_0_40px_rgba(225,29,72,0.15)] relative">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                        Most Popular
                    </div>
                    <h3 className="text-2xl font-bold text-red-100 mb-2">Miracle Reserve</h3>
                    <p className="text-zinc-400 mb-6">Maximum potency for deep rejuvenation.</p>
                    <div className="text-5xl font-black text-white mb-8">$99<span className="text-xl text-zinc-500 font-medium">/mo</span></div>
                    <ul className="space-y-4 mb-8 flex-1">
                        <li className="flex items-center text-zinc-200">
                            <span className="text-red-500 mr-3">✦</span> 30-day premium supply
                        </li>
                        <li className="flex items-center text-zinc-200">
                            <span className="text-red-500 mr-3">✦</span> 3x Antioxidant concentration
                        </li>
                        <li className="flex items-center text-zinc-200">
                            <span className="text-red-500 mr-3">✦</span> Priority free shipping
                        </li>
                    </ul>
                    <button
                        onClick={() => setShowModal(true)}
                        className="w-full py-4 rounded-xl font-bold bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 shadow-lg text-white transition-all cursor-pointer mt-auto"
                    >
                        Experience Now
                    </button>
                </div>

                {/* Elite Tier */}
                <div className="bg-zinc-900/50 rounded-3xl p-8 border border-white/5 flex flex-col hover:border-red-500/50 transition-colors duration-300">
                    <h3 className="text-2xl font-bold text-white mb-2">Annual Heritage</h3>
                    <p className="text-zinc-500 mb-6">A year of absolute wellness.</p>
                    <div className="text-5xl font-black text-white mb-8">$899<span className="text-xl text-zinc-500 font-medium">/yr</span></div>
                    <ul className="space-y-4 mb-8 flex-1">
                        <li className="flex items-center text-zinc-300">
                            <span className="text-red-500 mr-3">✦</span> 365-day premium supply
                        </li>
                        <li className="flex items-center text-zinc-300">
                            <span className="text-red-500 mr-3">✦</span> Exclusive holistic guide
                        </li>
                        <li className="flex items-center text-zinc-300">
                            <span className="text-red-500 mr-3">✦</span> 2 months free
                        </li>
                    </ul>
                    <button
                        onClick={() => setShowModal(true)}
                        className="w-full py-4 rounded-xl font-bold bg-zinc-800 hover:bg-zinc-700 transition-colors cursor-pointer mt-auto"
                    >
                        Select Annual
                    </button>
                </div>
            </section>

            {/* Checkout Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
                    <div className="w-full max-w-md bg-zinc-900 rounded-3xl shadow-2xl border border-zinc-800 overflow-hidden relative animate-in fade-in zoom-in duration-300">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors p-2 text-xl"
                        >
                            ✕
                        </button>

                        <div className="p-8">
                            <h2 className="text-2xl font-bold mb-2">Complete Order</h2>
                            <p className="text-zinc-400 text-sm mb-6">Enter your email and payment details.</p>

                            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                                <div>
                                    <label className="block text-xs font-semibold text-zinc-400 mb-1 uppercase tracking-wider">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        placeholder="you@example.com"
                                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                                    />
                                </div>

                                <div className="bg-zinc-950 rounded-xl p-1 flex mt-6 mb-4 space-x-1 border border-zinc-800">
                                    <button
                                        type="button"
                                        onClick={() => setPaymentMethod('card')}
                                        className={`flex-1 rounded-lg py-2 text-sm font-bold transition-colors shadow-sm ${paymentMethod === 'card' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'}`}
                                    >
                                        Credit Card
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setPaymentMethod('paypal')}
                                        className={`flex-1 rounded-lg py-2 text-sm font-bold transition-colors shadow-sm ${paymentMethod === 'paypal' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'}`}
                                    >
                                        PayPal
                                    </button>
                                </div>

                                {paymentMethod === 'card' ? (
                                    <>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-xs font-semibold text-zinc-400 mb-1 uppercase tracking-wider">Card Number</label>
                                                <input
                                                    type="text"
                                                    placeholder="0000 0000 0000 0000"
                                                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors font-mono tracking-widest placeholder:tracking-normal placeholder:font-sans"
                                                />
                                            </div>
                                            <div className="flex gap-4">
                                                <div className="flex-1">
                                                    <label className="block text-xs font-semibold text-zinc-400 mb-1 uppercase tracking-wider">Expiry</label>
                                                    <input
                                                        type="text"
                                                        placeholder="MM/YY"
                                                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors font-mono"
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <label className="block text-xs font-semibold text-zinc-400 mb-1 uppercase tracking-wider">CVC</label>
                                                    <input
                                                        type="text"
                                                        placeholder="123"
                                                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors font-mono"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            className="w-full py-4 mt-8 rounded-xl font-bold text-lg bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 shadow-lg text-white transition-all outline-none"
                                        >
                                            Pay Now
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <div className="py-6 flex flex-col items-center justify-center bg-[#003087]/20 border border-[#0070ba]/30 rounded-xl mb-4 mt-4">
                                            <svg viewBox="0 0 24 24" className="h-10 w-10 text-[#0070ba] mb-3" fill="currentColor">
                                                <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.815 1.14 1.306 1.332 3.167.574 5.253-1.071 2.946-3.711 4.795-6.792 4.795h-.891c-.524 0-.972.382-1.054.9l-1.096 6.347c-.082.52-.53.901-1.054.9h-1.758ZM6.892 2.656l-2.4 14.07h2.585l.775-4.498c.082-.52.53-.901 1.054-.901h1.564c2.148 0 4.015-1.326 4.773-3.411.536-1.475.405-2.827-.393-3.742C14.28 3.518 12.871 3 10.925 3H6.891" />
                                            </svg>
                                            <p className="text-zinc-300 text-sm font-medium px-4 text-center">You will be redirected to PayPal to complete your purchase securely.</p>
                                        </div>
                                        <button
                                            type="button"
                                            className="w-full py-4 mt-8 rounded-xl font-bold text-lg bg-[#0070ba] hover:bg-[#003087] shadow-[0_0_40px_rgba(0,112,186,0.4)] text-white transition-all outline-none"
                                        >
                                            Pay with PayPal
                                        </button>
                                    </>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}

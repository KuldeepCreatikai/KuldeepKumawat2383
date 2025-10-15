"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
    FaSearch,
    FaSignInAlt,
} from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [isSticky, setIsSticky] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    const searchRef = useRef<HTMLDivElement>(null);
    const mobileSearchRef = useRef<HTMLDivElement>(null);


    // 👇 Close search input on outside click
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target;

            if (
                searchRef.current &&
                target instanceof Node &&
                !searchRef.current.contains(target)
            ) {
                setSearchOpen(false);
            }

            if (
                mobileSearchRef.current &&
                target instanceof Node &&
                !mobileSearchRef.current.contains(target)
            ) {
                setSearchOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);



    // 👇 Sticky header on scroll
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) setIsSticky(true);
            else setIsSticky(false);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);



    return (
        <>
        <header
            className={`w-full z-100 transition-all duration-300 ${isSticky
                ? "fixed top-0 bg-gray-900 shadow-lg"
                : "relative bg-gray-900 shadow-md"
                } text-white`}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between p-3">
                <Link
                    href="/"
                    className=" sm:text-2xl tracking-wide text-white"
                >
                    <img className="w-60" src="/logo.webp" alt="logo" />
                </Link>

                {/* Desktop Menu */}
                <nav className="hidden md:flex items-center gap-6">
                    <Link href="/" className="group relative w-fit cursor-pointer text-gray-300 transition-all duration-300">
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 text-[17px]">
                            Home
                        </span>
                        <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    <Link href="/about" className="group relative w-fit cursor-pointer text-gray-300 transition-all duration-300">
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 text-[17px]">
                            About
                        </span>
                        <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    <Link href="/traning" className="group relative w-fit cursor-pointer text-gray-300 transition-all duration-300">
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 text-[17px]">
                            Training
                        </span>
                        <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    <Link href="/services" className="group relative w-fit cursor-pointer text-gray-300 transition-all duration-300">
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 text-[17px]">
                        Services
                        </span>
                        <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    <Link href="/creatikai" className="group relative w-fit cursor-pointer text-gray-300 transition-all duration-300">
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 text-[17px]">
                            Creatik AI
                        </span>
                        <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    <Link href="/contact" className="group relative w-fit cursor-pointer text-gray-300 transition-all duration-300">
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 text-[17px]">
                            Contact
                        </span>
                        <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    <Link href="/career" className="group relative w-fit cursor-pointer text-gray-300 transition-all duration-300">
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 text-[17px]">
                            Career
                        </span>
                        <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                </nav>

                {/* Search + Sign In (Desktop) */}
                <div className="hidden md:flex items-center gap-3 pr-2">
                    <div className="relative" ref={searchRef}>
                        <button
                            className="text-white p-1 rounded hover:bg-white/20 transition-colors"
                            onClick={() => setSearchOpen(!searchOpen)}
                        >
                            <FaSearch size={18} />
                        </button>

                        {searchOpen && (
                            <input
                                type="search"
                                placeholder="Search..."
                                autoFocus
                                className="absolute right-0 top-0 w-40 pl-3 pr-3 py-1 rounded-lg bg-white/10 text-white placeholder-white focus:outline-none backdrop-blur-md transition-all duration-200"
                            />
                        )}
                    </div>

                    <button className="flex items-center gap-2 text-white bg-purple-600 px-3 py-1 rounded-full hover:bg-purple-700 transition">
                        <FaSignInAlt /> Sign In
                    </button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden flex items-center pr-2"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <HiX className="w-7 h-7" /> : <HiMenu className="w-7 h-7" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-gray-900 flex flex-col items-start px-6 pb-4 space-y-2">
                    {[
                        { name: "Home", href: "/" },
                        { name: "About", href: "/about" },
                        { name: "Training", href: "/traning" },
                        { name: "Services", href: "/services" },
                        { name: "CreatiKai", href: "/creatikai" },
                        { name: "Contact", href: "/contact" },
                        { name: "Career", href: "/career" },
                    ].map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="flex items-center gap-2 py-1 hover:text-gray-200"
                        >
                            {link.name}
                        </Link>
                    ))}

                    {/* Mobile Search + SignIn */}
                    <div className="mt-3 w-full" ref={mobileSearchRef}>
                        <div className="relative mb-2">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full rounded-full pl-8 pr-3 py-1 text-black focus:outline-none"
                            />
                            <FaSearch className="absolute left-2 top-2 text-gray-600" />
                        </div>
                        <button className="flex items-center gap-2 w-full justify-center bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded-full text-white transition">
                            <FaSignInAlt /> Sign In
                        </button>
                    </div>
                </div>
            )}
        </header>
        </>
    );
}


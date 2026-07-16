"use client";

import Image from "next/image";
import Link from "next/link";
import { SignedIn, SignedOut, useUser, SignOutButton } from "@clerk/nextjs";

export default function NavBar() {
    const { isLoaded, isSignedIn, user } = useUser();

    if (!isLoaded) return null;

    return (
        <nav className="fixed top-0 left-0 w-full bg-[#16213E] border-b border-dashed border-white/10 z-50">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <Image src="/meal-plan-logo.png" alt="" width={60} height={60} />
                </Link>

                <div className="flex items-center gap-6">
                    <SignedIn>
                        <Link
                            href="/mealplan"
                            className="text-sm text-white/70 hover:text-white transition-colors"
                        >
                            Meal Plan
                        </Link>

                        {user?.imageUrl ? (
                            <Link href="/profile">
                                <Image
                                    src={user.imageUrl}
                                    alt="Profile"
                                    width={36}
                                    height={36}
                                    className="rounded-full border border-white/20"
                                />
                            </Link>
                        ) : (
                            <div className="w-9 h-9 bg-white/10 rounded-full" />
                        )}

                        <SignOutButton>
                            <button className="text-sm px-4 py-2 border border-white/30 text-white rounded-full hover:bg-white/10 transition-colors">
                                Sign Out
                            </button>
                        </SignOutButton>
                    </SignedIn>

                    <SignedOut>
                        <Link
                            href="/"
                            className="text-sm text-white/70 hover:text-white transition-colors"
                        >
                            Home
                        </Link>

                        <Link
                            href={isSignedIn ? "/subscribe" : "/sign-up"}
                            className="text-sm text-white/70 hover:text-white transition-colors"
                        >
                            Subscribe
                        </Link>

                        <Link
                            href="/sign-up"
                            className="text-sm bg-white text-[#16213E] font-medium px-4 py-2 rounded-full hover:bg-[#F6F5F1] transition-colors"
                        >
                            Sign Up
                        </Link>
                    </SignedOut>
                </div>
            </div>
        </nav>
    );
}
"use client";

import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { availablePlans, Plan } from "@/lib/plans";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

type SubscribeResponse = {
    url: string;
};

type SubscribeError = {
    error: string;
};

const subscribeToPlan = async ({
    planType,
    userId,
    email,
}: {
    planType: string;
    userId: string;
    email: string;
}): Promise<SubscribeResponse> => {
    const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planType, userId, email }),
    });

    if (!res.ok) {
        const errorData: SubscribeError = await res.json();
        throw new Error(errorData.error || "Something went wrong.");
    }

    const data: SubscribeResponse = await res.json();
    return data;
};

export default function SubscribePage() {
    const { user } = useUser();
    const router = useRouter();
    const queryClient = useQueryClient();

    const userId = user?.id;
    const email = user?.emailAddresses?.[0]?.emailAddress || "";

    const mutation = useMutation<SubscribeResponse, Error, { planType: string }>({
        mutationFn: async ({ planType }) => {
            if (!userId) {
                throw new Error("User not signed in.");
            }
            return subscribeToPlan({ planType, userId, email });
        },
        onMutate: () => {
            toast.loading("Processing your subscription...", { id: "subscribe" });
        },
        onSuccess: (data) => {
            toast.success("Redirecting to checkout!", { id: "subscribe" });
            window.location.href = data.url;
        },
        onError: (error) => {
            toast.error(error.message || "Something went wrong.", { id: "subscribe" });
        },
    });

    const handleSubscribe = (planType: string) => {
        if (!userId) {
            router.push("/sign-up");
            return;
        }
        mutation.mutate({ planType });
    };

    return (
        <div className="bg-[#F6F5F1] min-h-screen px-4 py-16 sm:py-24">
            <Toaster
                position="top-right"
                toastOptions={{
                    style: {
                        background: "#16213E",
                        color: "#fff",
                        fontSize: "14px",
                    },
                }}
            />

            {/* Header */}
            <div className="text-center mb-16">
                <p className="font-mono text-xs tracking-[0.25em] text-[#5B6785] uppercase mb-3">
                    Pricing
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl text-[#16213E] mb-4">
                    Choose your plan
                </h2>
                <p className="max-w-xl mx-auto text-[#5B6785]">
                    Start on the weekly plan, or upgrade to monthly or yearly whenever
                    you&apos;re ready.
                </p>
            </div>

            {/* Cards */}
            <div className="max-w-6xl mx-auto grid gap-8 lg:grid-cols-3">
                {availablePlans.map((plan, key) => (
                    <div
                        key={key}
                        className={`relative p-8 rounded-2xl flex flex-col bg-white transition-all duration-200 ease-out motion-safe:hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10 ${plan.isPopular
                                ? "ring-2 ring-[#16213E] shadow-lg"
                                : "border border-[#16213E]/10 shadow-sm"
                            }`}
                    >
                        <div className="flex-1">
                            {plan.isPopular && (
                                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#16213E] text-white text-[10px] font-mono uppercase tracking-[0.2em] px-3 py-1.5 rounded-full">
                                    Most popular
                                </span>
                            )}

                            <h3 className="text-xl font-semibold text-[#16213E]">
                                {plan.name}
                            </h3>

                            <p className="mt-4 flex items-baseline gap-1">
                                <span className="font-mono text-5xl font-semibold tracking-tight text-[#16213E]">
                                    ${plan.amount}
                                </span>
                                <span className="text-sm text-[#5B6785]">/{plan.interval}</span>
                            </p>

                            <p className="mt-6 text-[#5B6785] text-sm leading-relaxed">
                                {plan.description}
                            </p>

                            <ul
                                role="list"
                                className="mt-6 space-y-3 border-t border-dashed border-[#16213E]/15 pt-6"
                            >
                                {plan.features.map((feature, index) => (
                                    <li key={index} className="flex text-sm text-[#16213E]">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            className="flex-shrink-0 w-5 h-5 text-[#16213E]"
                                        >
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                        <span className="ml-3">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <button
                            className={`${plan.interval === "month"
                                    ? "bg-[#16213E] text-white hover:bg-[#0B1226]"
                                    : "bg-[#16213E]/5 text-[#16213E] hover:bg-[#16213E]/10"
                                } mt-8 w-full py-3 px-6 rounded-full text-center font-medium text-sm transition-all motion-safe:hover:-translate-y-0.5 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed disabled:hover:translate-y-0`}
                            onClick={() => handleSubscribe(plan.interval)}
                            disabled={mutation.isPending}
                        >
                            {mutation.isPending ? "Please wait..." : `Subscribe ${plan.name}`}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
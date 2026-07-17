"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { availablePlans } from "@/lib/plans";
import Image from "next/image";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/spinner";

export default function ProfilePage() {
    const { isLoaded, isSignedIn, user } = useUser();
    const queryClient = useQueryClient();
    const router = useRouter();

    const [selectedPlan, setSelectedPlan] = useState<string>("");

    const {
        data: subscription,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ["subscription"],
        queryFn: async () => {
            const res = await fetch("/api/profile/subscription-status");
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || "Failed to fetch subscription.");
            }
            return res.json();
        },
        enabled: isLoaded && isSignedIn,
        staleTime: 5 * 60 * 1000,
    });

    const currentPlan = availablePlans.find(
        (plan) => plan.interval === subscription?.subscription?.subscriptionTier
    );

    const changePlanMutation = useMutation<any, Error, string>({
        mutationFn: async (newPlan: string) => {
            const res = await fetch("/api/profile/change-plan", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ newPlan }),
            });
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(
                    errorData.error || "Failed to change subscription plan."
                );
            }
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["subscription"] });
            toast.success("Subscription plan updated successfully.");
        },
        onError: (error) => {
            toast.error(error.message);
        },
    });

    const unsubscribeMutation = useMutation<any, Error, void>({
        mutationFn: async () => {
            const res = await fetch("/api/profile/unsubscribe", {
                method: "POST",
            });
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || "Failed to unsubscribe.");
            }
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["subscription"] });
            router.push("/subscribe");
        },
        onError: (error) => {
            toast.error(error.message);
        },
    });

    const handleConfirmChangePlan = () => {
        if (selectedPlan) {
            changePlanMutation.mutate(selectedPlan);
            setSelectedPlan("");
        }
    };

    const handleChangePlan = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newSelectedPlan = e.target.value;
        if (newSelectedPlan) {
            setSelectedPlan(newSelectedPlan);
        }
    };

    const handleUnsubscribe = () => {
        if (
            confirm(
                "Are you sure you want to unsubscribe? You will lose access to premium features."
            )
        ) {
            unsubscribeMutation.mutate();
        }
    };

    if (!isLoaded) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-[#F6F5F1]">
                <Spinner />
                <span className="ml-2 text-[#16213E]">Loading...</span>
            </div>
        );
    }

    if (!isSignedIn) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-[#F6F5F1]">
                <p className="text-[#16213E]">Please sign in to view your profile.</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#F6F5F1] p-4 sm:p-8">
            <Toaster
                position="top-center"
                toastOptions={{
                    style: { background: "#16213E", color: "#fff", fontSize: "14px" },
                }}
            />
            <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl overflow-hidden">
                <div className="flex flex-col md:flex-row">
                    {/* Left Panel: Profile Info */}
                    <div className="w-full md:w-1/3 p-8 bg-[#16213E] text-white flex flex-col items-center text-center">
                        <Image
                            src={user.imageUrl || "/default-avatar.png"}
                            alt="User Avatar"
                            width={88}
                            height={88}
                            className="rounded-full mb-5 border border-white/20"
                        />
                        <h1 className="font-serif text-xl text-white mb-1">
                            {user.firstName} {user.lastName}
                        </h1>
                        <p className="text-sm text-white/60">
                            {user.primaryEmailAddress?.emailAddress}
                        </p>
                    </div>

                    {/* Right Panel: Subscription Details */}
                    <div className="w-full md:w-2/3 p-8 bg-[#F6F5F1]">
                        <p className="font-mono text-xs tracking-[0.25em] text-[#5B6785] uppercase mb-2">
                            Account
                        </p>
                        <h2 className="font-serif text-2xl text-[#16213E] mb-6">
                            Subscription details
                        </h2>

                        {isLoading ? (
                            <div className="flex items-center">
                                <Spinner />
                                <span className="ml-2 text-[#5B6785]">
                                    Loading subscription details...
                                </span>
                            </div>
                        ) : isError ? (
                            <p className="text-red-600 text-sm">{error?.message}</p>
                        ) : subscription ? (
                            <div className="space-y-4">
                                {/* Current Plan */}
                                <div className="bg-white rounded-xl shadow-sm border border-[#16213E]/8 overflow-hidden">
                                    <div className="px-5 py-3 bg-[#16213E]/[0.03] border-b border-dashed border-[#16213E]/15">
                                        <h3 className="font-serif text-lg text-[#16213E]">
                                            Current plan
                                        </h3>
                                    </div>
                                    {currentPlan ? (
                                        <div className="px-5 py-4 space-y-2 text-sm">
                                            <p className="flex justify-between">
                                                <span className="text-[#5B6785]">Plan</span>
                                                <span className="text-[#16213E] font-medium">
                                                    {currentPlan.name}
                                                </span>
                                            </p>
                                            <p className="flex justify-between">
                                                <span className="text-[#5B6785]">Amount</span>
                                                <span className="font-mono text-[#16213E]">
                                                    ${currentPlan.amount} {currentPlan.currency}
                                                </span>
                                            </p>
                                            <p className="flex justify-between items-center">
                                                <span className="text-[#5B6785]">Status</span>
                                                <span
                                                    className={`font-mono text-[11px] uppercase tracking-wide px-2 py-1 rounded-full ${subscription.subscription.subscriptionActive
                                                            ? "bg-[#16213E]/8 text-[#16213E]"
                                                            : "bg-red-50 text-red-600"
                                                        }`}
                                                >
                                                    {subscription.subscription.subscriptionActive
                                                        ? "Active"
                                                        : "Inactive"}
                                                </span>
                                            </p>
                                        </div>
                                    ) : (
                                        <p className="px-5 py-4 text-red-600 text-sm">
                                            Current plan not found.
                                        </p>
                                    )}
                                </div>

                                {/* Change Plan */}
                                <div className="bg-white rounded-xl shadow-sm border border-[#16213E]/8 overflow-hidden">
                                    <div className="px-5 py-3 bg-[#16213E]/[0.03] border-b border-dashed border-[#16213E]/15">
                                        <h3 className="font-serif text-lg text-[#16213E]">
                                            Change plan
                                        </h3>
                                    </div>
                                    <div className="px-5 py-4">
                                        <select
                                            onChange={handleChangePlan}
                                            defaultValue={currentPlan?.interval}
                                            className="w-full bg-transparent border-b border-[#16213E]/20 pb-2 text-sm text-[#16213E] focus:outline-none focus:border-[#16213E] transition-colors"
                                            disabled={changePlanMutation.isPending}
                                        >
                                            <option value="" disabled>
                                                Select a new plan
                                            </option>
                                            {availablePlans.map((plan, key) => (
                                                <option key={key} value={plan.interval}>
                                                    {plan.name} - ${plan.amount} / {plan.interval}
                                                </option>
                                            ))}
                                        </select>
                                        <button
                                            onClick={handleConfirmChangePlan}
                                            className="mt-4 w-full sm:w-auto px-5 py-2.5 bg-[#16213E] text-white text-sm rounded-full hover:bg-[#0B1226] transition-colors"
                                        >
                                            Save change
                                        </button>
                                        {changePlanMutation.isPending && (
                                            <div className="flex items-center mt-3">
                                                <Spinner />
                                                <span className="ml-2 text-sm text-[#5B6785]">
                                                    Updating plan...
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Unsubscribe */}
                                <div className="bg-white rounded-xl shadow-sm border border-red-100 overflow-hidden">
                                    <div className="px-5 py-3 bg-red-50/50 border-b border-dashed border-red-200">
                                        <h3 className="font-serif text-lg text-red-700">
                                            Unsubscribe
                                        </h3>
                                    </div>
                                    <div className="px-5 py-4">
                                        <button
                                            onClick={handleUnsubscribe}
                                            disabled={unsubscribeMutation.isPending}
                                            className={`w-full py-2.5 px-4 rounded-full text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors ${unsubscribeMutation.isPending
                                                    ? "opacity-50 cursor-not-allowed"
                                                    : ""
                                                }`}
                                        >
                                            {unsubscribeMutation.isPending
                                                ? "Unsubscribing..."
                                                : "Unsubscribe"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <p className="text-[#5B6785] text-sm">
                                You are not subscribed to any plan.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Spinner } from "@/components/spinner";

interface DailyMealPlan {
    Breakfast?: string;
    Lunch?: string;
    Dinner?: string;
    Snacks?: string;
}

interface WeeklyMealPlan {
    [day: string]: DailyMealPlan;
}

interface MealPlanResponse {
    mealPlan?: WeeklyMealPlan;
    error?: string;
}

interface MealPlanInput {
    dietType: string;
    calories: number;
    allergies: string;
    cuisine: string;
    snacks: boolean;
    days?: number;
}

export default function MealPlanDashboard() {
    const [dietType, setDietType] = useState("");
    const [calories, setCalories] = useState<number>(2000);
    const [allergies, setAllergies] = useState("");
    const [cuisine, setCuisine] = useState("");
    const [snacks, setSnacks] = useState(false);

    const mutation = useMutation<MealPlanResponse, Error, MealPlanInput>({
        mutationFn: async (payload: MealPlanInput) => {
            const response = await fetch("/api/generate-mealplan", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                const errorData: MealPlanResponse = await response.json();
                throw new Error(errorData.error || "Failed to generate meal plan.");
            }

            return response.json();
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const payload: MealPlanInput = {
            dietType,
            calories,
            allergies,
            cuisine,
            snacks,
            days: 7,
        };

        mutation.mutate(payload);
    };

    const daysOfWeek = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
    ];

    const getMealPlanForDay = (day: string): DailyMealPlan | undefined => {
        if (!mutation.data?.mealPlan) return undefined;
        return mutation.data.mealPlan[day];
    };

    return (
        <div className="min-h-screen bg-[#F6F5F1] flex items-center justify-center p-4 sm:p-8">
            <div className="w-full max-w-6xl flex flex-col md:flex-row bg-white shadow-2xl rounded-2xl overflow-hidden">
                {/* Left Panel: Form */}
                <div className="w-full md:w-1/3 lg:w-2/5 bg-[#16213E] text-white p-8">
                    <p className="font-mono text-[11px] tracking-[0.25em] text-white/50 uppercase mb-2">
                        Build your week
                    </p>
                    <h1 className="font-serif text-2xl text-white mb-8">
                        Meal Plan Generator
                    </h1>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label
                                htmlFor="dietType"
                                className="block font-mono text-[11px] uppercase tracking-[0.2em] text-white/50 mb-2"
                            >
                                Diet Type
                            </label>
                            <input
                                type="text"
                                id="dietType"
                                value={dietType}
                                onChange={(e) => setDietType(e.target.value)}
                                required
                                className="w-full bg-transparent border-b border-white/20 pb-2 text-white placeholder-white/30 focus:outline-none focus:border-white transition-colors"
                                placeholder="Vegetarian, Keto, Mediterranean"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="calories"
                                className="block font-mono text-[11px] uppercase tracking-[0.2em] text-white/50 mb-2"
                            >
                                Daily Calorie Goal
                            </label>
                            <input
                                type="number"
                                id="calories"
                                value={calories}
                                onChange={(e) => setCalories(Number(e.target.value))}
                                required
                                min={500}
                                max={5000}
                                className="w-full bg-transparent border-b border-white/20 pb-2 text-white placeholder-white/30 focus:outline-none focus:border-white transition-colors"
                                placeholder="2000"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="allergies"
                                className="block font-mono text-[11px] uppercase tracking-[0.2em] text-white/50 mb-2"
                            >
                                Allergies or Restrictions
                            </label>
                            <input
                                type="text"
                                id="allergies"
                                value={allergies}
                                onChange={(e) => setAllergies(e.target.value)}
                                className="w-full bg-transparent border-b border-white/20 pb-2 text-white placeholder-white/30 focus:outline-none focus:border-white transition-colors"
                                placeholder="Nuts, dairy, none"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="cuisine"
                                className="block font-mono text-[11px] uppercase tracking-[0.2em] text-white/50 mb-2"
                            >
                                Preferred Cuisine
                            </label>
                            <input
                                type="text"
                                id="cuisine"
                                value={cuisine}
                                onChange={(e) => setCuisine(e.target.value)}
                                className="w-full bg-transparent border-b border-white/20 pb-2 text-white placeholder-white/30 focus:outline-none focus:border-white transition-colors"
                                placeholder="Italian, Chinese, no preference"
                            />
                        </div>

                        <label className="flex items-center gap-3 pt-1 cursor-pointer">
                            <input
                                type="checkbox"
                                id="snacks"
                                checked={snacks}
                                onChange={(e) => setSnacks(e.target.checked)}
                                className="h-4 w-4 rounded border-white/30 bg-transparent accent-[#F6F5F1]"
                            />
                            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
                                Include snacks
                            </span>
                        </label>

                        <button
                            type="submit"
                            disabled={mutation.isPending}
                            className="w-full bg-white text-[#16213E] font-medium py-3 rounded-full transition-all motion-safe:hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                        >
                            {mutation.isPending ? "Generating…" : "Generate Meal Plan"}
                        </button>
                    </form>

                    {mutation.isError && (
                        <div className="mt-4 px-4 py-3 border border-dashed border-red-300/40 bg-red-500/10 text-red-200 rounded-lg text-sm">
                            {mutation.error?.message || "An unexpected error occurred."}
                        </div>
                    )}
                </div>

                {/* Right Panel: Weekly Meal Plan Display */}
                <div className="w-full md:w-2/3 lg:w-3/5 p-8 bg-[#F6F5F1]">
                    <p className="font-mono text-xs tracking-[0.25em] text-[#5B6785] uppercase mb-2">
                        Weekly Meal Plan
                    </p>
                    <h2 className="font-serif text-3xl text-[#16213E] mb-6">
                        Your week, planned
                    </h2>

                    {mutation.isSuccess && mutation.data.mealPlan ? (
                        <div className="h-[600px] overflow-y-auto pr-1 space-y-4">
                            {daysOfWeek.map((day) => {
                                const mealPlan = getMealPlanForDay(day);
                                return (
                                    <div
                                        key={day}
                                        className="bg-white rounded-xl shadow-sm border border-[#16213E]/8 overflow-hidden"
                                    >
                                        <div className="px-5 py-3 bg-[#16213E]/[0.03] border-b border-dashed border-[#16213E]/15">
                                            <h3 className="font-serif text-lg text-[#16213E]">{day}</h3>
                                        </div>

                                        {mealPlan ? (
                                            <div className="px-5 py-4 divide-y divide-dashed divide-[#16213E]/10">
                                                <div className="pb-3">
                                                    <p className="text-[11px] font-mono uppercase tracking-wide text-[#5B6785] mb-1">
                                                        Breakfast
                                                    </p>
                                                    <p className="text-sm text-[#16213E] leading-relaxed">
                                                        {mealPlan.Breakfast}
                                                    </p>
                                                </div>
                                                <div className="py-3">
                                                    <p className="text-[11px] font-mono uppercase tracking-wide text-[#5B6785] mb-1">
                                                        Lunch
                                                    </p>
                                                    <p className="text-sm text-[#16213E] leading-relaxed">
                                                        {mealPlan.Lunch}
                                                    </p>
                                                </div>
                                                <div className="py-3">
                                                    <p className="text-[11px] font-mono uppercase tracking-wide text-[#5B6785] mb-1">
                                                        Dinner
                                                    </p>
                                                    <p className="text-sm text-[#16213E] leading-relaxed">
                                                        {mealPlan.Dinner}
                                                    </p>
                                                </div>
                                                {mealPlan.Snacks && (
                                                    <div className="pt-3">
                                                        <p className="text-[11px] font-mono uppercase tracking-wide text-[#5B6785] mb-1">
                                                            Snacks
                                                        </p>
                                                        <p className="text-sm text-[#16213E] leading-relaxed">
                                                            {mealPlan.Snacks}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            <p className="px-5 py-4 text-sm text-[#5B6785]">
                                                No meal plan available.
                                            </p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    ) : mutation.isPending ? (
                        <div className="h-[500px] flex flex-col items-center justify-center gap-4">
                            <Spinner />
                            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#5B6785]">
                                Building your week…
                            </p>
                        </div>
                    ) : (
                        <div className="h-[500px] flex flex-col items-center justify-center text-center border-2 border-dashed border-[#16213E]/15 rounded-xl p-12">
                            <p className="font-serif text-xl text-[#16213E] mb-2">
                                Your week is empty
                            </p>
                            <p className="text-sm text-[#5B6785] max-w-xs">
                                Fill in your preferences and we&apos;ll put together seven days
                                of meals.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
"use client"

import { useUser } from "@clerk/nextjs";
import { useMutation } from "@tanstack/react-query";
import { useEffect } from "react";
import {useRouter} from "next/navigation";

type ApiResponse = {
    message: string;
    error?: string;
};

async function CreateProfileRequest() {
    const response = await fetch('/api/create-profile', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        }
    })

    const  data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || "Failed to create profile.");
    }
    return data as ApiResponse
}

export default function CreateProfilePage() {
    const {isLoaded, isSignedIn} = useUser();
    const router = useRouter()
    const {mutate, isPending} = useMutation<ApiResponse, Error>({
        mutationFn: CreateProfileRequest,
        onSuccess: (data) => {
            console.log(data)
            router.push("/subscribe")
        },
        onError: (error) => {
            console.log(error)
        },
    });

    useEffect(() => {
        if (isLoaded && isSignedIn && !isPending) {
            mutate();
        }

    }, [isLoaded, isSignedIn]);
    return <div> Processing sign in...</div>;
}
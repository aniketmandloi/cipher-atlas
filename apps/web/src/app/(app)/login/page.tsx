"use client";

import { useState } from "react";

import { ScrollReveal } from "@cipher-atlas/ui/components/motion";

import SignInForm from "@/components/sign-in-form";
import SignUpForm from "@/components/sign-up-form";

export default function LoginPage() {
  const [showSignIn, setShowSignIn] = useState(false);

  return (
    <div className="grid min-h-[calc(100svh-3.5rem)] place-items-center bg-background px-4 py-10 sm:px-6 sm:py-16">
      <ScrollReveal
        y={12}
        className="w-full max-w-md rounded-xl border border-border bg-card p-6 text-card-foreground sm:p-8"
      >
        {showSignIn ? (
          <SignInForm onSwitchToSignUp={() => setShowSignIn(false)} />
        ) : (
          <SignUpForm onSwitchToSignIn={() => setShowSignIn(true)} />
        )}
      </ScrollReveal>
    </div>
  );
}

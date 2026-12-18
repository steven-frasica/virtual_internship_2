"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaUserAlt } from "react-icons/fa";
import { closeAuthModal } from "./store/authModalSlice";
import { useAppDispatch, useAppSelector } from "./store/hooks";

// Tracks the two modal views: the reference has separate login and sign-up layouts.
type AuthMode = "login" | "register";

export default function AuthModal() {
  // Read the global modal visibility from Redux instead of maintaining local layout state.
  const isOpen = useAppSelector((state) => state.authModal.isOpen);
  const dispatch = useAppDispatch();

  // This state changes only the current modal view, not the global open/closed state.
  const [mode, setMode] = useState<AuthMode>("login");

  useEffect(() => {
    // There is no browser code to run while the modal is closed.
    if (!isOpen) return;

    // Save the previous overflow value so this effect can restore the page correctly.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Listen for Escape so keyboard users can close the dialog.
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        dispatch(closeAuthModal());
      }
    }

    window.addEventListener("keydown", handleEscape);

    // This cleanup runs when the modal closes or the component unmounts.
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, dispatch]);

  // Returning null removes the dialog from the rendered DOM until Redux opens it.
  if (!isOpen) return null;

  // Derive a boolean once to keep conditional rendering easy to read.
  const isLogin = mode === "login";

  return (
    // The outer backdrop fills the viewport and is used to close on outside clicks.
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        // event.target is where the click began; event.currentTarget is the backdrop.
        if (event.target === event.currentTarget) {
          dispatch(closeAuthModal());
        }
      }}
    >
      {/* The section is the actual dialog panel; its fixed width follows the reference. */}
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        className="relative w-full max-w-100 rounded-lg bg-white p-8 shadow-xl"
      >
        {/* Dispatching closeAuthModal updates global Redux state and removes this panel. */}
        <button
          type="button"
          aria-label="Close login dialog"
          onClick={() => dispatch(closeAuthModal())}
          className="absolute right-4 top-4 cursor-pointer text-2xl text-gray-500 hover:text-gray-800"
        >
          &times;
        </button>

        {/* The ternary changes the heading according to the selected auth mode. */}
        <h2
          id="auth-modal-title"
          className="text-center text-2xl font-semibold text-[#032b41]"
        >
          {isLogin ? "Log in to Summarist" : "Sign up to Summarist"}
        </h2>

        <div className="mt-6 space-y-4">
          {/* Guest login is shown only on the login view, matching the reference. */}
          {isLogin && (
            <>
              <button
                type="button"
                className="relative flex h-10 w-full cursor-pointer items-center justify-center rounded bg-[#3a579d] font-medium text-white transition-colors hover:bg-[#25396b]"
              >
                <FaUserAlt
                  aria-hidden="true"
                  className="absolute left-2 h-4 w-4"
                />
                Login as a Guest
              </button>

              {/* The horizontal spans create the centered “or” separator. */}
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <span className="h-px flex-1 bg-gray-200" />
                <span>or</span>
                <span className="h-px flex-1 bg-gray-200" />
              </div>
            </>
          )}

          {/* One Google button displays different text and remains styled identically. */}
          <button
            type="button"
            className="relative flex h-10 w-full cursor-pointer items-center justify-center rounded bg-[#4285f4] font-medium text-white transition-colors hover:bg-[#3367d6]"
          >
            <span className="absolute left-0.5 top-0.5 flex h-9 w-9 items-center justify-center rounded bg-white">
              <Image
                src="/summarist/google.png"
                alt=""
                width={24}
                height={24}
                className="h-6 w-6 object-contain"
              />
            </span>
            {isLogin ? "Login with Google" : "Sign up with Google"}
          </button>

          <div className="flex items-center gap-3 text-sm text-gray-500">
            <span className="h-px flex-1 bg-gray-200" />
            <span>or</span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          {/* preventDefault keeps the browser from refreshing the page for now. */}
          <form
            onSubmit={(event) => event.preventDefault()}
            className="space-y-4"
          >
            <label className="block text-sm text-[#394547]">
              Email Address
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Email Address"
                className="mt-1 w-full rounded border border-gray-300 px-3 py-3 outline-none focus:border-[#2bd97c]"
              />
            </label>

            <label className="block text-sm text-[#394547]">
              Password
              <input
                type="password"
                name="password"
                // Login uses existing credentials; registration suggests a new password.
                autoComplete={isLogin ? "current-password" : "new-password"}
                placeholder="Password"
                className="mt-1 w-full rounded border border-gray-300 px-3 py-3 outline-none focus:border-[#2bd97c]"
              />
            </label>

            <button
              type="submit"
              className="h-10 w-full cursor-pointer rounded bg-[#2bd97c] font-medium text-[#032b41] transition-colors hover:bg-[#20ba68]"
            >
              {isLogin ? "Login" : "Sign up"}
            </button>
          </form>

          {/* Forgot-password is only part of the login layout in the reference. */}
          {isLogin && (
            <button
              type="button"
              className="w-full cursor-pointer text-center text-sm text-[#0365f2] hover:underline"
            >
              Forgot your password?
            </button>
          )}

          {/* This button toggles only the modal mode and not Redux modal visibility. */}
          <button
            type="button"
            onClick={() => setMode(isLogin ? "register" : "login")}
            className="-mx-8 -mb-8 flex h-10 w-[calc(100%+4rem)] cursor-pointer items-center justify-center rounded-b bg-[#e1e9e8] text-sm text-[#116be9]"
          >
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}
          </button>
        </div>
      </section>
    </div>
  );
}
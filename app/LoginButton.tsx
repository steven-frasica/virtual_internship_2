"use client";

import { useAppDispatch } from "./store/hooks";
import { openAuthModal } from "./store/authModalSlice";

export default function LoginButton({ className }: { className? : string }) {
  const dispatch = useAppDispatch();

  return <button type="button" className={className} onClick={() => dispatch(openAuthModal())}>Login</button>
}


// React Redux uses context, so this provider must be a Client Component.
"use client";

import { useRef, ReactNode } from "react";
import { Provider } from "react-redux";
import makeStore, { AppStore } from "./store";

export default function StoreProvider( { children }: { children: ReactNode }) {
  // Keep the same store instance across this provider's re-renders.
  const storeRef = useRef<AppStore | null>(null);
  // Create the store only when the ref has not been initialized yet.
  if (storeRef.current === null) {
    storeRef.current = makeStore();
  }

  // Make the store available to all components rendered inside the provider.
  return <Provider store={storeRef.current}>{children}</Provider>
}
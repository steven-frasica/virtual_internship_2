import { configureStore } from "@reduxjs/toolkit";
import authModalReducer from "./authModalSlice";

// Create a store for each app instance instead of sharing one global instance.
export default function makeStore() {
  return configureStore({reducer: {
    // This reducer manages the state at state.authModal (including isOpen).
    authModal: authModalReducer
  }})
}

// Infer the store type from the value returned by makeStore.
export type AppStore = ReturnType<typeof makeStore>;
// Infer the shape of the complete Redux state for typed selectors.
export type RootState = ReturnType<AppStore["getState"]>;
// Infer the dispatch type so components can dispatch typed actions.
export type AppDispatch = AppStore["dispatch"];
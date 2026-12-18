"use client";

import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";

// Use this hook to dispatch actions with the store's types.
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

// Use this hook to select values from the typed Redux state.
export const useAppSelector = useSelector.withTypes<RootState>();
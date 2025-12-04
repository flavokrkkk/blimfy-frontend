import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { loadSidebarState } from "../helpers/loadSidebar";
import { UiSlice } from "../types/types";

const initialState: UiSlice = {
  isSidebarHidden: loadSidebarState(),
};

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  selectors: {
    isSidebarHidden: (state) => state.isSidebarHidden,
  },
  reducers: {
    toggleSidebar: (state) => {
      state.isSidebarHidden = !state.isSidebarHidden;
      if (typeof window !== "undefined") {
        localStorage.setItem("sidebarHidden", String(state.isSidebarHidden));
      }
    },
    setSidebarState: (state, action: PayloadAction<boolean>) => {
      state.isSidebarHidden = action.payload;
      if (typeof window !== "undefined") {
        localStorage.setItem("sidebarHidden", String(state.isSidebarHidden));
      }
    },
  },
});

export const uiActions = uiSlice.actions;
export const uiSelectors = uiSlice.selectors;

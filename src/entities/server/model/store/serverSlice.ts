import { createSlice } from "@reduxjs/toolkit";
import { IServerSlice } from "../types/types";

const initialState: IServerSlice = {};

export const serverSlice = createSlice({
  name: "server-slice",
  initialState,
  selectors: {},
  reducers: () => ({}),
});

export const serverActions = serverSlice.actions;
export const serverSelectors = serverSlice.selectors;

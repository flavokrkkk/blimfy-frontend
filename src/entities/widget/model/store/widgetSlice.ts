import { EWidgetVariables } from "@/shared/libs/utils/widgetVariables";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IWidgetSlice, WidgetData } from "../types/types";

interface WidgetPayload {
  type: EWidgetVariables;
  isOpen: boolean;
  data?: WidgetData;
}

const initialState: IWidgetSlice = {
  selectType: null,
  isOpen: false,
  data: null,
};

export const widgetSlice = createSlice({
  name: "widget-slice",
  initialState,
  selectors: {
    selectType: (state) => state.selectType,
    isOpen: (state) => state.isOpen,
    data: (state) => state.data,
  },
  reducers: (create) => ({
    setOpenWidget: create.reducer(
      (state, { payload }: PayloadAction<WidgetPayload>) => {
        state.isOpen = payload.isOpen;
        state.selectType = payload.type;
        state.data = payload.data;
      }
    ),
    toggleWidget: create.reducer(
      (state, { payload }: PayloadAction<boolean>) => {
        state.isOpen = payload;
        state.selectType = null;
      }
    ),
    setUpdateDataWidget: create.reducer(
      (
        state,
        {
          payload,
        }: PayloadAction<
          Partial<WidgetPayload> & {
            type: EWidgetVariables;
            data: WidgetPayload["data"];
          }
        >
      ) => {
        if (state.selectType === payload.type) {
          state.data = {
            ...(state.data as object),
            ...(payload.data as object),
          };
        }
      }
    ),
  }),
});

export const widgetActions = widgetSlice.actions;
export const widgetSelectors = widgetSlice.selectors;

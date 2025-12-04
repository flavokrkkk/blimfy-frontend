import { mediaRoomSlice } from "@/entities/mediaRoom/models/store/mediaRoomSlice";
import { mediaRoomToolSlice } from "@/entities/mediaRoom/models/store/mediaRoomToolSlice";
import { modalSlice } from "@/entities/modal/model/store/modalSlice";
import { socketSlice } from "@/entities/socket/model/store/socketSlice";
import { uiSlice } from "@/entities/ui/model/store/uiSlice";
import { widgetSlice } from "@/entities/widget/model/store/widgetSlice";
import {
  combineSlices,
  configureStore,
  ThunkAction,
  UnknownAction,
} from "@reduxjs/toolkit";

export const rootReducer = combineSlices(
  mediaRoomToolSlice,
  mediaRoomSlice,
  modalSlice,
  widgetSlice,
  socketSlice,
  uiSlice
);

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

export type AppThunk<R = void> = ThunkAction<
  R,
  RootState,
  unknown,
  UnknownAction
>;

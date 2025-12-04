import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IMediaRoomSlice } from "../types/types";
import { IChannel } from "@/entities/channel/types/types";
import { ICurrentUser } from "@/entities/user/types";

const initialState: IMediaRoomSlice = {
  selectRoom: null,
  currentRoom: "",
  selectRoomType: "",
  currentUser: null,
  memberInCurrentRoom: [],
};

export const mediaRoomSlice = createSlice({
  name: "media-room-slice",
  initialState,
  selectors: {
    selectRoom: (state) => state.selectRoom,
    currentRoom: (state) => state.currentRoom,
    memberInCurrentRoom: (state) => state.memberInCurrentRoom,
    currentUser: (state) => state.currentUser,
    selectRoomType: (state) => state.selectRoomType,
  },
  reducers: (create) => ({
    setSelectRoom: create.reducer(
      (state, { payload }: PayloadAction<IChannel>) => {
        state.selectRoom = payload;
      }
    ),
    setCurrentRoom: create.reducer(
      (state, { payload }: PayloadAction<string>) => {
        state.currentRoom = payload;
      }
    ),
    setMemberInCurrentRoom: create.reducer(
      (
        state,
        {
          payload,
        }: PayloadAction<{
          name: string;
          image: string;
          dominantImageColor: string;
        }>
      ) => {
        if (
          state.memberInCurrentRoom.findIndex(
            (member) => member.name === payload.name
          ) === -1
        ) {
          state.memberInCurrentRoom.push(payload);
        }
      }
    ),

    resetMemberInRoom: create.reducer((state) => {
      state.memberInCurrentRoom = state.memberInCurrentRoom.filter(
        (member) => member.name !== state.currentUser?.username
      );
    }),

    setCurrentUser: create.reducer(
      (state, { payload }: PayloadAction<ICurrentUser>) => {
        state.currentUser = payload;
      }
    ),
  }),
});

export const mediaRoomActions = mediaRoomSlice.actions;
export const mediaRoomSelectors = mediaRoomSlice.selectors;

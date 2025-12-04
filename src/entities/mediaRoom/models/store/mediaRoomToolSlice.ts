import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MediaRoomState } from "../types/types";
import { IChannel } from "@/entities/channel/types/types";

const initialState: MediaRoomState = {
  roomToken: "",
  audioMuted: false,
  isConnected: false,
  audioEnabled: false,
  videoEnabled: false,
  currentChatId: "",
  participantVolumes: {},
  lastRoomContext: null,
  error: null,
  audioVolume: 50,
  micVolume: 50,
};

export const mediaRoomToolSlice = createSlice({
  name: "media-room-tool",
  initialState,
  selectors: {
    roomToken: (state) => state.roomToken,
    isConnected: (state) => state.isConnected,
    audioEnabled: (state) => state.audioEnabled,
    videoEnabled: (state) => state.videoEnabled,
    currentChatId: (state) => state.currentChatId,
    micVolume: (state) => state.micVolume,
    audioVolume: (state) => state.audioVolume,
    audioMuted: (state) => state.audioMuted,
    participantVolume: (state) => state.participantVolumes,
  },
  reducers: (create) => ({
    disconnectFromRoom: create.reducer((state) => {
      state.roomToken = "";
      state.isConnected = false;
      state.audioEnabled = false;
      state.videoEnabled = false;
      state.currentChatId = "";
    }),

    connectToRoom: create.reducer(
      (
        state,
        {
          payload: { token, audio, video, chatId, type, channel },
        }: PayloadAction<{
          token: string;
          audio: boolean;
          video: boolean;
          chatId: string;
          type: "channel" | "conversation";
          channel: IChannel;
        }>
      ) => {
        if (state.roomToken !== token && !state.isConnected) {
          state.roomToken = token;
          state.audioEnabled = audio;
          state.videoEnabled = video;
          state.currentChatId = chatId;
          state.isConnected = true;
          state.error = null;
          state.lastRoomContext = { chatId, type, channel };
        }
      }
    ),
    clearLastRoomContext: create.reducer((state) => {
      state.lastRoomContext = null;
    }),

    setMicVolume: create.reducer(
      (state, { payload }: PayloadAction<number>) => {
        state.micVolume = payload;
      }
    ),

    setAudioVolume: create.reducer(
      (state, { payload }: PayloadAction<number>) => {
        state.audioVolume = payload;
      }
    ),
    setAudioMuted(state, action: PayloadAction<boolean>) {
      state.audioMuted = action.payload;
    },
    setParticipantVolume(
      state,
      action: PayloadAction<{ trackId: string; volume: number }>
    ) {
      state.participantVolumes[action.payload.trackId] = action.payload.volume;
    },
  }),
});

export const mediaRoomToolSliceActions = mediaRoomToolSlice.actions;
export const mediaRoomToolSliceSelectors = mediaRoomToolSlice.selectors;

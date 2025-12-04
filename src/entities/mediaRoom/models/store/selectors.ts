import { RootState } from "@/shared/store";
import { createSelector } from "@reduxjs/toolkit";

const selectMediaRoomState = (state: RootState) => state["media-room-tool"];

export const mediaRoomToolSliceSelectorsCache = {
  roomToken: createSelector(
    [selectMediaRoomState],
    (mediaRoom) => mediaRoom.roomToken
  ),

  isConnected: createSelector(
    [selectMediaRoomState],
    (mediaRoom) => mediaRoom.isConnected
  ),

  audioEnabled: createSelector(
    [selectMediaRoomState],
    (mediaRoom) => mediaRoom.audioEnabled
  ),

  videoEnabled: createSelector(
    [selectMediaRoomState],
    (mediaRoom) => mediaRoom.videoEnabled
  ),

  lastRoomContext: createSelector(
    [selectMediaRoomState],
    (mediaRoom) => mediaRoom.lastRoomContext
  ),

  currentChatId: createSelector(
    [selectMediaRoomState],
    (mediaRoom) => mediaRoom.currentChatId
  ),
};

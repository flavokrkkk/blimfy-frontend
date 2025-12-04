import { mediaRoomActions } from "@/entities/mediaRoom/models/store/mediaRoomSlice";
import { mediaRoomToolSliceActions } from "@/entities/mediaRoom/models/store/mediaRoomToolSlice";
import { modalActions } from "@/entities/modal/model/store/modalSlice";
import { serverActions } from "@/entities/server/model/store/serverSlice";
import { socketActions } from "@/entities/socket/model/store/socketSlice";
import { uiActions } from "@/entities/ui/model/store/uiSlice";
import { widgetActions } from "@/entities/widget/model/store/widgetSlice";
import { bindActionCreators } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";

export const useActions = () => {
  const dispatch = useDispatch();

  return bindActionCreators(
    {
      ...modalActions,
      ...serverActions,
      ...widgetActions,
      ...socketActions,
      ...uiActions,
      ...mediaRoomActions,
      ...mediaRoomToolSliceActions,
    },
    dispatch
  );
};

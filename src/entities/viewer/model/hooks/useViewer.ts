import { useContext } from "react";
import { ViewerContext } from "../context/viewerContext";

export const useViewer = () => {
  return useContext(ViewerContext);
};

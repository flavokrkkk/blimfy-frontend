import { mergeProps } from "@/shared/libs/utils/mergeProps";
import { useLayoutContext } from "@livekit/components-react";
import React from "react";

export function useSettingToggle({}) {
  const { dispatch, state } = useLayoutContext().widget;

  const mergedProps = React.useMemo(() => {
    return mergeProps(
      {},
      {
        onClick: () => {
          if (dispatch) dispatch({ msg: "toggle_settings" });
        },
        "aria-pressed": state?.showSettings ? true : false,
      }
    );
  }, [dispatch, state]);

  return { mergedProps };
}

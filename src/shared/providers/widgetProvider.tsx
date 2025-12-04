import { FixedLayout } from "@/widgets/ui/fixedLayout";
import { useAppSelector } from "../hooks/useAppSelector";
import { getWidgetComponent } from "../libs/utils/widgetVariables";
import { widgetSelectors } from "@/entities/widget/model/store/widgetSlice";
import clsx from "clsx";

export const WidgetProvider = () => {
  const selectType = useAppSelector(widgetSelectors.selectType);
  if (!selectType) return null;

  return (
    <FixedLayout
      className={clsx(
        "ease-in-out",
        selectType
          ? "animate-in fade-in-50 zoom-in-95 duration-200 ease-in-out"
          : "animate-out fade-out-50 zoom-out-95 delay-150 duration-200"
      )}
    >
      {getWidgetComponent(selectType)}
    </FixedLayout>
  );
};

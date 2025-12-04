import { EWidgetVariables } from "@/shared/libs/utils/widgetVariables";

export type WidgetData =
  | Date
  | string
  | number
  | null
  | undefined
  | Record<string, unknown>
  | Record<string, string>
  | unknown[];

export interface IWidgetSlice {
  isOpen: boolean;
  selectType: EWidgetVariables | null;
  data: WidgetData;
}

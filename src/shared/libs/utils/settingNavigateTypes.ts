import { JSX } from "react";

export interface ISettingNavigate {
  id: string;
  chapter: string;
  subChapter: {
    id: string;
    title: string;
    isActive: boolean;
    component: (data: any) => JSX.Element;
  }[];
}

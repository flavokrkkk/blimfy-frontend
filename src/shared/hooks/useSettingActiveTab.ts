import { useCallback, useMemo, useState } from "react";
import { ISettingNavigate } from "../libs/utils/settingNavigateTypes";

export const useSettingActiveTab = (settingsData: Array<ISettingNavigate>) => {
  const [settingTabs, setSettingTabs] = useState(settingsData);

  const handleActiveChapter = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const values = e.currentTarget.value;
      if (!values) return;

      const [chapterId, subChapterId] = values.split("|");

      setSettingTabs((prev) => {
        return prev.map((chapter) => {
          if (chapter.id !== chapterId) {
            return {
              ...chapter,
              subChapter: chapter.subChapter.map((sub) => ({
                ...sub,
                isActive: false,
              })),
            };
          }

          return {
            ...chapter,
            subChapter: chapter.subChapter.map((sub) =>
              sub.id === subChapterId
                ? { ...sub, isActive: true }
                : { ...sub, isActive: false }
            ),
          };
        });
      });
    },
    [settingTabs]
  );

  const ActiveSubChapter = useMemo(() => {
    for (const chapter of settingTabs) {
      const active = chapter.subChapter.find((sub) => sub.isActive);
      if (active) return active.component;
    }
    return null;
  }, [settingTabs]);

  return {
    settingTabs,
    ActiveSubChapter,
    handleActiveChapter,
  };
};

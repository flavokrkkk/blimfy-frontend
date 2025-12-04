import { IServerDto } from "@/entities/server/types/types";
import FileUploadServer from "@/features/file/ui/fileUploadServer";
import { useUnsavedChangesToast } from "@/shared/hooks/useChangeToast";
import { createdFormatDate } from "@/shared/libs/utils/formatDate";
import { Input } from "@/shared/ui/input";
import { Separator } from "@/shared/ui/separator";
import { Calendar } from "lucide-react";
import { FC, useCallback, useEffect, useState } from "react";
import { useUpdateServer } from "../hooks/useUpdateServer";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { widgetSelectors } from "@/entities/widget/model/store/widgetSlice";
import { useActions } from "@/shared/hooks/useActions";
import { cn } from "@/shared";
import { serverColorPallete } from "../libs/colorPalete";
import { EWidgetVariables } from "@/shared/libs/utils/widgetVariables";

const enum EDeafultColorPallete {
  DEFAULT = "from-blue-100 to-purple-300",
}

interface IServerSettingProfile {
  server: IServerDto;
}
export const ServerSettingProfile: FC<IServerSettingProfile> = ({ server }) => {
  const selectType = useAppSelector(widgetSelectors.selectType);

  const { setUpdateDataWidget } = useActions();

  const [colorPallete, setColorPallete] = useState<
    EDeafultColorPallete | string
  >(EDeafultColorPallete.DEFAULT);

  const [upsertServer, setUpsertServer] = useState({
    avatarUrl: server.icon,
    name: server.name,
  });

  const { mutate } = useUpdateServer({ serverId: server.id });

  const { handleChangeViewToast, resetToastState } = useUnsavedChangesToast(
    () => {
      setUpsertServer((prev) => ({ ...prev, name: server.name }));
    },
    (newValue: string) => {
      const newData = { ...server, name: newValue };
      mutate(newData);
      if (selectType === EWidgetVariables.SERVER_SETTING) {
        setUpdateDataWidget({
          type: selectType,
          data: { server: { ...server, ...newData } },
        });
      }
    }
  );

  const {
    handleChangeViewToast: handleChangeViewToastAvatar,
    resetToastState: resetToastStateAvatar,
  } = useUnsavedChangesToast(
    () => {
      setUpsertServer((prev) => ({ ...prev, avatarUrl: server.icon }));
    },

    (newAvatar) => {
      const newData = { ...server, avatarUrl: newAvatar };
      mutate(newData);
      if (selectType) {
        setUpdateDataWidget({
          type: selectType,
          data: { server: { ...server, ...newData } },
        });
      }
    }
  );

  const handleChangeAvatar = useCallback((url: string) => {
    const isValueChanged = url !== server.icon;
    setUpsertServer((prev) => ({ ...prev, avatarUrl: url }));
    handleChangeViewToastAvatar({
      isValueChanged,
      newValue: url,
    });
  }, []);

  const handleChangeServerName = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = event.target.value;
      const isValueChanged = newValue !== server.name;

      setUpsertServer((prev) => ({ ...prev, name: newValue }));

      handleChangeViewToast({
        isValueChanged,
        newValue,
      });
    },
    [server.name]
  );

  const handleSetColorPallete = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    const newValue = event.currentTarget.value;
    if (colorPallete === newValue) {
      setColorPallete(EDeafultColorPallete.DEFAULT);
      return;
    }

    setColorPallete(newValue);
  };

  useEffect(() => {
    return () => resetToastState();
  }, []);

  useEffect(() => {
    return () => resetToastStateAvatar();
  }, []);

  return (
    <div className="rounded-lg text-zinc-300 space-y-10 max-w-[750px]">
      <div className="space-y-4">
        <div className="space-y-2">
          <h1 className="text-lg font-bold">Профиль сервера</h1>
          <p className="text-zinc-400 text-[13px] font-medium">
            Настройте отображение вашего сервера в ссылках-приглашениях, а также
            сообщениях «Путешествия по серверам» и канала с объявлениями, если
            эти функции активны
          </p>
        </div>

        <div className="w-full bg-gray-mode-200 rounded-2xl shadow-sm overflow-hidden">
          <div className={cn("h-24 bg-gradient-to-r", colorPallete)}></div>
          <div className="p-5">
            <div className="flex  flex-col space-y-2">
              <div className="mt-[-3rem]">
                <div className="w-16 h-16 rounded-2xl overflow-hidden">
                  <FileUploadServer
                    value={upsertServer.avatarUrl}
                    endpoint="serverImage"
                    onChange={handleChangeAvatar}
                  />
                </div>
              </div>

              <div className="flex-1">
                <h2 className="text-xl font-bold text-zinc-300">
                  {upsertServer.name}
                </h2>

                <div className="flex items-center gap-2 mt-1 text-sm text-zinc-400">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    21 в сети
                  </span>
                  <span className="w-2 h-2 rounded-full bg-zinc-500"></span>
                  <span>117 участника</span>
                </div>

                <div className="mt-3 flex items-center gap-2 text-sm">
                  <Calendar size={14} className="text-zinc-300" />
                  <span>
                    {`Дата основания: ${createdFormatDate(
                      server.createdDate
                    )} г.`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mb-8">
        <h2 className="font-semibold text-zinc-400 mb-2">Название</h2>
        <Input
          value={upsertServer.name}
          className="bg-gray-mode-200 rounded-lg border-gray-mode-200 focus:border-indigo-500 focus-visible:ring-0 text-white focus-visible:ring-offset-0 placeholder:text-zinc-300"
          placeholder="Enter Server name"
          onChange={handleChangeServerName}
        />
      </div>
      <Separator className="bg-zinc-700 rounded-md my-3" />
      <div>
        <h2 className="font-semibold text-zinc-400 mb-2">Баннер</h2>

        <div className="mb-6">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(100px,1fr))] gap-2.5 rounded-lg max-w-[1000px] mx-auto">
            {serverColorPallete.map((color) => (
              <button
                key={color}
                value={color}
                className={cn(
                  "h-20 rounded-lg cursor-pointer",
                  color,
                  color === colorPallete && "border-2 border-indigo-500"
                )}
                onClick={handleSetColorPallete}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

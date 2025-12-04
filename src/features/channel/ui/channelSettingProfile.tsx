import { IChannel } from "@/entities/channel/types/types";
import { useUnsavedChangesToast } from "@/shared/hooks/useChangeToast";
import { Input } from "@/shared/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Separator } from "@/shared/ui/separator";
import { Switch } from "@/shared/ui/switch";
import { Textarea } from "@/shared/ui/textarea";
import { FC, useCallback, useEffect, useState } from "react";
import { useUpdateChannel } from "../hooks/useUpdateChannel";
import { IServerDto } from "@/entities/server/types/types";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { widgetSelectors } from "@/entities/widget/model/store/widgetSlice";
import { EWidgetVariables } from "@/shared/libs/utils/widgetVariables";
import { useActions } from "@/shared/hooks/useActions";

interface IChannelSettingProfile {
  channel: IChannel;
  server: IServerDto;
}

export const ChannelSettingProfile: FC<IChannelSettingProfile> = ({
  server,
  channel,
}) => {
  const selectType = useAppSelector(widgetSelectors.selectType);
  const [upsertChannel, setUpsertChannel] = useState({
    name: channel.name,
  });

  const { setUpdateDataWidget } = useActions();

  const { updatedChannel } = useUpdateChannel({
    channelId: channel.id,
    serverId: server.id,
  });

  const { handleChangeViewToast, resetToastState } = useUnsavedChangesToast(
    () => {
      setUpsertChannel((prev) => ({ ...prev, name: channel.name }));
    },
    (newValue: string) => {
      const newData = { ...channel, name: newValue };
      updatedChannel({ channelDto: newData });
      if (selectType === EWidgetVariables.CHANNEL_SETTING) {
        setUpdateDataWidget({
          type: selectType,
          data: { channel: { ...channel, ...newData } },
        });
      }
    }
  );

  const handleChangeServerName = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = event.target.value;
      const isValueChanged = newValue !== channel.name;

      setUpsertChannel((prev) => ({ ...prev, name: newValue }));

      handleChangeViewToast({
        isValueChanged,
        newValue,
      });
    },
    [channel.name]
  );

  useEffect(() => {
    return () => resetToastState();
  }, []);

  return (
    <div className="rounded-lg text-zinc-300 space-y-8 max-w-[750px]">
      <div className="space-y-2">
        <h1 className="text-lg font-bold">Обзор</h1>
        <p className="text-zinc-400 text-[13px] font-medium">
          Настройте отображение вашего сервера в ссылках-приглашениях, а также
          сообщениях «Путешествия по серверам» и канала с объявлениями, если эти
          функции активны
        </p>
      </div>
      <div className="mb-8">
        <h2 className="font-semibold text-zinc-400 mb-2">Название канала</h2>
        <Input
          value={upsertChannel.name}
          className="bg-gray-mode-200 rounded-lg border-gray-mode-200 focus:border-indigo-500 focus-visible:ring-0 text-white focus-visible:ring-offset-0 placeholder:text-zinc-300"
          placeholder="Enter Server name"
          onChange={handleChangeServerName}
        />
      </div>
      <Separator className="bg-zinc-700 rounded-md my-3" />
      <div className="mb-8">
        <h2 className="font-semibold text-zinc-400 mb-2">Тема канала</h2>
        <Textarea
          id="channel-topic"
          placeholder="Добавьте описание канала"
          className="min-h-[80px] resize-none bg-gray-mode-200 rounded-lg border-gray-mode-200 focus:border-indigo-500 focus-visible:ring-offset-0 focus-visible:ring-0"
        />
      </div>
      <Separator className="bg-zinc-700 rounded-md my-3" />
      <div className="mb-8">
        <h2 className="font-semibold text-zinc-400 mb-2">Медленный режим</h2>

        <Select>
          <SelectTrigger className="bg-gray-mode-200 border-gray-mode-200 outline-none focus:ring-offset-0 focus:ring-0 text-white focus-visible:ring-offset-0">
            <SelectValue placeholder="Выкл" className="text-zinc-300" />
          </SelectTrigger>
          <SelectContent className="bg-gray-mode-200 border-gray-mode-200 text-white">
            <SelectItem value="off">Выкл</SelectItem>
            <SelectItem value="5s">5 секунд</SelectItem>
            <SelectItem value="10s">10 секунд</SelectItem>
            <SelectItem value="30s">30 секунд</SelectItem>
            <SelectItem value="1m">1 минута</SelectItem>
            <SelectItem value="5m">5 минут</SelectItem>
            <SelectItem value="15m">15 минут</SelectItem>
          </SelectContent>
        </Select>

        <p className="mt-2 text-zinc-500 font-medium text-[13px]">
          Пользователи не смогут отправлять больше одного сообщения в течение
          выбранного периода времени, кроме случаев, когда у них есть права
          управления каналом или сообщениями.
        </p>
      </div>
      <Separator className="bg-zinc-700 rounded-md my-3" />
      <div className="space-y-1 w-full">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-zinc-400 mb-2">
            Канал с возрастным ограничением
          </h2>
          <Switch id="age-restriction" />
        </div>
        <p className="mt-2 text-[13px] text-zinc-500 font-medium">
          Пользователи не смогут отправлять больше одного сообщения в течение
          выбранного периода времени, кроме случаев, когда у них есть права
          управления каналом или сообщениями.
        </p>
      </div>
    </div>
  );
};

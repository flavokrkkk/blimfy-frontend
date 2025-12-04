import { mediaRoomSelectors } from "@/entities/mediaRoom/models/store/mediaRoomSlice";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { FC, useMemo, useState } from "react";
import { useActions } from "@/shared/hooks/useActions";
import { UserAvatar } from "@/features/user/ui/userAvatar";
import { Button } from "@/shared/ui/button";

interface IVoiceChannelEmpty {
  titleVoice: string | undefined;
}

export const VoiceChannelEmpty: FC<IVoiceChannelEmpty> = ({ titleVoice }) => {
  const memberInCurrentRoom = useAppSelector(
    mediaRoomSelectors.memberInCurrentRoom
  );

  const [isHovering, setIsHovering] = useState(false);
  const currentUser = useAppSelector(mediaRoomSelectors.currentUser);
  const { setMemberInCurrentRoom, clearLastRoomContext } = useActions();

  const handleReconnect = () => {
    if (currentUser) {
      clearLastRoomContext();
      setMemberInCurrentRoom({
        name: currentUser?.username,
        image: currentUser.avatar,
        dominantImageColor: "currentUser.dominantImageColor",
      });
    }
  };

  const descriptionVoice = useMemo(
    () =>
      !memberInCurrentRoom.length
        ? "Сейчас в голосовом чате никого нет"
        : `${memberInCurrentRoom
            .map((member) => member.name.split("#")[0])
            .join(", ")} - сейчас в голосовом чате`,
    [memberInCurrentRoom]
  );

  const handleIsHovering = () => setIsHovering(true);
  const handleIsNoneHovering = () => setIsHovering(false);

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full bg-gradient-to-br from-[#0a0a0f] via-[#121118] to-[#1a1722] overflow-hidden">
      <div
        className={`absolute w-[800px] h-[800px] rounded-full bg-[radial-gradient(ellipse_at_center,#6c5ce7/10_0%,transparent_70%)] blur-[80px] transition-opacity duration-500 ${
          isHovering ? "opacity-70" : "opacity-40"
        }`}
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={`absolute w-[900px] h-[600px] rounded-full top-96  bg-[#6c5ce7]/60 blur-[100px] bottom-[-100px] left-1/2 -translate-x-1/2 transition-opacity duration-500 ${
            isHovering ? "opacity-100" : "opacity-90"
          }`}
        />
      </div>
      <section className="mb-6 flex space-x-2">
        {memberInCurrentRoom.map((member, index) => (
          <div
            key={index}
            className="flex flex-col items-center p-6 rounded-lg w-40"
            style={{ backgroundColor: member.dominantImageColor || "#2d3748" }}
          >
            <UserAvatar fallbackName={member.name} src={member.image} />
          </div>
        ))}
      </section>

      <div className="flex flex-col items-center justify-center space-y-8 text-white z-10 px-4 text-center">
        <div className="max-w-md space-y-1">
          <h2 className="text-[26px] font-semibold tracking-tight text-gray-100">
            {titleVoice}
          </h2>
          <p className="text-zinc-400 text-sm">{descriptionVoice}</p>
        </div>

        <Button
          variant={"secondary"}
          size={"lg"}
          className="rounded-xl"
          onClick={handleReconnect}
          onMouseEnter={handleIsHovering}
          onMouseLeave={handleIsNoneHovering}
        >
          Присоединиться к голосовому каналу
        </Button>
      </div>
    </div>
  );
};

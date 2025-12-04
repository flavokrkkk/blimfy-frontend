import { IInviteInfoDto } from "@/entities/invite/types/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/shared/ui/card";
import { Loader2 } from "lucide-react";
import { FC } from "react";

interface IInviteCard {
  isPending: boolean;
  inviteInfo: IInviteInfoDto | undefined;
  error?: Error | null;
  handleAcceptInvite: () => void;
}
const InviteCard: FC<IInviteCard> = ({
  isPending,
  inviteInfo,
  error,
  handleAcceptInvite,
}) => {
  return (
    <Card className="w-[420px] border-none shadow-sm bg-gray-mode-500 rounded-xl">
      <CardHeader className="pb-2">
        <div className="flex flex-col justify-center items-center space-y-3">
          <Avatar className="h-12 w-12 rounded-xl">
            <AvatarImage src={inviteInfo?.serverAvatar} />
            <AvatarFallback>DL</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium text-center text-zinc-400">
              {inviteInfo?.referrerUsername} приглашает вас присоединиться
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-6">
        <div className="flex items-center flex-col">
          <h3 className="font-semibold text-2xl text-zinc-200">
            {inviteInfo?.serverName}
          </h3>
          <p className="text-sm text-muted-foreground">
            © {inviteInfo?.countMembers} в сети · {inviteInfo?.countMembers}{" "}
            участников
          </p>
        </div>
        {error && (
          <div className="mt-4 text-center text-red-500 text-sm">
            Не удалось принять приглашение
          </div>
        )}
      </CardContent>

      <CardFooter className="flex flex-col space-y-2">
        <Button
          disabled={isPending || !!error}
          variant={"indigo"}
          className="w-full"
          onClick={handleAcceptInvite}
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            "Принять приглашение"
          )}
        </Button>
        {isPending && (
          <p className="text-xs text-muted-foreground">
            Подключение к серверу...
          </p>
        )}
      </CardFooter>
    </Card>
  );
};

export default InviteCard;

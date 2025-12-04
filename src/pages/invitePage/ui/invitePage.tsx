import InviteCard from "@/features/invite/ui/inviteCard";
import {
  useAcceptInvite,
  useInviteInfo,
} from "@/features/server/hooks/useInviteLink";
import { Loader } from "lucide-react";
import { Suspense } from "react";
import { useLoaderData } from "react-router-dom";

const InvitePage = () => {
  const { inviteId, serverId }: { inviteId: string; serverId: string } =
    useLoaderData();

  const {
    data,
    error: inviteInfoError,
    isLoading: IsPendingInviteInfo,
  } = useInviteInfo({ inviteId });

  const {
    isPending: isPendingInviteAccept,
    error: inviteAcceptError,
    acceptInvite,
  } = useAcceptInvite({
    inviteId,
    serverId,
  });

  const handleAcceptInvite = () => acceptInvite();

  return (
    <Suspense fallback={<Loader />}>
      <div className="text-white fixed w-full h-full bg-gray-mode-100 top-0 z-50 flex justify-center items-center">
        <InviteCard
          isPending={IsPendingInviteInfo || isPendingInviteAccept}
          inviteInfo={data}
          error={inviteInfoError || inviteAcceptError}
          handleAcceptInvite={handleAcceptInvite}
        />
      </div>
    </Suspense>
  );
};

export default InvitePage;

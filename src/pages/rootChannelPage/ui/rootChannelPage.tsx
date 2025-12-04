import { useAllServers } from "@/features/server/hooks/useAllServers";
import { ServerCommonBar } from "@/features/server/ui/serverCommonBar";
import { useCurrentUser } from "@/features/user/hooks/useCurrentUser";
import { useSocketConnect } from "@/shared/hooks/useSocketConnect";
import { CommonLayout } from "@/widgets/ui/commonLayout";
import { Outlet } from "react-router-dom";

const RootChannelPage = () => {
  useCurrentUser();
  useAllServers();
  useSocketConnect();

  return (
    <CommonLayout>
      <div className="h-full">
        <div className="hidden border-r border-zinc-800 md:flex h-full w-[72px] z-30 flex-col fixed inset-y-0">
          <ServerCommonBar />
        </div>
        <Outlet />
      </div>
    </CommonLayout>
  );
};

export default RootChannelPage;

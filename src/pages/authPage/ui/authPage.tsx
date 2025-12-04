import { IconTypes } from "@/shared/ui/icon/lib/icon";
import { Icon } from "@/shared/ui/icon/ui/icon";
import { CommonLayout } from "@/widgets/ui/commonLayout";
import { Outlet } from "react-router-dom";

const AuthPage = () => {
  return (
    <CommonLayout>
      <h2 className="hidden md:block absolute transform p-8">
        <Icon type={IconTypes.BLIMFY_OUTLINED} className="w-[132px] h-[32px]" />
      </h2>
      <div className="w-full h-full flex justify-center items-center">
        <Outlet />
      </div>
    </CommonLayout>
  );
};

export default AuthPage;

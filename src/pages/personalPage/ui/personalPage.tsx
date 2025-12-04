import { PersonalSidebar } from "@/features/personal/ui/personalSidebar";
import { ViewLayout } from "@/widgets/ui/viewLayout";
import { Outlet } from "react-router-dom";

const PersonalPage = () => {
  return (
    <ViewLayout component={<PersonalSidebar />}>
      <Outlet />
    </ViewLayout>
  );
};

export default PersonalPage;

import { ScrollArea } from "@/shared/ui/scrollArea";
import { PersonalHeader } from "./personalHeader";
import { PersonalNavigate } from "./personalNavigate";
import { Separator } from "@/shared/ui/separator";
import { ConversationList } from "./conversationList";
export const PersonalSidebar = () => {
  return (
    <div className="flex flex-col h-full text-primary w-full">
      <PersonalHeader />
      <ScrollArea className="flex-1 px-2  mb-[65px]">
        <div className="mt-2">
          <PersonalNavigate />
        </div>
        <Separator className="bg-zinc-700 rounded-md my-2" />
        <ConversationList />
      </ScrollArea>
    </div>
  );
};

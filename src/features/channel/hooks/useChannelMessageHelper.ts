import { EDateFormat, formatMessageDate } from "@/shared/libs/utils/formatDate";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { useMemo } from "react";

export const useMessageHelper = ({
  fileUrl,
  createdDate,
}: {
  createdDate: string;
  fileUrl: string;
}) => {
  const { isImage } = useMemo(() => {
    const isImage = !!fileUrl;

    return {
      isImage,
    };
  }, [fileUrl]);

  //   const { isCanDeleteMessage, isCanEditMessage } = useMemo(() => {
  //     const isAdmin = currentMember.role === EMemberRole.ADMIN;
  //     const isModerator = currentMember.role === EMemberRole.MODERATOR;
  //     const isOwner = currentMember.id === member.id;

  //     const isCanDeleteMessage = !deleted && (isAdmin || isModerator || isOwner);
  //     const isCanEditMessage = !deleted && isOwner && !fileUrl?.url;

  //     return {
  //       isAdmin,
  //       isOwner,
  //       isModerator,
  //       isCanDeleteMessage,
  //       isCanEditMessage,
  //     };
  //   }, [currentMember.role, currentMember.id, deleted, fileUrl, member.id]);

  const timestamp = useMemo(
    () => format(new Date(createdDate), EDateFormat.DMMMYYYY, { locale: ru }),
    [createdDate]
  );

  const formattedDate = useMemo(
    () => formatMessageDate(new Date(createdDate)),
    [createdDate]
  );

  return {
    isImage,
    timestamp,
    formattedDate,
  };
};

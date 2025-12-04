import { IChannelMessage } from "@/entities/channel/types/types";
import {
  format,
  parseISO,
  differenceInMonths,
  differenceInDays,
  isToday,
  isYesterday,
  isSameDay,
} from "date-fns";
import { ru } from "date-fns/locale";

export const enum EDateFormat {
  DMMMYYYY = "dd.MM.yyyy HH:mm",
  MMDDYYYY = "MM/DD/YYYY",
  YYYYMMDD = "YYYY/MM/DD",
  DDMMMYYYY = "DD MMMM YYYY",
}

export const createdFormatDate = (dateString: string) => {
  const date = parseISO(dateString);
  return format(date, "LLLL.yyyy", { locale: ru });
};

export const formatDateDifference = (createdDate: string) => {
  const date = parseISO(createdDate);
  const now = new Date();

  const monthsDiff = differenceInMonths(now, date);

  if (monthsDiff >= 1) {
    return `${monthsDiff} ${monthsDiff === 1 ? "месяц" : "месяцев"} назад`;
  }

  const daysDiff = differenceInDays(now, date);
  return `${daysDiff} ${daysDiff === 1 ? "день" : "дней"} назад`;
};

export const formatMessageDate = (dateString: Date) => {
  if (isToday(dateString)) {
    return "Сегодня";
  }

  if (isYesterday(dateString)) {
    return "Вчера";
  }

  return format(dateString, "d MMMM yyyy г.", { locale: ru });
};

export const shouldAddDate = (
  messages: IChannelMessage[],
  createdDate: string,
  index: number
) => {
  if (index === messages.length - 1) return true; // Для самого старого сообщения

  const current = new Date(createdDate);
  const next = new Date(messages[index + 1].createdDate);

  return !isSameDay(current, next);
};

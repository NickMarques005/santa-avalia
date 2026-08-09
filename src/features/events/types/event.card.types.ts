import { AppEventItem } from "./event.item.types";

export type EventCardSummary = Pick<
  AppEventItem,
  | "id"
  | "name"
  | "slug"
  | "isPublished"
  | "status"
  | "imageUrl"
  | "locationName"
  | "startDate"
  | "endDate"
  | "projectCount"
  | "memberCount"
  | "memberAvatars"
  | "updatedAt"
  | "isUserOrganizer"
  | "canManage"
  | "isEventMember"
>;
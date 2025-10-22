import {
  EventActivityScope,
  ActivityEntityType,
} from "@/shared/types/features/activity/activity.types";

interface ActivityIconInfo {
  name: string;
  bgClass: string;
}

export const activityEntityIconMap: Record<
  ActivityEntityType,
  ActivityIconInfo
> = {
  // Event Activity Types
  project: {
    name: "FaRegFolderOpen",
    bgClass: "bgProject",
  },
  evaluation: {
    name: "FaClipboardCheck",
    bgClass: "bgEvaluation",
  },
  "manage-user": {
    name: "FaUserGroup",
    bgClass: "bgUser",
  },
  form: {
    name: "FaFile",
    bgClass: "bgForm",
  },
  "form-builder": {
    name: "FaPenRuler",
    bgClass: "bgFormBuilder",
  },
  chat: {
    name: "FaComments",
    bgClass: "bgChat",
  },
  "event-settings": {
    name: "TbSettingsFilled",
    bgClass: "bgSettings",
  },
  resource: {
    name: "FaDatabase",
    bgClass: "bgResource",
  },
  report: {
    name: "FaChartBar",
    bgClass: "bgReport",
  },

  // App Activity Types
  system: {
    name: "FaServer",
    bgClass: "bgSystem",
  },
  notification: {
    name: "FaBell",
    bgClass: "bgNotification",
  },

  // User Activity Types
  user: {
    name: "FaUser",
    bgClass: "bgUser",
  },
  task: {
    name: "FaTasks",
    bgClass: "bgTask",
  },
};

export const eventActivityScopeIconMap: Record<
  EventActivityScope,
  ActivityIconInfo
> = {
  project: activityEntityIconMap.project,
  evaluation: activityEntityIconMap.evaluation,
  "manage-user": activityEntityIconMap["manage-user"],
  form: activityEntityIconMap.form,
  "form-builder": activityEntityIconMap["form-builder"],
  chat: activityEntityIconMap.chat,
  "event-settings": activityEntityIconMap["event-settings"],
  resource: activityEntityIconMap.resource,
  report: activityEntityIconMap.report,
};

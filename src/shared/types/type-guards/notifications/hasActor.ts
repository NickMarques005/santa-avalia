import {
  ActorData,
  ChatNotificationData,
  FormNotificationData,
  NotificationType,
  SolicitationNotificationData,
  UpdateNotificationData,
} from "../../features/notification/notification.types";

type GenericObject = Record<string, unknown>;

type ActorContent =
  | ChatNotificationData
  | FormNotificationData
  | SolicitationNotificationData
  | UpdateNotificationData;

export function hasActor(
  type: NotificationType,
  content: unknown
): content is ActorContent & { actor: ActorData } {
  const obj = content as GenericObject;
  return (
    ['chat', 'form', 'solicitation', 'update'].includes(type) &&
    typeof content === 'object' &&
    content !== null &&
    'actor' in obj &&
    typeof (obj.actor as Partial<ActorData>)?.name === 'string'
  );
}
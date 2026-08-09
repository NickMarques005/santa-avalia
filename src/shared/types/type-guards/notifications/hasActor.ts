import {
  ActorData,
  FormNotificationData,
  NotificationType,
  SolicitationNotificationData,
  UpdateNotificationData,
} from "../../../../features/notifications/types/notification.types";

type GenericObject = Record<string, unknown>;

type ActorContent =
  | FormNotificationData
  | SolicitationNotificationData
  | UpdateNotificationData;

export function hasActor(
  type: NotificationType,
  content: unknown
): content is ActorContent & { actor: ActorData } {
  const obj = content as GenericObject;
  return (
    ['form', 'solicitation', 'update'].includes(type) &&
    typeof content === 'object' &&
    content !== null &&
    'actor' in obj &&
    typeof (obj.actor as Partial<ActorData>)?.name === 'string'
  );
}
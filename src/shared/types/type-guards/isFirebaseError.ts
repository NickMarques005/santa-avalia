import { FirebaseError } from "firebase/app";

export const isFirebaseError = (err: unknown): err is FirebaseError => {
  return typeof err === "object" && err !== null && "code" in err;
}
let callback: (() => void) | null = null;

export const authSession = {
  onSessionExpired(handler: () => void) {
    callback = handler;
  },
  handleSessionExpired() {
    if (callback) callback();
  },
};

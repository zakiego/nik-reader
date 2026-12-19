/**
 * The open-to-work dialog shows once per visitor. A flag in localStorage
 * remembers that it was shown.
 */
const SEEN_KEY = "open-to-work-seen";

type Store = Pick<Storage, "getItem" | "setItem">;

/**
 * Whether the dialog should show. When storage can't be read (blocked cookies,
 * some private windows) the flag could never stick, so the dialog would show
 * on every page. It stays hidden instead.
 */
export const shouldShowOpenToWork = (store: Store | undefined): boolean => {
  if (!store) return false;
  try {
    return store.getItem(SEEN_KEY) === null;
  } catch {
    return false;
  }
};

/** Whether the dialog was already shown, so the corner bubble takes over. */
export const hasSeenOpenToWork = (store: Store | undefined): boolean => {
  if (!store) return false;
  try {
    return store.getItem(SEEN_KEY) !== null;
  } catch {
    return false;
  }
};

/**
 * Remembers that the dialog was shown. Returns false when the flag couldn't be
 * saved (storage full, some in-app browsers): the dialog then stays hidden,
 * since it would otherwise show on every page.
 */
export const markOpenToWorkSeen = (store: Store | undefined): boolean => {
  if (!store) return false;
  try {
    store.setItem(SEEN_KEY, "1");
    return true;
  } catch {
    return false;
  }
};

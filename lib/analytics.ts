/**
 * Custom events for the self-hosted Umami tracker loaded in `_document.tsx`,
 * keyed by name with the data each one carries. They show up under Events for
 * nik.zakiego.com in Umami, and the dashboard's goals match on these names, so
 * renaming one breaks its goal.
 *
 * Event data never holds the NIK or anything decoded from it (region, gender,
 * birth date). The site promises the NIK isn't stored, and that covers
 * analytics too.
 *
 * Don't add an event that fires on every read, randomize or tab switch. A few
 * bulk users run tens of thousands of reads a month, and those three events
 * were 76% of all events in the Umami database (November 2026). Page views
 * already count tool usage.
 */
type Events = {
  /** Reading threw, most likely because the region chunk failed to load. */
  "nik-read-error": { error: string };
  /** A read result was copied to the clipboard. */
  "nik-copy": undefined;
  /** The generator preview filled in: region, gender and birth date are set. */
  "nik-generate": undefined;
  /** An FAQ answer was opened. */
  "faq-open": { question: string };
  /**
   * A link out to zakiego.com was clicked. The tracker sends this one itself,
   * from the `data-umami-event` attributes on the navbar and footer links.
   */
  "zakiego-click": { location: "navbar" | "footer" };
  /** The open-to-work dialog was shown. It shows once per visitor. */
  "open-to-work-view": undefined;
  /** The corner bubble was tapped to open the dialog again. */
  "open-to-work-reopen": undefined;
  /**
   * The resume link in the open-to-work dialog was clicked. Sent by the
   * tracker from the link's `data-umami-event` attributes.
   */
  "resume-click": { location: "open-to-work" };
};

declare global {
  interface Window {
    umami?: {
      track: (event: string, data?: Record<string, string>) => void;
    };
  }
}

/**
 * The backstop for the promise above. The tracker hands every payload, page
 * views included, to `window.umamiBeforeSend` before it sends, and this swaps
 * anything shaped like a NIK (16 digits, optionally split by spaces, dots,
 * dashes, `+` or `%20`) in the URL, referrer, title or event data for "[nik]".
 * A NIK stored as a JSON number can't be swapped without breaking the JSON, so
 * that payload is dropped instead. The reader keeps the NIK in `?nik=`, but
 * the tracker drops the query string (`data-exclude-search`), so this only has
 * to catch a careless event or a NIK that ends up in the path or title.
 *
 * `_document.tsx` inlines it ahead of the tracker, so it's in place before the
 * first page view goes out.
 */
export const UMAMI_BEFORE_SEND = String.raw`window.umamiBeforeSend = function (type, payload) {
  var json = JSON.stringify(payload).replace(/\d(?:(?:[\s.+-]|%20)?\d){15}/g, "[nik]");
  try { return JSON.parse(json); } catch (error) { return null; }
};`;

/**
 * Sends a custom event. The tracker is deferred, can be blocked, and only
 * reports from nik.zakiego.com (`data-domains`), so a missing or silent
 * `window.umami` is normal and the call does nothing.
 */
export const track = <E extends keyof Events>(event: E, data?: Events[E]) => {
  window.umami?.track(event, data);
};

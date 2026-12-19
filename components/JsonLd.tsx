/**
 * Renders a JSON-LD structured-data block. Placed in the page body (rather than
 * <head>) which Google reads fine and avoids next/head script serialization
 * quirks. Pass a schema object built by lib/structured-data.
 */
// Escape "<" so a value containing "</script>" can't break out of the tag.
// Today every schema is static, this keeps it safe if one ever isn't.
const toScriptJson = (data: object) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

export const JsonLd = ({ data }: { data: object }) => {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON.stringify output with "<" escaped, so no string can close the script tag
      dangerouslySetInnerHTML={{ __html: toScriptJson(data) }}
    />
  );
};

import { useId } from "react";

// Awning-style scalloped edge used at the bottom of the green headers.
export default function Scallop() {
  const id = useId().replace(/:/g, "");
  return (
    <svg className="scallop" aria-hidden="true" width="100%" height="26">
      <defs>
        <pattern id={id} width="52" height="26" patternUnits="userSpaceOnUse">
          <circle cx="26" cy="26" r="26" style={{ fill: "var(--paper)" }} />
        </pattern>
      </defs>
      <rect width="100%" height="26" fill={`url(#${id})`} />
    </svg>
  );
}

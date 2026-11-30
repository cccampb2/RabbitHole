export default function NotFoundIllustration() {
  return (
    <svg
      viewBox="0 0 320 140"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="mb-6 h-[140px] w-full max-w-[320px]"
    >
      <path
        d="M120 70 V110 H230"
        className="stroke-[#343944]"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 70 H120 V30 H230"
        className="stroke-brand"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M120 70 H174 M198 70 H268"
        className="stroke-brand/50"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <circle cx="40" cy="70" r="6" className="fill-brand" />
      <circle cx="230" cy="30" r="6" className="fill-brand" />

      <circle
        cx="230"
        cy="110"
        r="6"
        className="fill-page stroke-[#343944]"
        strokeWidth="2"
      />
      <circle
        cx="280"
        cy="70"
        r="12"
        className="fill-page stroke-brand"
        strokeWidth="2"
        strokeDasharray="4 4"
      />
    </svg>
  );
}

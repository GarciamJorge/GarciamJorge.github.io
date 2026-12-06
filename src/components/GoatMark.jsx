// A small goat-head mark used next to the name in the navigation.
// Purple head, gold horn. Decorative, so screen readers skip it.
export default function GoatMark({ size = 28 }) {
  return (
    <svg className="goat-mark" viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false">
      <path className="goat-mark-horn" strokeWidth="2" strokeLinejoin="round" d="M31 20 C33 7 49 2 56 15 C50 8 41 9 40 21 Z" />
      <path
        className="goat-mark-head"
        fillRule="evenodd"
        strokeLinejoin="round"
        d="M50 62 C50 50 48 41 45 34 C50 34 55 33 58 31 C54 28 49 28 45 29 C44 24 41 20 36 18 C31 17 27 19 25 22 C21 28 15 35 13 40 C12 43 13 46 16 46 L21 46 C21 51 20 56 19 60 C23 57 26 52 27 48 C30 48 32 47 34 47 C34 52 34 57 33 62 Z M33.2 27 a2.2 2.2 0 1 0 -4.4 0 a2.2 2.2 0 1 0 4.4 0 Z"
      />
    </svg>
  );
}

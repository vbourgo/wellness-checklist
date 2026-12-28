// Moon over hills, the evening counterpart of Sunrise. For dark grounds only.
export default function NightArt({ style }) {
  return (
    <svg viewBox="0 0 240 150" aria-hidden="true" style={{ display: 'block', width: '100%', height: 'auto', ...style }}>
      <path d="M150 18a44 44 0 1 0 34 66 36 36 0 0 1-34-66Z" fill="#ffc65c" />
      <g fill="#ffe3c4">
        <circle cx="52" cy="34" r="4" />
        <circle cx="82" cy="62" r="2.6" />
        <circle cx="30" cy="74" r="2.6" />
        <circle cx="206" cy="26" r="3.4" />
        <circle cx="216" cy="70" r="2.4" />
      </g>
      <path d="M12 150c-9 0-12-6-7-12 34-34 78-40 118-20 36 18 74 6 110 20 9 4 7 12-3 12Z" fill="#cc5f35" />
      <path d="M12 150c44-22 88-24 128-11 32 10 62 4 90 11Z" fill="#f2994f" />
    </svg>
  );
}

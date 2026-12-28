// Decoration under the landing title: a sun rising over hills, edge to edge.
// The front hill is the page ground, so the scene melts into what follows.
export default function Sunrise() {
  return (
    <svg
      viewBox="0 0 1440 320"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      style={{ display: 'block', width: '100%', height: 'clamp(180px, 23vw, 320px)' }}
    >
      <circle cx="720" cy="206" r="112" fill="#ffb938" />
      <path
        d="M720 24v36M596 57l18 31M844 57l-18 31M505 148l31 18M935 148l-31 18"
        fill="none"
        stroke="#e58a1f"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path d="M0 236c170-66 350-70 540-14s360 60 540 4 270-52 360-28v122H0Z" fill="#f2994f" />
      <path d="M0 280c210-58 420-46 640-8s500 28 800-46v94H0Z" fill="#cc5f35" />
      <path d="M0 312c300-42 560-26 800-8s440 6 640-22v39H0Z" fill="var(--ground)" />
    </svg>
  );
}

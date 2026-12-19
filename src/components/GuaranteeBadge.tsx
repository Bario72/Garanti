/** "Temizlikte Para İade Garantili" vurgusu — kırmızı, kalkan simgeli rozet. */
export default function GuaranteeBadge() {
  return (
    <p className="guarantee">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2.5 4.5 5.3v6.1c0 4.6 3.1 8.6 7.5 10.1 4.4-1.5 7.5-5.5 7.5-10.1V5.3L12 2.5Z"
          fill="currentColor"
        />
        <path d="m8.4 12.1 2.5 2.5 4.9-5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>Temizlikte Para İade Garantili</span>
    </p>
  );
}

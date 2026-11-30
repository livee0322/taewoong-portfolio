/** Original TL monogram: a shared stem joins the two initials. */
export function FolioMark({ className = "" }: { className?: string }) {
  return <svg className={`folio-mark ${className}`} viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
    <path d="M5 8H33V15H23V39H16V15H5V8Z" fill="currentColor" />
    <path d="M28 20H35V32H44V39H28V20Z" fill="currentColor" />
    <path d="M37 8H44V15H37V8Z" fill="var(--gallery-blue)" />
  </svg>;
}
export function ContactSymbol() {
  return <svg className="contact-symbol" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" stroke="currentColor" strokeWidth="1.3" /><path d="m3 6 9 7 9-7" stroke="currentColor" strokeWidth="1.3" /></svg>;
}

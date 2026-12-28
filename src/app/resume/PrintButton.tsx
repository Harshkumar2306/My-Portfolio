'use client';
export default function PrintButton() {
  return <button type="button" className="submit-btn" onClick={() => window.print()}>PRINT / SAVE PDF</button>;
}

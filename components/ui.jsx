/** Numbered section title with a rule that draws in, and an optional note on the right. */
export function SectionHeading({ num, title, note }) {
  return (
    <div className="sec-head">
      <h2>{num && <span className="sec-num">{num}</span>}{title}</h2>
      {note && <p>{note}</p>}
      <span className="sec-line" aria-hidden="true" />
    </div>
  );
}

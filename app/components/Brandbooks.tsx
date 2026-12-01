const brandbooks = [
  {
    id: "kuya-juan",
    title: "Kuya Juan",
    description: "Logo, typography, and a voice for approachable financial planning.",
    palette: ["#0B0807", "#C41E3A", "#FF4D5E", "#F4EEE7"],
  },
  {
    id: "bulsu-msc",
    title: "BulSU MSC",
    description: "Logo, color, typography, and motion for the student community.",
    palette: ["#002453", "#006CF9", "#7FBA00", "#FFB900"],
  },
];

export default function Brandbooks() {
  return (
    <section id="brandbooks" className="work-brandbooks" aria-labelledby="brandbooks-heading">
      <h3 id="brandbooks-heading" className="work-subheading">Brandbooks</h3>
      <ul className="work-brandbooks-grid">
        {brandbooks.map((book) => (
          <li key={book.id}>
            <a
              className="work-brandbook"
              href={`/brandbooks/${book.id}.html`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Read the ${book.title} brandbook (opens in a new tab)`}
            >
              <div className="work-brandbook-palette" aria-hidden="true">
                {book.palette.map((color) => <span key={color} style={{ backgroundColor: color }} />)}
              </div>
              <div className="work-brandbook-copy">
                <h4>{book.title}</h4>
                <p>{book.description}</p>
              </div>
              <span className="work-brandbook-arrow" aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

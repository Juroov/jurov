import ProjectSelector from "./ProjectSelector";
import Brandbooks from "./Brandbooks";
import SectionHeading from "./SectionHeading";
import AnimatedContent from "./react-bits/AnimatedContent";

export default function Projects() {
  return (
    <section id="projects" className="work-section" aria-labelledby="work-heading">
      <div className="work-shell">
        <SectionHeading title="Projects" id="work-heading" />

        <AnimatedContent>
          <ProjectSelector />
        </AnimatedContent>

        <details className="work-disclosure work-more-disclosure">
          <summary>Other work<span className="work-disclosure-arrow" aria-hidden="true" /></summary>
          <div className="work-disclosure-content work-more">
            <div>
              <p className="work-project-type">Automation · Python</p>
              <h3>Web automation</h3>
              <p>Selenium turns spreadsheet data into WordPress property listings.</p>
            </div>
            <div>
              <p className="work-project-type">Research</p>
              <h3>
                <a
                  href="https://doi.org/10.5281/zenodo.19178899"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Reyal or Fake? <span aria-hidden="true">↗</span>
                </a>
              </h3>
              <p>Research on AI-generated video detection and verification.</p>
            </div>
          </div>
        </details>
        <Brandbooks />
      </div>
    </section>
  );
}

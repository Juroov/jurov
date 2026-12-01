"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import SpotlightCard from "./react-bits/SpotlightCard";
import { projects } from "./project-data";

export default function ProjectSelector() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [waveKey, setWaveKey] = useState(0);
  const [screenshotIndex, setScreenshotIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const project = projects[activeIndex];
  const screenshot = project.screenshots[screenshotIndex] ?? project.screenshots[0];
  const hasMultipleScreenshots = project.screenshots.length > 1;

  function selectProject(index: number) {
    if (index === activeIndex) return;
    setActiveIndex(index);
    setScreenshotIndex(0);
    setWaveKey((current) => current + 1);
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (index + 1) % projects.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (index - 1 + projects.length) % projects.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = projects.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectProject(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  const previewButton = (
    <button className="bits-open-preview" type="button" onClick={() => dialogRef.current?.showModal()}>
      View full screen <span aria-hidden="true">⤢</span>
    </button>
  );

  return (
    <div className="work-gallery">
      <div className="work-tabs" role="tablist" aria-label="Select a project">
        {projects.map((item, index) => (
          <button
            key={item.id}
            ref={(node) => { tabRefs.current[index] = node; }}
            id={`work-tab-${item.id}`}
            className={`work-tab${index === activeIndex ? " work-tab--active" : ""}`}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-controls="work-project-panel"
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => selectProject(index)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
          >
            {index === activeIndex && <motion.span className="bits-project-tab-active" layoutId="project-tab" transition={{ type: "spring", stiffness: 350, damping: 32 }} />}
            <span className="work-tab-number" aria-hidden="true">{item.kind === "mobile" ? "✳" : "↗"}</span>
            <span className="work-tab-label">
              <strong>{item.tabTitle ?? item.title}</strong>
              <small>{item.category}</small>
            </span>
          </button>
        ))}
      </div>

      <SpotlightCard className="work-showcase" spotlightColor="#C41E3A" intensity={0.12} proximity={0} flare={false}>
        <article
          key={project.id}
          id="work-project-panel"
          className={`work-featured${project.kind === "web" ? " work-featured--web" : ""}`}
          role="tabpanel"
          aria-labelledby={`work-tab-${project.id}`}
          tabIndex={0}
        >
          <div className="work-featured-copy">
            <h3>{project.title}</h3>
            <p className="work-description">{project.description}</p>
            <a
              className="work-primary-link"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.action} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div
            className={`work-featured-media${project.kind === "web" ? " work-featured-media--web" : ""}`}
            aria-label={`${project.title} screenshots`}
          >
            {project.kind === "web" ? (
              <div className="bits-project-web-gallery">
                <Image
                  key={screenshot.src}
                  src={screenshot.src}
                  alt={screenshot.alt}
                  width={screenshot.width}
                  height={screenshot.height}
                  sizes="(max-width: 760px) 90vw, (max-width: 1400px) 46vw, 650px"
                  className="bits-project-screen"
                />
                <div className="bits-project-toolbar">
                  {hasMultipleScreenshots ? (
                    <div className="bits-screenshot-picker" role="group" aria-label={`${project.title} screenshots`}>
                      {project.screenshots.map((shot, index) => <button key={shot.src} type="button" aria-pressed={index === screenshotIndex}
                        onClick={() => setScreenshotIndex(index)}>{shot.caption}<span aria-hidden="true">{index === screenshotIndex ? "●" : "○"}</span></button>)}
                    </div>
                  ) : <p className="bits-screenshot-caption">{screenshot.caption}</p>}
                  {previewButton}
                </div>
              </div>
            ) : (
              <>
                {project.screenshots.map((screenshot, index) => (
                  <figure
                    className={`work-phone${index === 1 ? " work-phone--schedule" : ""}`}
                    key={screenshot.src}
                  >
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      width={screenshot.width}
                      height={screenshot.height}
                      sizes="(max-width: 640px) 42vw, 235px"
                    />
                    <figcaption>{screenshot.caption}</figcaption>
                  </figure>
                ))}
                {previewButton}
              </>
            )}
          </div>
          <details className="work-disclosure work-featured-details">
            <summary>Project details<span className="work-disclosure-arrow" aria-hidden="true" /></summary>
            <div className="work-disclosure-content">
              <div>
                {project.role && <p className="work-role"><span className="work-project-type">My role</span>{project.role}</p>}
                <ul className="work-points">
                  {project.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
              <div>
                <p className="work-project-type">Tech stack</p>
                <ul className="work-stack" aria-label="Technologies used">
                  {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              </div>
            </div>
          </details>
        </article>

        {waveKey > 0 && (
          <svg
            key={waveKey}
            className="work-wave"
            viewBox="0 0 200 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <path
              className="work-wave-body"
              d="M0 0 H157 C186 16 140 31 164 50 C189 69 143 85 166 100 H0 Z"
            />
            <path
              className="work-wave-edge"
              d="M157 0 C186 16 140 31 164 50 C189 69 143 85 166 100"
            />
          </svg>
        )}
      </SpotlightCard>
      <dialog className="bits-project-dialog" ref={dialogRef} aria-labelledby="project-preview-title"
        onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}
        onKeyDown={(event) => {
          if (hasMultipleScreenshots && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
            event.preventDefault();
            const direction = event.key === "ArrowRight" ? 1 : -1;
            setScreenshotIndex(index => (index + direction + project.screenshots.length) % project.screenshots.length);
          }
        }}>
        <div className="bits-dialog-header"><div><p>{project.category}</p><h3 id="project-preview-title">{project.title}</h3></div>
          <button className="bits-dialog-close" type="button" aria-label="Close project preview" onClick={() => dialogRef.current?.close()}>×</button>
        </div>
        <div className="bits-dialog-stage"><Image key={screenshot.src} src={screenshot.src} alt={screenshot.alt}
          width={screenshot.width} height={screenshot.height} sizes="(max-width: 760px) 95vw, 1100px" className="bits-lightbox-image" /></div>
        <div className="bits-dialog-footer">
          {hasMultipleScreenshots && <button type="button" aria-label="Previous screenshot"
            onClick={() => setScreenshotIndex(index => (index - 1 + project.screenshots.length) % project.screenshots.length)}>←</button>}
          <p aria-live="polite">{screenshot.caption}{hasMultipleScreenshots && <span>{screenshotIndex + 1} / {project.screenshots.length}</span>}</p>
          {hasMultipleScreenshots && <button type="button" aria-label="Next screenshot"
            onClick={() => setScreenshotIndex(index => (index + 1) % project.screenshots.length)}>→</button>}
        </div>
      </dialog>
    </div>
  );
}

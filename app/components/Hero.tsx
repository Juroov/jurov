import Image from "next/image";
import KnowMore from "./KnowMore";
import { crescentsLab } from "./project-data";
import BlurText from "./react-bits/BlurText";
import RotatingText from "./react-bits/RotatingText";
import Magnet from "./react-bits/Magnet";
import AnimatedContent from "./react-bits/AnimatedContent";
import TiltedCard from "./react-bits/TiltedCard";

const [crescentsLabPreview] = crescentsLab.screenshots;

export default function Hero() {
  return (
    <section id="hero" className="bits-hero" aria-labelledby="hero-heading">
      <div className="bits-hero-grid" aria-hidden="true" />
      <div className="bits-hero-inner">
        <div className="bits-hero-copy">
          <AnimatedContent distance={12}>
            <p className="bits-hero-name">Lorrenz A. Amarille</p>
          </AnimatedContent>
          <h1 id="hero-heading">
            <BlurText text="Think Bigger." className="bits-hero-line bits-hero-line--first" trigger="load" direction="bottom" delay={90} stepDuration={0.35} blur={5} />
            <BlurText text="Build Better." className="bits-hero-line bits-hero-line--second" trigger="load" direction="bottom" delay={110} stepDuration={0.35} blur={5} />
          </h1>
          <AnimatedContent delay={0.15}>
            <div className="bits-hero-role">A little design. A lot of
              <RotatingText texts={["frontend craft.", "curiosity.", "problem solving."]}
                rotationInterval={3800} mainClassName="bits-rotating-text" staggerDuration={0.025} splitBy="words" />
            </div>
            <p className="bits-hero-description">Frontend developer, UI/UX designer, and Computer Engineering student building websites and apps.</p>
            <div className="bits-hero-actions">
              <Magnet padding={18} magnetStrength={5} maxOffset={7}>
                <a className="bits-button bits-button--primary" href="#projects">View work <span aria-hidden="true">↗</span></a>
              </Magnet>
              <a className="bits-text-link" href="#contact">Let&apos;s talk <span aria-hidden="true">↗</span></a>
            </div>
            <KnowMore />
          </AnimatedContent>
        </div>
        <AnimatedContent className="bits-stage" delay={0.2}>
          <TiltedCard
            className="bits-stage-tilt"
            containerHeight="auto"
            imageHeight="auto"
            imageWidth="100%"
            rotateAmplitude={7}
            scaleOnHover={1.015}
            glare={0.12}
            shadow={0.2}
            gyroscope={false}
            intro={false}
            showTooltip={false}
            radius={20}
          >
            <a
              className="bits-stage-card"
              href={crescentsLab.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit the ${crescentsLab.title} website (opens in a new tab)`}
            >
              <Image
                className="bits-stage-preview"
                src={crescentsLabPreview.src}
                alt={crescentsLabPreview.alt}
                width={crescentsLabPreview.width}
                height={crescentsLabPreview.height}
                sizes="(max-width: 528px) calc(100vw - 48px), (max-width: 950px) 480px, (max-width: 1100px) 40vw, 525px"
                loading="eager"
              />
              <div className="bits-stage-caption">
                <div>
                  <small>A RECENT BUILD</small>
                  <strong>{crescentsLab.title}</strong>
                </div>
                <span className="bits-stage-arrow" aria-hidden="true">↗</span>
              </div>
            </a>
          </TiltedCard>
        </AnimatedContent>
      </div>
      <div className="bits-hero-bottom"><span>Bulacan, Philippines</span><a href="#projects">PROJECTS <span aria-hidden="true">↓</span></a><span>Design + Code</span></div>
    </section>
  );
}

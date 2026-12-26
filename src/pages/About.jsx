import {
  Target,
  Eye,
  CheckCircle2,
  MapPin,
  Compass,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import ProgrammeCard from '../components/ProgrammeCard.jsx';
import BgImage from '../components/BgImage.jsx';
import {
  site,
  preamble,
  vision,
  mission,
  coreValues,
  objectives,
} from '../data/site.js';
import { programmes } from '../data/programmes.js';
import { getIcon } from '../utils/icons.js';

export default function About() {
  return (
    <>
      <PageHeader
        title="About CHIMA"
        subtitle="Chipukizi wa Mazingira – young shoots of the environment"
      />

      {/* BACKGROUND & PROFILE – Blended Image + Glass Profile */}
      <section className="section about-blend-hero">
        <BgImage src="/images/backgrounds/about" />
        <div className="home-blend-overlay" aria-hidden="true" />
        <div className="blend-orb blend-orb-emerald" aria-hidden="true" />
        <div className="blend-orb blend-orb-gold" aria-hidden="true" />

        <div className="container two-col relative-z">
          <Reveal variant="left" className="about-story">
            <span className="eyebrow light">Background</span>
            <h2 className="display-mix light">
              Why CHIMA <em>exists</em>
            </h2>
            {preamble.map((p, idx) => (
              <p
                key={idx}
                className={idx === 0 ? 'editorial-lead' : 'editorial-body'}
              >
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal
            variant="right"
            delay={100}
            className="profile-box profile-box-glass"
          >
            <div className="profile-box-head">
              <span className="icon-badge">
                <Compass size={22} />
              </span>
              <h3 className="display-mix-sm">Organisational profile</h3>
            </div>

            <dl>
              <dt>Name</dt>
              <dd>
                {site.name} ({site.short})
              </dd>

              <dt>Legal status</dt>
              <dd>{site.legalStatus}</dd>

              <dt>Area of operation</dt>
              <dd>
                {site.areaOfOperation}, with possible expansion to other regions
                approved by the General Assembly
              </dd>

              <dt>Registered office</dt>
              <dd className="profile-location">
                <MapPin size={15} /> {site.headquarters} (headquarters)
              </dd>

              <dt>Financial year</dt>
              <dd>{site.financialYear}</dd>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="section section-sand about-mv-section">
        <div className="container grid-2">
          <Reveal variant="left" className="mv-card mv-card-glass">
            <span className="icon-badge">
              <Eye size={24} />
            </span>
            <h3 className="display-mix-sm">Vision</h3>
            <p>{vision}</p>
          </Reveal>

          <Reveal variant="right" className="mv-card mv-card-glass" delay={120}>
            <span className="icon-badge">
              <Target size={24} />
            </span>
            <h3 className="display-mix-sm">Mission</h3>
            <p>{mission}</p>
          </Reveal>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="section values-blend-section">
        <div className="blend-orb blend-orb-teal" aria-hidden="true" />
        <div className="container relative-z">
          <SectionHeading
            eyebrow="Core Values"
            title="What guides us"
            text="Principles that anchor every project, partnership and community engagement."
          />

          <div className="values-grid">
            {coreValues.map((v, i) => {
              const Icon = getIcon(v.icon);
              return (
                <Reveal
                  key={v.title}
                  delay={i * 70}
                  variant="zoom"
                  className="value-card value-card-blend"
                >
                  <span className="icon-badge">
                    <Icon size={24} />
                  </span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* OBJECTIVES */}
      <section className="section section-cream about-objectives-section">
        <div className="container narrow">
          <SectionHeading
            eyebrow="Objectives"
            title="Our objectives"
            text="As set out in Article VI of the CHIMA Constitution."
          />

          <ol className="objective-list objective-list-blend">
            {objectives.map((o, i) => (
              <Reveal
                as="li"
                key={o.no}
                variant="up"
                delay={i * 55}
                className="objective-item"
              >
                <span className="objective-check">
                  <CheckCircle2 size={22} aria-hidden="true" />
                </span>
                <div>
                  <strong>{o.no}</strong> {o.text}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* AREAS OF INTERVENTION – Blended Image CTA Band */}
      <section className="section about-blend-footer">
        <BgImage src="/images/backgrounds/cta" />
        <div className="home-blend-overlay" aria-hidden="true" />
        <div className="blend-orb blend-orb-emerald" aria-hidden="true" />

        <div className="container relative-z">
          <SectionHeading
            eyebrow="Areas of Intervention"
            title="How our objectives translate into action"
            text="From sustainable mineral mining with Madinix to climate-smart agriculture and youth innovation."
          />

          <div className="grid-3">
            {programmes.slice(0, 6).map((p, i) => (
              <Reveal key={p.id} delay={i * 75}>
                <ProgrammeCard programme={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Target,
  Eye,
  MapPin,
  Building2,
  ShieldCheck,
  Sparkles,
  Leaf,
} from 'lucide-react';
import Photo from '../components/Photo.jsx';
import BgImage from '../components/BgImage.jsx';
import Hero from '../components/Hero.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import ProgrammeCard from '../components/ProgrammeCard.jsx';
import ArticleCard from '../components/ArticleCard.jsx';
import { programmes } from '../data/programmes.js';
import { sortedArticles } from '../data/articles.js';
import { site, preamble, mission, vision } from '../data/site.js';
import { getIcon } from '../utils/icons.js';

export default function Home() {
  const featured = programmes.slice(0, 3); // Madinix first
  const focusAreas = programmes.filter((p) => p.source === 'constitution').slice(0, 8);
  const latest = sortedArticles().slice(0, 3);

  return (
    <>
      <Hero />

      {/* WHO WE ARE – Blended Landscape Image + Mesh Gradient */}
      <section className="section home-blend-hero" id="who-we-are">
        <BgImage src="/images/backgrounds/about" />
        <div className="home-blend-overlay" aria-hidden="true" />
        <div className="blend-orb blend-orb-emerald" aria-hidden="true" />
        <div className="blend-orb blend-orb-gold" aria-hidden="true" />

        <div className="container two-col relative-z">
          <Reveal variant="left" className="about-image-frame">
            <Photo
              src="/images/backgrounds/about"
              alt="Green restoration landscape in the drylands"
              loading="lazy"
            />
            <div className="about-image-glow" aria-hidden="true" />
            <div className="about-float-stat">
              <Sparkles size={18} />
              <div>
                <strong>Youth-Led</strong>
                <span>Grassroots Climate Action</span>
              </div>
            </div>
          </Reveal>

          <Reveal variant="right" delay={100} className="home-who-copy">
            <span className="eyebrow light">Who We Are</span>
            <h2 className="display-mix light">
              A youth-driven voice for the <em>environment</em>
            </h2>
            <p className="editorial-lead">{preamble[0]}</p>
            <p className="editorial-body">{preamble[1]}</p>

            <ul className="glass-facts">
              <li>
                <Building2 size={18} />
                <span>{site.legalStatus}</span>
              </li>
              <li>
                <MapPin size={18} />
                <span>
                  <strong>Headquarters:</strong> {site.headquarters}
                </span>
              </li>
              <li>
                <ShieldCheck size={18} />
                <span>
                  Guided by Articles 10, 42, 69 and 174 of the Constitution of
                  Kenya
                </span>
              </li>
            </ul>

            <Link to="/about" className="btn btn-gold btn-animated">
              About CHIMA <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* MISSION & VISION – Soft Sand Mesh */}
      <section className="section section-sand home-mv-section">
        <div className="container grid-2">
          <Reveal variant="left" className="mv-card mv-card-glass">
            <span className="icon-badge">
              <Target size={24} />
            </span>
            <h3 className="display-mix-sm">Our Mission</h3>
            <p>{mission}</p>
          </Reveal>

          <Reveal variant="right" className="mv-card mv-card-glass" delay={120}>
            <span className="icon-badge">
              <Eye size={24} />
            </span>
            <h3 className="display-mix-sm">Our Vision</h3>
            <p>{vision}</p>
          </Reveal>
        </div>
      </section>

      {/* KEY AREAS OF FOCUS */}
      <section className="section focus-blend-section">
        <div className="blend-orb blend-orb-teal" aria-hidden="true" />
        <div className="container relative-z">
          <SectionHeading
            eyebrow="Key Areas of Focus"
            title="Where we work"
            text="Our objectives, set out in Article VI of the Constitution, shape these areas of intervention."
          />

          <div className="focus-grid">
            {focusAreas.map((p, i) => {
              const Icon = getIcon(p.icon);
              return (
                <Reveal
                  key={p.id}
                  variant="zoom"
                  delay={i * 65}
                  className="focus-item focus-item-blend"
                >
                  <span className="icon-badge">
                    <Icon size={24} />
                  </span>
                  <h3>{p.title}</h3>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PROGRAMMES – Madinix first */}
      <section className="section section-cream home-programmes-section">
        <div className="container">
          <SectionHeading
            eyebrow="Programmes & Activities"
            title="Featured programmes"
            text="Practical, community-led initiatives making a measurable difference across Northern Kenya."
          />

          <div className="grid-3">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 100}>
                <ProgrammeCard programme={p} />
              </Reveal>
            ))}
          </div>

          <div className="center-text mt">
            <Link to="/programmes" className="btn btn-primary btn-animated">
              View all programmes <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* LATEST ARTICLES */}
      <section className="section home-articles-section">
        <div className="container">
          <SectionHeading
            eyebrow="Articles & Publications"
            title="Latest articles"
          />
          <div className="grid-3">
            {latest.map((a, i) => (
              <Reveal key={a.id} delay={i * 100}>
                <ArticleCard article={a} />
              </Reveal>
            ))}
          </div>
          <div className="center-text mt">
            <Link to="/articles" className="btn btn-primary btn-animated">
              All articles <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA – Layered Image + Gradient Blend */}
      <section className="cta home-cta">
        <BgImage src="/images/backgrounds/cta" />
        <div className="cta-overlay cta-blend-overlay" />
        <div className="container center-text cta-content">
          <Reveal>
            <span className="eyebrow light">Be Part of the Movement</span>
            <h2 className="display-mix light">
              Join the <em>young shoots</em> of change
            </h2>
            <p>
              Membership is open to residents of Northern Kenya and the Upper
              Eastern Region, with priority for youth, women and pastoralist
              communities.
            </p>
            <div className="hero-actions center">
              <Link to="/register" className="btn btn-gold btn-animated">
                Get Involved
              </Link>
              <Link to="/donate" className="btn btn-outline-light btn-animated">
                Donate
              </Link>
              <Link to="/contact" className="btn btn-outline-light btn-animated">
                Contact Us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
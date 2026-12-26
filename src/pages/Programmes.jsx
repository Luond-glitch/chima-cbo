import PageHeader from '../components/PageHeader.jsx';
import ProgrammeCard from '../components/ProgrammeCard.jsx';
import Reveal from '../components/Reveal.jsx';
import { programmes } from '../data/programmes.js';

export default function Programmes() {
  return (
    <>
      <PageHeader
        title="Our Programmes"
        subtitle="Real-world initiatives creating healthier communities, stronger livelihoods, and a greener future."
      />

      <section className="programmes-showcase">
        {/* Ambient gradient orbs for color blending */}
        <div className="orb orb-emerald" aria-hidden="true" />
        <div className="orb orb-teal" aria-hidden="true" />
        <div className="orb orb-amber" aria-hidden="true" />

        <div className="container relative-z">
          <div className="programmes-intro">
            <span className="programme-pill">What We Do</span>
            <h2 className="programmes-heading">
              Action that moves communities forward
            </h2>
            <p className="programmes-lead">
              From sustainable mining to climate-smart farming, our programmes are
              built to solve real problems on the ground and spark long-term
              resilience.
            </p>
          </div>

          <div className="grid-3 programmes-grid">
            {programmes.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 90}>
                <ProgrammeCard programme={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
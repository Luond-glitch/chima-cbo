import PageHeader from '../components/PageHeader.jsx';
import MemberCard from '../components/MemberCard.jsx';
import { leadership, governingBodies } from '../data/leadership.js';

export default function Leadership() {
  return (
    <>
      <PageHeader
        title="Leadership & Governance"
        subtitle="Meet the minds steering CHIMA toward a greener, more resilient Northern Kenya."
      />

      <section className="leadership-showcase">
        <div className="leadership-orb orb-emerald" aria-hidden="true" />
        <div className="leadership-orb orb-teal" aria-hidden="true" />
        <div className="leadership-orb orb-gold" aria-hidden="true" />

        <div className="container leadership-container">
          <div className="leadership-intro">
            <span className="leadership-pill">Governance Structure</span>
            <h2 className="leadership-heading">
              Driven by youth, guided by the Constitution
            </h2>
            <p className="leadership-lead">
              The General Assembly is the supreme organ of CHIMA. The Executive
              Committee, made up of seven dedicated office bearers, manages
              day-to-day affairs. Scroll inside any card to read each member’s
              full biography and responsibilities.
            </p>
          </div>

          <div className="governance-banner-grid">
            {governingBodies.map((body) => (
              <div key={body.id} className="governance-pill-card">
                <strong>{body.name}</strong>
                <span>{body.position}</span>
                <p>{body.biography}</p>
              </div>
            ))}
          </div>

          <div className="leadership-cards-grid">
            {leadership.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
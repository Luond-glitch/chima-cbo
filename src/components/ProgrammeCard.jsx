import React from 'react';
import { Link } from 'react-router-dom';

export default function ProgrammeCard({ programme }) {
  const isExternal = Boolean(programme.externalUrl);
  const linkLabel =
    programme.slug === 'madinix' ? 'Explore Madinix' : 'Learn More';

  return (
    <article className="programme-card">
      <div className="programme-card-media">
        <img
          src={programme.image}
          alt={programme.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = '/images/programmes/programme-1.svg';
          }}
        />
        {programme.source === 'proposed' && (
          <span className="programme-badge">New Initiative</span>
        )}
      </div>

      <div className="programme-card-body">
        <h3 className="programme-card-title">{programme.title}</h3>
        <p className="programme-card-summary">{programme.summary}</p>

        {isExternal ? (
          <a
            href={programme.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="programme-card-link"
          >
            {linkLabel}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        ) : (
          <Link to="/get-involved" className="programme-card-link">
            {linkLabel}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                d="M5 12h14M13 6l6 6-6 6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        )}
      </div>
    </article>
  );
}
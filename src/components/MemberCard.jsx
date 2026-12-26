import React from 'react';

export default function MemberCard({ member }) {
  return (
    <article className="leader-grid-card">
      <div className="leader-card-photo-wrap">
        <img
          src={member.image || '/images/leadership/placeholder.svg'}
          alt={member.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = '/images/leadership/placeholder.svg';
          }}
        />
      </div>

      <div className="leader-card-header">
        <h3>{member.name}</h3>
        <span className="leader-role">{member.position}</span>
      </div>

      <div className="leader-card-scroll">
        <p className="leader-bio">{member.biography}</p>

        {member.duties?.length > 0 && (
          <div className="leader-duties">
            <h4>Key Responsibilities</h4>
            <ul className="check-list">
              {member.duties.map((duty, idx) => (
                <li key={idx}>{duty}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
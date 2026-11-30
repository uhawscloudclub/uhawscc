import { useRef, useState } from 'react';
import PixelIcon from '@/components/PixelIcon';
import { unlockBadge } from '@/lib/badges';
import { OFFICERS, type Officer } from '@/data/team';

/**
 * An officer card that flips between the profile (front) and "player stats"
 * (back). Only the visible face is rendered, so screen readers and keyboard
 * focus never reach hidden content; the flip itself is a short CSS squash
 * that is skipped for reduced motion.
 */
const OfficerCard = ({ member, lazy, onFlip }: { member: Officer; lazy: boolean; onFlip: (name: string) => void }) => {
  const [flips, setFlips] = useState(0);
  const flipped = flips % 2 === 1;
  const statsId = `stats-${member.name.toLowerCase().replace(/[^a-z]+/g, '-')}`;
  return (
    <li className="px-panel px-officer">
      <div key={flips} className={`${flips ? 'px-flip-in ' : ''}flex flex-col h-full p-5`}>
        {!flipped ? (
          <div className="flex items-center gap-5">
            <img
              src={member.image}
              alt={member.name}
              width={80}
              height={80}
              loading={lazy ? 'lazy' : undefined}
              className="px-avatar w-20 h-20 object-cover shrink-0"
            />
            <div className="min-w-0">
              <p className="font-bold text-foreground leading-snug">{member.name}</p>
              <p className="text-sm text-muted-foreground mt-0.5 leading-snug">{member.role}</p>
              {member.linkedinUrl && (
                <a
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${member.name}'s LinkedIn profile`}
                  className="px-link text-sm"
                >
                  LinkedIn
                  <PixelIcon name="external" size={12} />
                </a>
              )}
            </div>
          </div>
        ) : (
          <dl id={statsId} className="text-sm leading-relaxed space-y-2">
            <div>
              <dt className="px-stat-label">Player</dt>
              <dd className="font-bold text-foreground">{member.name}</dd>
            </div>
            <div>
              <dt className="px-stat-label">Main quest</dt>
              <dd className="text-muted-foreground">{member.does}</dd>
            </div>
            <div>
              <dt className="px-stat-label">Off the clock</dt>
              <dd className="text-muted-foreground">{member.offTheClock}</dd>
            </div>
            {member.favoriteService && (
              <div>
                <dt className="px-stat-label">Favorite AWS service</dt>
                <dd className="text-foreground">{member.favoriteService}</dd>
              </div>
            )}
          </dl>
        )}
        <button
          type="button"
          onClick={() => {
            setFlips((n) => n + 1);
            onFlip(member.name);
          }}
          aria-expanded={flipped}
          aria-controls={flipped ? statsId : undefined}
          className="px-link text-sm mt-auto pt-3 self-start"
        >
          <PixelIcon name={flipped ? 'arrowLeft' : 'arrowRight'} size={14} />
          {flipped ? 'Back to profile' : `${member.name.split(' ')[0]}'s player stats`}
        </button>
      </div>
    </li>
  );
};

/**
 * The officer flip cards. Flipping every card unlocks the Card Collector badge.
 */
const OfficerCards = () => {
  const flippedRef = useRef(new Set<string>());
  const onFlip = (name: string) => {
    flippedRef.current.add(name);
    if (flippedRef.current.size === OFFICERS.length) unlockBadge('card-collector');
  };
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {OFFICERS.map((member, i) => (
        <OfficerCard key={member.name} member={member} lazy={i >= 3} onFlip={onFlip} />
      ))}
    </ul>
  );
};

export default OfficerCards;

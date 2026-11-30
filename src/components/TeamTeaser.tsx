import { Link } from 'react-router-dom';
import PixelIcon from '@/components/PixelIcon';
import { ADVISORS, OFFICERS } from '@/data/team';

/**
 * On /community: a row of officer headshots and a "Meet the team" button to
 * /team, where the full officer cards and faculty advisors live. Keeps the
 * #team anchor so older /community#team links still land here.
 */
const TeamTeaser = () => (
  <section id="team" aria-labelledby="team-heading" className="relative border-t border-border py-16 scroll-mt-20">
    <div className="container mx-auto px-6">
      <h2 id="team-heading" className="text-foreground">The people behind the club</h2>
      <p className="text-base text-muted-foreground leading-relaxed mt-3 max-w-[50ch]">
        {OFFICERS.length} student officers and {ADVISORS.length} faculty advisors keep this running.
      </p>
      <ul className="flex flex-wrap gap-3 mt-8" aria-label="Officers">
        {OFFICERS.map((o) => (
          <li key={o.name}>
            <img
              src={o.image}
              alt={o.name}
              title={`${o.name}, ${o.role}`}
              width={64}
              height={64}
              loading="lazy"
              decoding="async"
              className="px-avatar w-16 h-16 object-cover"
            />
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Link to="/team" className="px-button">
          Meet the team
          <PixelIcon name="arrowRight" size={16} />
        </Link>
      </div>
    </div>
  </section>
);

export default TeamTeaser;

import { Link } from 'react-router-dom';
import PixelIcon from '@/components/PixelIcon';

/**
 * On /community: a heading and a "Meet the team" button to /team, where the
 * officer cards live. Keeps the #team anchor so
 * older /community#team links still land here.
 */
const TeamTeaser = () => (
  <section id="team" aria-labelledby="team-heading" className="relative border-t border-border py-16 scroll-mt-20">
    <div className="container mx-auto px-6">
      <h2 id="team-heading" className="text-foreground">The people behind the club</h2>
      <div className="mt-6">
        <Link to="/team" className="px-button">
          Meet the team
          <PixelIcon name="arrowRight" size={16} />
        </Link>
      </div>
    </div>
  </section>
);

export default TeamTeaser;

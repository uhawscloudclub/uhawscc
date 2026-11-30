import { Link } from 'react-router-dom';
import PixelIcon from '@/components/PixelIcon';
import { ORG_PARTNERS, SPONSORS, type Partner } from '@/data/partners';

/**
 * "Sponsors & partners": logo tiles that link to each organization's site,
 * in two groups (company sponsors, student-org partners), plus a
 * "Partner with us" tile that opens the contact form with the partner
 * reason chosen. An empty group is left out; with `hideWhenEmpty` the whole
 * section is left out until there is at least one entry (homepage).
 */
const LogoTile = ({ partner }: { partner: Partner }) => (
  <li>
    <a
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${partner.name} (opens their website in a new tab)`}
      className="px-logo-tile"
    >
      <img src={partner.logo} alt="" loading="lazy" decoding="async" />
    </a>
  </li>
);

const Group = ({ title, intro, partners }: { title: string; intro: string; partners: readonly Partner[] }) =>
  partners.length === 0 ? null : (
    <div className="mt-10">
      <h3 className="font-bold text-foreground text-lg">{title}</h3>
      <p className="text-base text-muted-foreground mt-1">{intro}</p>
      <ul className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-5">
        {partners.map((p) => <LogoTile key={p.name} partner={p} />)}
      </ul>
    </div>
  );

const SponsorsPartners = ({
  sponsors = SPONSORS,
  orgs = ORG_PARTNERS,
  hideWhenEmpty = false,
}: {
  sponsors?: readonly Partner[];
  orgs?: readonly Partner[];
  hideWhenEmpty?: boolean;
}) => {
  const empty = sponsors.length === 0 && orgs.length === 0;
  if (empty && hideWhenEmpty) return null;

  return (
    <section aria-labelledby="partners-heading" className="relative border-t border-border py-16">
      <div className="container mx-auto px-6">
        <h2 id="partners-heading" className="text-foreground">Sponsors &amp; partners</h2>
        <p className="text-base text-muted-foreground leading-relaxed mt-3 max-w-[52ch]">
          {empty
            ? 'We work with companies and student organizations to bring more to UH students. Want to be the first?'
            : 'Thank you to the companies and student organizations who build with us.'}
        </p>

        <Group title="Sponsors" intro="Companies that support what we do." partners={sponsors} />
        <Group title="Student org partners" intro="UH organizations we team up with for events." partners={orgs} />

        <div className="px-panel px-join-card mt-10 max-w-xl">
          <div className="flex items-center gap-3">
            <span className="px-tile tone-chip" aria-hidden="true">
              <PixelIcon name="chat" size={27} />
            </span>
            <h3 className="font-bold text-foreground text-lg leading-snug">Partner with us</h3>
          </div>
          <p className="text-base text-muted-foreground leading-relaxed mt-3">
            Sponsoring an event, speaking at one, or co-hosting with your student org? Tell us what you have in mind.
          </p>
          <div className="mt-auto pt-4">
            <Link to="/contact?intent=partner" className="px-link">
              Get in touch
              <PixelIcon name="arrowRight" size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SponsorsPartners;

import PageLayout from '@/components/PageLayout';
import SkySparkles from '@/components/SkySparkles';
import OfficerCards from '@/components/OfficerCards';

/** /team: the officers as flip cards. Faculty advisors are on /contact. */
const TeamPage = () => (
  <PageLayout>
    <section className="relative overflow-hidden px-sky px-sky-high">
      <SkySparkles />
      <div className="container mx-auto px-6 pt-28 sm:pt-36 pb-12 relative">
        <h1 className="mb-5" style={{ fontSize: 'clamp(3rem, 9vw, 5rem)' }}>
          Meet the team.
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-[50ch]">
          Students who decided to build something instead of waiting for
          someone else to do it.
        </p>
      </div>
    </section>

    <section aria-labelledby="officers-heading" className="relative py-16">
      <div className="container mx-auto px-6">
        <h2 id="officers-heading" className="text-foreground">Fall 2026 Officers</h2>
        <p className="text-sm text-muted-foreground mt-2 mb-8">Tap a card to see their player stats.</p>
        <OfficerCards />
      </div>
    </section>
  </PageLayout>
);

export default TeamPage;

import { ADVISORS } from '@/data/team';

/** Faculty advisors with headshot, title, email and phone. */
const AdvisorList = () => (
  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
    {ADVISORS.map((a) => (
      <li key={a.email} className="flex items-start gap-5">
        <img
          src={a.image}
          alt={a.name}
          width={80}
          height={80}
          loading="lazy"
          decoding="async"
          className="px-avatar w-20 h-20 object-cover shrink-0"
        />
        <div className="min-w-0">
          <p className="font-bold text-foreground leading-snug">{a.name}</p>
          <p className="text-sm text-muted-foreground mt-0.5 leading-snug">Faculty Advisor</p>
          <p className="text-sm text-muted-foreground leading-snug">{a.title}</p>
          <a href={`mailto:${a.email}`} className="px-link text-sm">
            {a.email}
          </a>
          <p className="text-sm text-muted-foreground">
            <a href={`tel:+1${a.phone.replace(/-/g, '')}`} className="underline underline-offset-4">
              {a.phone}
            </a>
          </p>
        </div>
      </li>
    ))}
  </ul>
);

export default AdvisorList;

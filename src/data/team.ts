/**
 * Club officers and faculty advisors, shown on /team (and as a headshot
 * row on /community). Officer bios are condensed from each officer's own
 * intro post; advisor details are from their UH faculty pages.
 */
import perryHeadshot from '@/images/perry-headshot.jpg';
import peddojuHeadshot from '@/images/peddoju-headshot.jpg';
import martinezHeadshot from '@/images/jose-martinez-headshot.jpg';
import hiabHeadshot from '@/images/hiab-headshot.jpg';
import quincyHeadshot from '@/images/quincy-britton-headshot.jpeg';
import ananyaHeadshot from '@/images/ananya.jpg';
import charlesHeadshot from '@/images/charles-headshot.jpg';
import abdulHeadshot from '@/images/abdul-ayinde-alao-headshot.jpg';
import kdiHeadshot from '@/images/kdi-dornelly-headshot.jpg';

export interface Officer {
  name: string;
  role: string;
  image: string;
  /** Their LinkedIn, when we have it; the card hides the link otherwise. */
  linkedinUrl?: string;
  /** What they do for the club, one sentence. */
  does: string;
  /** Off the clock, from their own officer bio. */
  offTheClock: string;
  /** Favorite AWS service, only when they told us. */
  favoriteService?: string;
}

// Bios condensed from each officer's own intro post.
export const OFFICERS: readonly Officer[] = [
  {
    name: 'Perry Takyi', role: 'President & Founder', image: perryHeadshot, linkedinUrl: 'https://www.linkedin.com/in/perry-takyi/',
    does: 'Leads the club, building a community around cloud, AI, cybersecurity, and other emerging tech.',
    offTheClock: 'In the gym, playing sports, drinking matcha, trying new foods, traveling, taking pictures, and listening to music.',
    favoriteService: 'CodePipeline and CodeDeploy',
  },
  {
    name: 'Hiab Negash', role: 'Director of Marketing & Outreach', image: hiabHeadshot, linkedinUrl: 'https://www.linkedin.com/in/hiab-negash/',
    does: 'Runs marketing and outreach for the club.',
    offTheClock: 'Loves comedy movies and will do any physical activity there is. Just a chill guy.',
    favoriteService: 'SQS and Lambda',
  },
  {
    name: 'Quincy Britton', role: 'Director of Events', image: quincyHeadshot, linkedinUrl: 'https://www.linkedin.com/in/quincy-britton-a35508317/',
    does: 'Handles events and logistics, making sure every event comes together the way it was planned.',
    offTheClock: 'Soccer, basketball, the gym, trying something new in the kitchen, and every MCU drop.',
    favoriteService: 'EC2',
  },
  {
    name: 'Ananya Shekhawat', role: 'Director of Operations', image: ananyaHeadshot, linkedinUrl: 'https://www.linkedin.com/in/-ananya-shekhawat/',
    does: 'Keeps everything organized behind the scenes so events and operations run smoothly.',
    offTheClock: 'Reading, watching movies, planning the next road trip, finding new cafes, music, and time outdoors.',
    favoriteService: 'S3',
  },
  {
    name: 'Charles Ezeribe', role: 'Director of Technical Education', image: charlesHeadshot, linkedinUrl: 'https://www.linkedin.com/in/charles-ezeribe/',
    does: 'Builds the workshops and certification content that help members get AWS certified.',
    offTheClock: 'At the gym, on a hike, or learning Japanese to finally watch anime without subtitles.',
    favoriteService: 'Lambda and CloudFormation',
  },
  {
    name: 'Abdul Ayinde Alao', role: 'Director of Content & Media', image: abdulHeadshot, linkedinUrl: 'https://www.linkedin.com/in/abdul-azeez-ayinde/',
    does: 'Creates the club’s content, documents events, and supports marketing.',
    offTheClock: 'Arts and crafts, watching anime, and indulging in sports a bunch.',
    favoriteService: 'RDS and NAT Gateways',
  },
  {
    name: 'Kdi Dornelly', role: 'Treasurer', image: kdiHeadshot, linkedinUrl: 'https://www.linkedin.com/in/kdi-dornelly/',
    does: 'Manages the club’s finances, keeping the budget and spending on track.',
    offTheClock: 'Trying new things, traveling, and most of all, the beach.',
    favoriteService: 'Bedrock',
  },
];

// Faculty advisors, from their UH Computer Information Systems faculty pages.
export const ADVISORS = [
  {
    name: 'Dr. José C. Martínez',
    title: 'Instructional Associate Professor, Computer Information Systems',
    image: martinezHeadshot,
    email: 'jcmartinez34@uh.edu',
    phone: '713-743-6756',
  },
  {
    name: 'Dr. Suresh Peddoju',
    title: 'Instructional Assistant Professor, Computer Information Systems',
    image: peddojuHeadshot,
    email: 'speddoju@central.uh.edu',
    phone: '713-743-3898',
  },
];

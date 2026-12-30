import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Film, Globe } from 'lucide-react';
import { findProject, type Project } from '@/lib/projects';
import { InvitationRoutes, ListingVideo, PageManifest } from './woods-explorers';
import styles from './woods-case-study.module.css';

const media = '/assets/projects/whispering-woods/';
const studies = {
  'whispering-woods-books': {
    part: '01', icon: Globe, subject: 'Publishing website',
    title: <>Whispering<br />Woods <span>Books</span></>, action: 'Visit the website',
    chapters: ['Origins', 'Invitations', 'Architecture', 'Production'],
  },
  'pip-reader': {
    part: '02', icon: BookOpen, subject: 'Interactive book',
    title: <>Pip <span>Reader</span></>, action: 'Open the book',
    chapters: ['Page manifest', 'Page turns', 'Sound & layout', 'Integration'],
  },
  'pip-capture': {
    part: '03', icon: Film, subject: 'Capture & rendering',
    title: <>Pip <span>Capture</span></>, action: 'View on GitHub',
    chapters: ['Recording', 'Render pipeline', 'Delivery PDFs', 'Verification'],
  },
} as const;

type Slug = keyof typeof studies;
const slugs = Object.keys(studies) as Slug[];

function HeroMedia({ slug }: { slug: Slug }) {
  if (slug === 'pip-capture') return <ListingVideo />;
  const reader = slug === 'pip-reader';
  return (
    <figure>
      <div className={styles.frame}>
        {reader ? (
          <video controls playsInline muted preload="none" width={1728} height={1080}
            aria-label="Page turns from the cover to Pip’s first animated story spreads"
            poster={media + 'reader-preview.jpg'} src={media + 'reader-preview.mp4'} />
        ) : (
          <Image src={media + 'homepage.jpg'} width={1424} height={730} unoptimized
            alt="The Whispering Woods homepage, framed by lanterns and an illustration of Pip in flight" />
        )}
      </div>
      <figcaption>{reader
        ? 'Website preview · 8 seconds · Watch the cover open and the first scenes unfold.'
        : 'The publishing homepage · An invitation to watch Pip before opening the book.'}</figcaption>
    </figure>
  );
}

function Heading({ label, title }: { label: string; title: string }) {
  return <div><p className={styles.label}>{label}</p><h2>{title}</h2></div>;
}

function Decisions({ titles, project }: { titles: string[]; project: Project }) {
  return (
    <dl className={styles.notes}>
      {titles.map((title, i) => <div key={title}><dt>{title}</dt><dd>{project.decisions[i]}</dd></div>)}
    </dl>
  );
}

function Flow({ title, steps }: { title: string; steps: [string, string, string][] }) {
  return (
    <figure className={styles.panel}>
      <figcaption className={styles.label}>{title}</figcaption>
      <ol className={styles.flow}>
        {steps.map(([name, path, detail], index) => (
          <li key={name}>
            {index > 0 && <ArrowRight size={20} aria-hidden />}
            <strong>{name}</strong><code>{path}</code><p>{detail}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function Publishing({ project }: { project: Project }) {
  return (
    <>
      <section id="chapter-1" className={styles.scene}>
        <div>
          <Heading label="01 / Origins" title="Meet Pip in the moonlight." />
          <p>{project.problem}</p>
          <p>The homepage introduces her in flight. Farther down, the book opens on a glowing map. A family can try the scene, see the words beside it and read how Harper and I made the story.</p>
        </div>
        <figure>
          <div className={styles.frame}>
            <video controls playsInline muted preload="none" width={1080} height={1080}
              poster={media + 'flight.jpg'} src={media + 'flight.mp4'} aria-label="Pip flies through a tunnel of glowing mushrooms" />
          </div>
          <figcaption>The original forest scene from the publishing homepage.</figcaption>
        </figure>
        <Decisions project={project} titles={['Art direction', 'Replay', 'Keyboard & motion']} />
      </section>

      <section id="chapter-2">
        <div className={styles.split}>
          <Heading label="02 / Invitations" title="Different ways into the woods." />
          <div>
            <p>Someone discovering Pip on the homepage sees “Read Pip Free.” A family opening an Etsy delivery PDF already has the book. I kept the form consistent and changed the welcome to match how they arrived.</p>
            <p>The general route sets the source to website. The dynamic route accepts Etsy, Gumroad, Ko-fi and Other. Unknown platform names return a 404. Choose a source below to trace the handoff.</p>
          </div>
        </div>
        <InvitationRoutes />
        <div className={styles.columns}>
          <div><h3>Keep the key on the server</h3><p>The form sends a first name, email, platform and age band to <code>/api/subscribe</code>. The Next.js route makes the MailerLite request using a server-side key.</p></div>
          <div><h3>Keep the book available</h3><p>{project.limitations} Families can also open the reader directly.</p></div>
        </div>
      </section>

      <section id="chapter-3">
        <div className={styles.split}>
          <Heading label="03 / Architecture" title="One address for two applications." />
          <div><p>{project.architecture}</p><p>The important detail was the second request. Opening the reader returned the page shell, but the browser also needed a route for every image, video and sound.</p></div>
        </div>
        <Flow title="A browser request on www.whisperingwoodsbooks.com" steps={[
          ['Publishing site', 'whisperingwoodsbooks-site', 'The homepage and founders pages run here. The form continues to /pip.'],
          ['Next.js rewrites', '/pip · /pip/:path* · /books/:path*', 'BOOK_ENGINE_URL selects the reader origin. The site forwards these paths without changing the public URL.'],
          ['Book application', 'pip-book.vercel.app', 'The reader resolves the book slug and serves its media. A production asset prefix points Next.js chunks back to this origin.'],
        ]} />
        <p className={styles.note}>The website runs Next.js 14 and the reader runs Next.js 15. Independent releases let me change the publishing layout without rebuilding the book. Both applications still have to agree on paths and the location of the reader’s scripts.</p>
      </section>
      <Results project={project} label="04 / Production" title="Following the public route." />
    </>
  );
}

function Reader({ project }: { project: Project }) {
  return (
    <>
      <section id="chapter-1">
        <div className={styles.split}>
          <Heading label="01 / Page manifest" title="Twenty-eight pages, read in pairs." />
          <div>
            <p>{project.problem}</p>
            <p>The Next.js route looks up the book by slug. Its TypeScript manifest starts with a looping cover, then a dedication and credits. Twelve story spreads each pair a JPG with a non-looping MP4. A still back cover completes the sequence.</p>
          </div>
        </div>
        <PageManifest />
        <p className={styles.note}>The manifest separates reading order from filenames. Page 4 uses the third image because the first two images are front matter. Page 5 uses the first story animation because the cover has its own file.</p>
      </section>
      <section id="chapter-2">
        <Heading label="02 / Page turns" title="Keeping the illustration with its story." />
        <figure className={styles.spread}>
          <div className={styles.frame}>
            <Image src={media + 'first-spread.jpg'} alt="Pages four and five. Pip discovers a glowing map beneath a mushroom, with the narration on the left and the scene on the right." width={1368} height={684} unoptimized />
          </div>
          <figcaption>Story spread 01 · On the left the words stay still. On the right Pip unrolls the map.</figcaption>
        </figure>
        <Decisions project={project} titles={['Bind the leaves', 'Move the spine', 'Sync the video']} />
        <Flow title="Turning from the map to the second spread" steps={[
          ['Before the turn', 'Pages 4–5', 'The first paragraph faces the glowing map. Its video is at index 4.'],
          ['The flip event', 'Index 5', 'The new left page is page 6. The playback window covers indices 4, 5 and 6.'],
          ['After the turn', 'Pages 6–7', 'The second video starts at index 6. The previous video is still inside the window and can also restart offscreen.'],
        ]} />
        <p className={styles.note}>That small window handles the facing page without measuring visibility on every animation frame. It can also play a neighboring clip that the family can no longer see.</p>
      </section>

      <section id="chapter-3">
        <Heading label="03 / Sound & layout" title="What changes between readings?" />
        <div className={styles.columns}>
          <div><h3>Sound follows the binding</h3><p>A turn to or from a cover plays the book-opening cue. Other turns use the lighter page sound. The story videos stay muted. The Sound control saves its choice in <code>localStorage</code> under <code>pip-muted</code>.</p></div>
          <div><h3>The spread stays together</h3><p>The book fits a 2:1 spread inside 95% of the viewport width and 95% of its dynamic height, capped at 2400 pixels wide. I kept the two-page orientation even on a phone.</p></div>
          <div><h3>Loading ahead</h3><p>Next Image prioritizes stills within the first four page slots. The video elements request automatic preloading. Pausing distant clips limits playback, but it does not guarantee that the browser skips downloading them.</p></div>
          <div><h3>Reading controls</h3><p>Home and Sound have focus indicators and accessible names. Sound also exposes its pressed state. The back cover reveals a restart button. {project.limitations}</p></div>
        </div>
      </section>
      <section id="chapter-4" className={styles.split}>
        <Heading label="04 / Integration" title="From the invitation to the first turn." />
        <div><p>{project.architecture}</p><p>{project.outcome}</p><p>{project.verification}</p></div>
      </section>
    </>
  );
}

function Capture({ project }: { project: Project }) {
  return (
    <>
      <section id="chapter-1">
        <div className={styles.split}>
          <Heading label="01 / Recording" title="Let the book turn its own pages." />
          <div><p>{project.problem}</p><p>{project.architecture}</p></div>
        </div>
        <Decisions project={project} titles={['Frame the take', 'Check readiness', 'Set the pace']} />
        <Flow title="One take in capture.js" steps={[
          ['Open the cover', '2.0 s', 'Wait for the opening scene, then check the page-flip instance.'],
          ['Repeat 13 times', '1.0 s + 1.5 s', 'Call window.__pip.flipNext(), allow the curl to finish and hold the new spread.'],
          ['Close the context', '0.8 s', 'Leave the final spread on screen briefly before Playwright finishes writing the WebM.'],
        ]} />
        <p className={styles.note}>The scheduled waits total 35.3 seconds. The recording also includes navigation and startup time. A separate diagnostic, <code>probe.js</code>, helps locate the page-flip engine when the integration changes.</p>
      </section>
      <section id="chapter-2">
        <div className={styles.split}>
          <Heading label="02 / Render pipeline" title="Fitting a recording into a laptop." />
          <div><p>I wanted to change the frame or the timing of a badge without recording the whole book again. I separated the browser take, the artwork and the final composition.</p><p>The frame’s transparent opening begins at pixel (220, 352). The original overlay started farther up and left, cutting off the edges. I measured the opening and fitted the recording to it with even video dimensions.</p></div>
        </div>
        <Flow title="From source files to a silent listing" steps={[
          ['Draw the artwork', 'gen_gallery.py', 'Pillow and NumPy create a 1200 × 900 frame and four transparent badges. The laptop screen is a cutout.'],
          ['Place the footage', 'build.sh · pass 1', 'FFmpeg scales the WebM to 762 × 476 and compresses the timeline to 75% of its original length. The frame sits over the recording.'],
          ['Time the badges', 'build.sh · pass 2', 'Four half-second fades begin at 8, 9, 10 and 11 seconds. FFmpeg writes a silent H.264 MP4. ffprobe reports size and duration.'],
        ]} />
        <p className={styles.note}>{project.limitations} The publishing homepage uses a separate 8.22-second reader preview with no laptop frame.</p>
      </section>
      <section id="chapter-3">
        <div className={styles.split}>
          <Heading label="03 / Delivery PDFs" title="Getting a buyer back to the story." />
          <div><p>The video shows what the book feels like. The buyer still needs a way to open it. A second Python script, <code>make_delivery.py</code>, uses ReportLab to draw a branded PDF for each storefront and embed a clickable invitation.</p>
          <p>Each link carries its source in the path. The publishing site reads that value, shows the founders invitation and continues to the same book.</p></div>
        </div>
        <div className={styles.deliveries}>
          {['etsy', 'gumroad', 'kofi'].map((store, i) => (
            <a href={'https://www.whisperingwoodsbooks.com/founders/' + store} key={store} target="_blank" rel="noreferrer">
              <strong>{['Etsy', 'Gumroad', 'Ko-fi'][i]} invitation <ArrowUpRight size={16} aria-hidden /></strong>
              <code>whispering-woods-access-{store}.pdf</code>
              <span>/founders/{store}</span>
            </a>
          ))}
        </div>
      </section>
      <Results project={project} label="04 / Verification" title="Checking the take and the handoff." />
    </>
  );
}

function Results({ project, label, title }: { project: Project; label: string; title: string }) {
  return (
    <section id="chapter-4" className={styles.split}>
      <Heading label={label} title={title} />
      <div><p>{project.outcome}</p><p>{project.verification}</p></div>
    </section>
  );
}

export function WoodsCaseStudy({ slug, project }: { slug: Slug; project: Project }) {
  const study = studies[slug];
  return (
    <article className={styles.study}>
      <Link className={styles.link} href="/projects"><ArrowLeft size={16} aria-hidden /> All projects</Link>
      <header className={styles.hero}>
        <div>
          <p className={styles.label}>Whispering Woods · {study.part} / 03</p>
          <h1>{study.title}</h1>
          <p className={styles.lead}>{project.overview}</p>
          <p>{project.role}</p>
          <div className={styles.actions}>
            <a className={styles.primary} href={project.demo} target="_blank" rel="noreferrer">
              {study.action} <ArrowUpRight size={16} aria-hidden />
            </a>
            <a href="#related" className={styles.link}>Related projects <ArrowRight size={16} aria-hidden /></a>
          </div>
        </div>
        <HeroMedia slug={slug} />
      </header>
      <nav className={styles.chapters} aria-label="Case study sections">
        {study.chapters.map((title, index) => <a href={'#chapter-' + (index + 1)} key={title}><span>0{index + 1}</span> {title}</a>)}
      </nav>
      {slug === 'whispering-woods-books' ? <Publishing project={project} /> :
        slug === 'pip-reader' ? <Reader project={project} /> : <Capture project={project} />}
      <nav id="related" className={styles.related} aria-label="Related Whispering Woods projects">
        <p className={styles.label}>More from Whispering Woods</p>
        {slugs.filter(key => key !== slug).map(key => {
          const { part, icon: Icon, subject } = studies[key];
          return (
            <Link key={key} href={'/projects/' + key}>
              <Icon aria-hidden size={24} />
              <span><small>{part} / {subject}</small>{findProject(key)?.name}</span>
              <ArrowRight size={22} aria-hidden />
            </Link>
          );
        })}
      </nav>
    </article>
  );
}

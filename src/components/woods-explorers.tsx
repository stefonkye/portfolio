'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, Expand, Globe, MailOpen, Pause, Play, X } from 'lucide-react';
import styles from './woods-case-study.module.css';

const channels = [
  ['Website', 'website'],
  ['Etsy', 'etsy'],
  ['Gumroad', 'gumroad'],
  ['Ko-fi', 'kofi'],
  ['Other', 'other'],
] as const;

export function InvitationRoutes() {
  const [index, setIndex] = useState(0);
  const [label, source] = channels[index];
  const website = source === 'website';
  const path = website ? '/founders' : '/founders/' + source;

  return (
    <div className={styles.panel + ' ' + styles.explorer}>
      <div>
        <p className={styles.label}>Choose an entry point</p>
        <div className={styles.sources} role="group" aria-label="Invitation source">
          {channels.map(([name], i) => (
            <button type="button" key={name} aria-pressed={index === i} onClick={() => setIndex(i)}>{name}</button>
          ))}
        </div>
      </div>
      <div className={styles.journey} aria-live="polite" aria-atomic="true">
        <ol className={styles.steps}>
          <li><Globe aria-hidden /><span>Source</span><strong>{label}</strong></li>
          <li><MailOpen aria-hidden /><span>Invitation</span><code>{path}</code></li>
          <li><BookOpen aria-hidden /><span>Pip Reader</span><code>/pip</code></li>
        </ol>
        <div className={styles.welcome}>
          <div>
            <h3>{website ? 'Read Pip Free' : 'Welcome, early friend.'}</h3>
            <p>{website ? 'Families enter their email on the invitation page to open Pip’s first adventure.' : '“You’re one of the first hundred to find this little corner of the woods.”'}</p>
          </div>
          <a href={'https://www.whisperingwoodsbooks.com' + path} className={styles.link}
            aria-label={'View this invitation for ' + label} target="_blank" rel="noreferrer">
            View this invitation <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
      </div>
    </div>
  );
}

const media = '/assets/projects/whispering-woods/manifest/';
const scenes = [
  'Pip opens a glowing map beneath a mushroom',
  'The light from the map shines in Pip’s eyes',
  'Pip flies through a blue tunnel',
  'Pip follows a star along a silver stream',
  'Pip hovers above a ring of moss and mushrooms',
  'Pip shows her map to the ancient tree',
  'Pip flies through a glowing archway',
  'A galaxy swirls over a field of mushrooms',
  'Pip stands inside a moonlit ring',
  'Crystals sparkle in Pip’s crown',
  'Pip sends a spiral of stars into the sky',
  'Pip sleeps inside a flower',
];

// pip-book uses one-based page numbers, with separate sequences for stills and clips.
type Opening = {
  label: string;
  name: string;
  start: number;
  pages: number[];
  scene?: string;
};

const openings: Opening[] = [
  { label: 'Cover', name: 'Front cover', start: 1, pages: [], scene: 'cover' },
  { label: 'Credits', name: 'Dedication and credits', start: 2, pages: [1, 2] },
  ...scenes.map((_, i) => ({
    label: String(i + 1), name: 'Story spread ' + (i + 1), start: 4 + 2 * i,
    pages: [i + 3], scene: String(i + 1),
  })),
  { label: 'Back', name: 'Back cover', start: 28, pages: [15] },
];

function PrintedPage({ page }: { page: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const name = page === 1 ? 'Dedication' : page === 2 ? 'Credits' : page === 15 ? 'Back cover' : 'Story text ' + (page - 2);
  const artwork = <Image src={media + 'page-' + page + '.webp'} width={1080} height={1080} alt={name} unoptimized />;

  return (
    <>
      <button type="button" className={styles.printed} aria-label={'Enlarge ' + name} aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        {artwork}<Expand size={16} aria-hidden />
      </button>
      <dialog className={styles.zoom} ref={dialog} aria-label={name}>
        <button type="button" aria-label="Close enlarged page" onClick={() => dialog.current?.close()}><X size={18} aria-hidden /></button>
        {artwork}
      </dialog>
    </>
  );
}

function BookPreview({ opening }: { opening: Opening }) {
  const { start, name, scene, pages } = opening;
  const player = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const single = pages.length + Number(!!scene) === 1;

  function togglePlayback() {
    const video = player.current;
    if (!video) return;
    if (!video.paused) return video.pause();
    setFailed(false);
    video.play().catch(() => setFailed(true));
  }

  return (
    <figure className={styles.preview}>
      <div className={styles.leaves} data-single={single}>
        {pages.map(page => <PrintedPage key={page} page={page} />)}
        {scene && (
          <video ref={player} muted playsInline preload="none" loop={scene === 'cover'}
            aria-label={scene === 'cover' ? 'Pip and the Magic Mushroom Rings' : scenes[Number(scene) - 1]}
            poster={media + 'scene-' + scene + '.webp'} src={media + 'scene-' + scene + '.mp4'}
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
        )}
      </div>
      <figcaption>
        <span aria-live="polite">{name} · {single ? 'Page ' + start : 'Pages ' + start + '–' + (start + 1)}</span>
        {scene && (
          <button type="button" onClick={togglePlayback}>
            {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
            {failed ? 'Retry' : playing ? 'Pause' : 'Play'}
          </button>
        )}
      </figcaption>
    </figure>
  );
}

export function PageManifest() {
  const [index, setIndex] = useState(2);
  const opening = openings[index];

  return (
    <div className={styles.panel + ' ' + styles.explorer}>
      <div>
        <p className={styles.label}>Inspect a cover or spread</p>
        <div className={styles.pages} role="group" aria-label="Book openings in reading order">
          {openings.map(({ label, name, start }, i) => (
            <button key={start} type="button" aria-pressed={index === i} onClick={() => setIndex(i)} aria-label={name}>
              {label}
            </button>
          ))}
        </div>
      </div>
      {/* Remount the player on selection so an old frame or play promise cannot affect the next opening. */}
      <BookPreview key={opening.start} opening={opening} />
    </div>
  );
}

const cues = [
  [0, 'Cover'], [8, 'Animated pages'], [9, 'Browser'], [10, 'No app'], [11, 'Swipe'],
] as const;

export function ListingVideo() {
  const player = useRef<HTMLVideoElement>(null);
  const pending = useRef<number | null>(null);

  function showFrame(seconds: number) {
    const video = player.current;
    if (!video) return;
    video.pause();
    if (video.readyState === 0) {
      pending.current = seconds;
      video.load();
    } else {
      video.currentTime = seconds;
    }
  }

  return (
    <figure>
      <div className={styles.frame}>
        <video controls muted playsInline preload="none" width={1200} height={900}
          ref={player} aria-label="Pip Capture listing video with four timed feature badges"
          poster="/assets/projects/whispering-woods/listing.jpg"
          src="/assets/projects/whispering-woods/listing.mp4"
          onLoadedMetadata={() => {
            if (pending.current !== null && player.current) {
              player.current.currentTime = pending.current;
              pending.current = null;
            }
          }} />
      </div>
      <figcaption>20-second listing · Select a cue to pause just after a badge appears.</figcaption>
      <div className={styles.cues} role="group" aria-label="Inspect listing frames">
        {cues.map(([time, name]) => (
          <button type="button" key={name} onClick={() => showFrame(time ? time + 0.55 : 0)}>
            <span>00:{String(time).padStart(2, '0')}</span>{name}
          </button>
        ))}
      </div>
    </figure>
  );
}

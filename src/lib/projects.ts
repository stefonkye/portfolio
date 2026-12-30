export type Project = {
  slug: string; name: string; category: string; description: string; status: string;
  accent: string; stack: string[]; overview: string; problem: string; role: string;
  architecture: string; decisions: string[]; verification: string; outcome: string;
  limitations: string; future: string; demo?: string; repository: 'public' | 'private' | 'pending';
};
export const projects: Project[] = [
  { slug: 'aurey', name: 'Aurey.app', category: 'Applied AI · Full stack', description: 'A reflective AI companion shaped by thoughtful prompt design, iterative evaluation, and a production-minded release process.', status: 'Flagship · In development', accent: '#8a7cf2', stack: ['React', 'FastAPI', 'MongoDB Atlas', 'Oracle Cloud', 'Vercel'], overview: 'Aurey is an AI reflection application intended to help people think through what is on their mind.', problem: 'Building a useful conversational product requires more than connecting a model to a chat box: personality, continuity, evaluation, and release safety all matter.', role: 'Product and engineering work across prompt architecture, application development, quality workflows, infrastructure, and release operations.', architecture: 'React frontend with a FastAPI backend and MongoDB Atlas, with frontend hosting on Vercel and ARM64 deployment on Oracle Cloud. Additional architecture detail is pending evidence review.', decisions: ['Organize six distinct personality approaches in a deliberate prompt architecture.', 'Use behavioral evaluation and regression checks as the product evolves.', 'Ship controlled, versioned releases through GitHub Actions.'], verification: 'Production browser QA and regression work are part of the workflow; detailed acceptance evidence is being assembled.', outcome: 'A public application is available. V1 acceptance is not represented as complete.', limitations: 'Independent vector retrieval verification and complete V1 acceptance have not been established.', future: 'Publish verified evaluation examples, architecture visuals, and release evidence.', demo: 'https://aurey.app', repository: 'private' },
  {
    slug: 'whispering-woods-books', name: 'Whispering Woods Books', category: 'Frontend · Creative collaboration',
    description: 'A warm, responsive book website built with my daughter and connected to a GitHub-to-Vercel workflow.',
    status: 'Creative project', accent: '#a88c6a', stack: ['React', 'Responsive design', 'GitHub', 'Vercel'],
    overview: 'The story starts before the book opens.',
    role: 'My daughter Harper and I created Pip and the Magic Mushroom Rings together. I built the publishing site so families could meet our little fairy, watch her world move and open the story in the same browser.',
    problem: 'A cover can tell you what a story looks like. It’s harder to show a parent what it feels like to read an animated book with a child. I wanted the first few seconds on the site to answer that question.',
    architecture: 'The publishing site owns discovery and invitations. Next.js rewrites send book requests to a separate reader deployment while the address bar stays on www.whisperingwoodsbooks.com.',
    decisions: [
      'I framed the dark opening scene with mirrored branches and hanging lanterns. Lighter parchment sections give the story excerpt and the dedication their own space. On small screens, the columns stack and the decorative borders shrink.',
      'One React component handles the forest scene, the reader preview and the animated map. Hover, tap, Enter or Space starts a muted inline video. Once it ends, the next activation replays it from the beginning.',
      'The compact menu closes on Escape and returns focus to its button. The preview controls have accessible names and visible keyboard focus. Reduced motion shortens CSS transitions, though hovering can still start a clip on the live site.',
    ],
    outcome: 'I followed Read Pip Free to the invitation, opened the live reader directly, turned through the credits and used Home to return. All four platform routes and sample book media responded on the public domain.',
    limitations: 'The form continues to the book after a failed subscription request. That keeps the story available, but reaching the reader cannot tell me whether MailerLite saved the address.',
    verification: 'The website production build generated the homepage, the general invitation and all four platform paths. I checked the form without submitting anyone’s details.',
    future: 'Keep the public book paths stable as the two applications evolve.',
    demo: 'https://www.whisperingwoodsbooks.com/', repository: 'private',
  },
  {
    slug: 'pip-reader', name: 'Pip Reader', category: 'Interactive product',
    description: 'An animated picture book that pairs each story page with a moving illustration, right in the browser.',
    status: 'Interactive book', accent: '#79b5ad', stack: ['Next.js', 'TypeScript', 'react-pageflip'],
    overview: 'A picture book that moves at the reader’s pace.',
    role: 'I built the interactive edition of Pip and the Magic Mushroom Rings. Each turn has to bring the right illustration to life, keep the text still and let a family go back to a favorite moment.',
    problem: 'The cover sits alone in the middle of the screen. Open it and the book needs twice the space. Inside, a paragraph and its moving illustration need to stay side by side, even when the reader turns back.',
    architecture: 'Pip Reader lives in the pip-book repository. The publishing site rewrites /pip and /books/* to this application. The book opens at www.whisperingwoodsbooks.com/pip, while its production asset prefix loads Next.js scripts and styles from pip-book.vercel.app.',
    decisions: [
      'I load react-pageflip in the browser and forward a ref to the outer element of every page. The engine can curl the inside leaves and turn each cover as a rigid sheet. A click, drag or swipe starts a turn.',
      'While a cover is flipping, I remove its quarter-width offset. The transition uses the measured page bounds and lasts at most one second. When the reader reaches either closed cover, the book centers that single page again.',
      'The flip event supplies a zero-based page index. I reset and play the videos on that page and its immediate neighbors, then pause the rest. Turning back starts an illustration from its first frame.',
    ],
    outcome: 'I opened the production cover, muted the book, reloaded and confirmed the saved preference. I turned through the dedication and credits to the first animated spread, resized the reader and followed the Home link back to the publishing site.',
    limitations: 'The two-page layout keeps each illustration beside its paragraph, but the text gets small on a portrait phone. The story text is part of the artwork. Page labels alone cannot give a screen reader the full story.',
    verification: 'A separate Playwright recording exercised the page-turn hook 13 times. The diagnostic checks that the engine is callable. There is no automated assertion for every page, animation or sound cue.',
    future: 'Explore reflowable story text alongside the illustrated pages.',
    demo: 'https://www.whisperingwoodsbooks.com/pip', repository: 'private',
  },
  {
    slug: 'pip-capture', name: 'Pip Capture', category: 'Creative tooling · Automation',
    description: 'A recording and rendering pipeline that turns the live Pip reader into a listing video and generates buyer delivery PDFs.',
    status: 'Production tooling', accent: '#c5a1f4', stack: ['Playwright', 'FFmpeg', 'Python'],
    overview: 'A repeatable way to film a book that moves.',
    role: 'A family can linger on a page. A short listing video needs predictable timing. I built a tool that drives the actual reader, records each turn and places the footage inside an illustrated laptop frame.',
    problem: 'Dragging a page by hand changed the pace of every take. The book already knew how to turn a page, so I gave the recorder a way to ask it to do that on cue.',
    architecture: 'The website forwards /pip to pip-book. Adding ?capture=1 makes the reader expose a small control interface for that session. Pip Capture runs separately and records the browser. It has no role in serving the book to families.',
    decisions: [
      'The script opens Chrome at 1440 × 900 with a device scale factor of two. Playwright records a 1440 × 900 WebM. Keeping the recording and the laptop opening at roughly the same aspect ratio protects the edges of each page.',
      'After the reader mounts, the script checks for the first video frame and gives the cover two seconds to settle. The frame check can time out without stopping the take. A missing flipNext method stops it before the turn loop.',
      'Each turn gets one second for the curl and another 1.5 seconds for reading. After 13 turns the script waits 800 milliseconds before closing the recording. If the reader’s animation timing changes, this schedule needs to change with it.',
    ],
    outcome: 'I recorded a fresh take against the live reader. The hook responded at page index zero, all 13 turn commands ran and the browser wrote a 38.04-second VP8 recording. I inspected the resulting 14-second H.264 render and checked its dimensions.',
    limitations: 'The 20-second listing above is an existing export. The default build trims the accelerated recording to 14 seconds, so the final clip shows only part of the take.',
    verification: 'I ran the gallery generator and created all three PDFs in a clean output folder. I checked their embedded links against the live invitation routes and confirmed that a missing recording produces an explicit error.',
    future: 'Check the observed page index after each turn to catch missed transitions.',
    demo: 'https://github.com/stefonkye/pip-capture', repository: 'public',
  },
  { slug: 'wedding-planner', name: 'Wedding Planner', category: 'Full stack application', description: 'A practical planning application. Its technical story will follow a repository review.', status: 'Case study in preparation', accent: '#d8919b', stack: ['Details pending'], overview: 'A wedding planning application.', problem: 'Pending repository inspection.', role: 'Pending repository inspection.', architecture: 'Technical details pending repository inspection.', decisions: [], verification: 'Pending repository inspection.', outcome: 'Not yet documented.', limitations: 'No implementation claims are made until source review.', future: 'Inspect the public source and document verified features.', repository: 'public' },
  { slug: 'solana-copy-bot', name: 'Solana Copy Bot', category: 'Research · Trading systems', description: 'A private-source research and engineering case study in automated trading systems.', status: 'Private source · Research', accent: '#8b9de0', stack: ['Solana', 'Research'], overview: 'Research and engineering around a Solana copy-trading system.', problem: 'Pending evidence review.', role: 'System research and engineering; exact scope to be documented.', architecture: 'Private source; architecture details pending review.', decisions: [], verification: 'No performance or financial outcome claims are presented.', outcome: 'Not yet documented.', limitations: 'Private source and limited published evidence.', future: 'Add a bounded technical account and non-sensitive verification details.', repository: 'private' },
  { slug: 'virality-lab', name: 'Virality Lab', category: 'Signal detection · Research', description: 'Private-source work exploring signal detection and narrative research.', status: 'Private source · Research', accent: '#ca9672', stack: ['Signal detection', 'Research'], overview: 'A private research project exploring signals and narratives.', problem: 'Pending evidence review.', role: 'Research and engineering; detailed role pending.', architecture: 'Private source; architecture details pending review.', decisions: [], verification: 'No unverified detection metrics are claimed.', outcome: 'Not yet documented.', limitations: 'Implementation evidence is not yet public.', future: 'Document the research approach and verified experiments.', repository: 'private' },
  { slug: 'shadow-work-engine', name: 'Shadow Work Engine', category: 'Experimental engineering', description: 'Experimental signal engineering with a focus on repeatable regression testing.', status: 'Private source · Experimental', accent: '#9b83c6', stack: ['Signal engineering', 'Regression testing'], overview: 'An experimental signal engineering project.', problem: 'Pending evidence review.', role: 'Engineering and regression testing; details pending.', architecture: 'Private source; architecture details pending review.', decisions: ['Emphasize repeatability and regression testing.'], verification: 'Testing specifics await evidence review.', outcome: 'Not yet documented.', limitations: 'No claims about efficacy are made.', future: 'Publish a concise and verifiable technical case study.', repository: 'private' }
];
export const findProject = (slug: string) => projects.find((project) => project.slug === slug);

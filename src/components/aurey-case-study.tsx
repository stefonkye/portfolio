import { AureyCharacter } from '@/components/aurey-character';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, CornerDownLeft, Database, FileText, Layers, ListFilter, ScanText } from 'lucide-react';
import { AureyPreview } from '@/components/aurey-preview';
import { aureyCaseStudy } from '@/lib/aurey-case-study';
import styles from './aurey-case-study.module.css';

const retrievalSteps = [
  {
    icon: ScanText,
    title: 'Embed the message',
    detail: 'I use all-MiniLM-L6-v2 from Sentence Transformers to encode both messages and memories as 384-dimensional vectors.',
  },
  {
    icon: Database,
    title: 'Read from Atlas',
    detail: 'MongoDB Atlas stores memory text, metadata and vectors. FastAPI reads up to 2,000 records belonging to the signed-in user.',
  },
  {
    icon: ListFilter,
    title: 'Rank in Python',
    detail: 'Python scores each match by meaning, importance and age, then selects up to six of the highest-ranking memories.',
  },
  {
    icon: Layers,
    title: 'Build the prompt',
    detail: 'I append the type, confidence and text of each match as untrusted reference data after the selected voice and shared rules.',
  },
  {
    icon: AudioLines,
    title: 'Stream the reply',
    detail: 'The selected runtime calls the model. FastAPI streams chat tokens and completion details to React via Server-Sent Events.',
  },
];

export function AureyCaseStudy() {
  return (
    <article className={styles.caseStudy}>
      <Link href="/projects" className={styles.backLink}><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>

      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Flagship engineering case study</p>
          <h1>Aurey<span>.app</span></h1>
          <p className={styles.lead}>An AI reflection companion for becoming who you want to be.</p>
          <p className={styles.heroText}>I built Aurey to help people notice patterns in everyday choices. It remembers what you’ve shared, so you can revisit how those choices fit your values and decide what to change.</p>
          <p className={styles.ownership}>I designed the interface, built the API and memory system, and manage production releases.</p>
          <div className={styles.actions}>
            <a className={styles.primaryLink} href="https://aurey.app" target="_blank" rel="noreferrer">Visit live application <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className={styles.textLink} href="#experience">Explore the experience <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <figure className={styles.heroMedia}>
          <div className={styles.mediaFrame}><AureyPreview /></div>
          <figcaption><span>Product view</span> Aurey.app landing experience</figcaption>
        </figure>
      </header>

      <nav className={styles.chapterNav} aria-label="Case study sections">
        <a href="#story">The story</a>
        <a href="#experience">Reflection experience</a>
        <a href="#alignment">Alignment Reports</a>
        <a href="#rag">RAG &amp; memory</a>
        <a href="#architecture">Architecture</a>
        <a href="#sessions">Sessions &amp; streaming</a>
        <a href="#delivery">Production delivery</a>
      </nav>

      <section id="story" className={styles.story} aria-labelledby="story-title">
        <div className={styles.storyHeading}>
          <p className={styles.eyebrow}>01 / The story</p>
          <h2 id="story-title">From Mirror to Aurey.</h2>
          <p className={styles.intro}>“Are the choices we make every day aligned with the person we want to become?”</p>
        </div>
        <div className={styles.reading}>
          <p>I built Mindful Mirror for the Fabrizio Romano × Emergent Build Challenge to explore that question. During development, I discovered another application using the same name and a similar AI-reflection concept. Because I hadn&apos;t secured the original domain, I faced an unexpected product-identity challenge.</p>
          <p>Rather than abandoning the project, I chose to create something more distinctive. Mindful Mirror became Aurey.app, with a new visual identity, an expressive animated character, and a stronger personality of its own.</p>
          <p>I built the infrastructure to run Aurey independently while keeping it compatible with Emergent.</p>
        </div>
      </section>

      <section id="experience" className={styles.section} aria-labelledby="experience-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>02 / Reflection experience</p>
          <h2 id="experience-title">Six voices. One foundation.</h2>
          <p>People choose how Aurey responds. Each conversational style shares the same grounding and safety contract, with a distinct way of expressing a reflection.</p>
        </div>
        <div className={styles.voices}>
          {aureyCaseStudy.personalities.map((voice, index) => (
            <div className={styles.voice} key={voice.name}>
              <span className={styles.index}>0{index + 1}</span>
              <h3>{voice.name}</h3>
              <p>{voice.focus}</p>
            </div>
          ))}
        </div>
        <div className={styles.featureNotes}>
          <div>
            <p className={styles.eyebrow}>User identities</p>
            <h3>Roles people define</h3>
            <p>People can edit roles like “student” or “parent” before confirming their onboarding summary. Later, they can add, remove and reorder roles or change the weight of each one. Roles describe the person. Styles shape how Aurey replies.</p>
          </div>
          <div>
            <p className={styles.eyebrow}>Roast Me</p>
            <h3>A one-response action</h3>
            <p>Roast Me takes a sharper, funnier look at a behavior for one reply. Aurey checks the message and recent conversation for sensitive context before generating a response, allowing it to decline when appropriate. The next regular reply uses the person’s chosen style.</p>
          </div>
        </div>
        <aside className={styles.decision} aria-label="Prompt composition decision">
          <div>
            <p className={styles.eyebrow}>Engineering decision</p>
            <h3>Keep the shared composition predictable.</h3>
          </div>
          <div className={styles.decisionCopy}>
            <p>All six styles share Aurey’s identity and safety rules. Each adds its own response strategy before I append retrieved memories as reference material. I checked prompt parity across <strong>32 regression cases</strong> during the refactor.</p>
            <p>In a matched Comical experiment, examples increased the estimated prompt size from about <strong>609 to 804 tokens</strong> without consistently improving replies. I kept the shorter version.</p>
          </div>
        </aside>

        <section id="mascot" className={styles.character} aria-labelledby="mascot-title">
          <div className={styles.characterHeading}>
            <p className={styles.eyebrow}>Character engineering</p>
            <h3 id="mascot-title">A character that responds.</h3>
            <p>Aurey listens as you type, thinks as he replies and turns up the heat when you ask for another roast. I built a React system to coordinate those reactions with his idle movements and the tone you choose in Settings.</p>
          </div>
          <dl className={styles.characterCopy}>
            <div>
              <dt>Conversation states</dt>
              <dd>Aurey listens while you dictate or edit a draft. Send it and he switches to Thinking as the reply streams. A completed reply can trigger a three-second reaction, like surprise or a celebratory bounce. If the reply has no matching reaction, he shows Response Complete for 2.5 seconds.</dd>
            </div>
            <div>
              <dt>Roast Me</dt>
              <dd>
                Roast Me skips the usual thinking and completion poses. Each request advances one step. From the fourth onward, Aurey repeats Inferno. Switching conversations resets the sequence.
                <ol className={styles.roastGuide} aria-label="Roast Me expressions in activation order">
                  <li><span>Aurey Flame</span><code>roast-flame</code></li>
                  <li><span>Starting Fire</span><code>roast-starting</code></li>
                  <li><span>Almost Lit</span><code>roast-almost-lit</code></li>
                  <li><span>Super Saiyan Purple Inferno</span><code>roast-inferno</code></li>
                </ol>
              </dd>
            </div>
            <div>
              <dt>Identity &amp; Settings</dt>
              <dd>Selecting a reflection tone in Settings previews its pose for 1.8 seconds once it loads. Balanced, Reflective, Mentor, Direct and Philosophical each have a matching pose. Comical gets a mischievous grin. Editing personal roles under Identities doesn’t trigger a preview.</dd>
            </div>
            <div>
              <dt>Timing &amp; recovery</dt>
              <dd>One timer varies Aurey’s gaze, blinks, winks and gestures. Chat and Roast Me can interrupt laughter and take priority over memory imports and listening. I clear timers on mode changes and unmount. I check transition and request IDs so late callbacks can’t overwrite a newer pose.</dd>
            </div>
          </dl>
          <figure className={styles.characterDemo}>
            <AureyCharacter />
            <figcaption>This demo shows one part of Aurey’s behavior. A tickle interrupts idle and cycles through six laughter poses. He pauses briefly on the recovery frame before returning to idle.</figcaption>
          </figure>
        </section>
      </section>

      <section id="alignment" className={styles.section} aria-labelledby="alignment-title">
        <div className={styles.report}>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>03 / Alignment Reports</p>
            <h2 id="alignment-title">Reflection beyond the conversation.</h2>
            <p>I built a report covering the previous seven days. It compares stated priorities with everyday choices. It can surface strengths, blind spots, recurring obstacles and gaps between intentions and actions.</p>
            <p>Aurey pairs your roles in priority order with up to 60 of the past week’s newest memories. If the week is empty, it looks back further. A saved evidence snapshot lets you inspect the memories cited for each observation.</p>
            <p>The ring shows the model’s 0–100 estimate of alignment, not progress over time. Confidence labels apply to individual observations.</p>
            <p>I tested report generation in production and reviewed how Aurey brings together stated priorities, conversational observations, supporting memories, and confidence indicators into a structured reflection.</p>
          </div>
          <figure className={styles.reportExample}>
            <figcaption><FileText size={19} aria-hidden="true" /> Fictional report excerpt</figcaption>
            <dl>
              <div><dt>Stated</dt><dd>Being present with my family at dinner matters to me.</dd></div>
              <div><dt>Observed</dt><dd>Work messages drew your attention away from dinner twice this week.</dd></div>
            </dl>
            <div className={styles.citation}>
              <span>Supporting memory</span>
              <p>“On Tuesday and Thursday I answered work messages while we ate.”</p>
            </div>
            <p className={styles.confidence}>Medium confidence</p>
          </figure>
        </div>
      </section>

      <section id="rag" className={styles.section} aria-labelledby="memory-title">
        <div className={styles.ragHeading}>
          <p className={styles.eyebrow}>04 / Applied AI · RAG</p>
          <h2 id="memory-title">Retrieval-Augmented Generation</h2>
          <p>How Aurey remembers across conversations.</p>
          <p className={styles.ragIntro}>I built a retrieval step that searches the signed-in user’s saved memories before the model replies. It brings relevant details from earlier sessions into the prompt alongside the current conversation.</p>
        </div>

        <figure className={styles.pipeline} aria-labelledby="pipeline-title">
          <figcaption id="pipeline-title">From a new message to a personalized reply</figcaption>
          <ol className={styles.stages}>
            {retrievalSteps.map(({ icon: Icon, title, detail }) => (
              <li key={title}>
                <div className={styles.stageIcon} aria-hidden="true"><Icon size={24} strokeWidth={1.65} /></div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
          <div className={styles.writeBack}>
            <CornerDownLeft size={19} aria-hidden="true" />
            <p><strong>After the reply</strong> Aurey asks the model to extract memories from the user’s message. It embeds and saves new records when there’s something to store. A later session can retrieve them.</p>
          </div>
        </figure>

        <aside className={styles.exam} aria-labelledby="exam-title">
          <div>
            <p className={styles.eyebrow}>Illustrative example · Fictional</p>
            <h3 id="exam-title">An upcoming exam</h3>
            <p>A student mentions an exam in a new conversation. A memory about morning study could help Aurey connect two sessions. The Reflective style shapes how it asks about that connection.</p>
          </div>
          <dl className={styles.exchange}>
            <div><dt>New message</dt><dd>“My next exam is on Friday. I keep putting off studying until late at night.”</dd></div>
            <div><dt>Possible match</dt><dd>“I’m a student, and I remember more when I study before breakfast.”</dd></div>
            <div><dt>Possible reply</dt><dd>“You’ve noticed that mornings work better for you. What gets in the way of studying before breakfast?”</dd></div>
          </dl>
        </aside>

        <div className={styles.retrievalNotes}>
          <div>
            <h3>What becomes searchable?</h3>
            <p>I store editable roles separately. Selecting “student” alone won’t trigger a match. Aurey embeds confirmed priorities, values, obstacles and aspirations from onboarding, along with memories extracted from chat.</p>
          </div>
          <div>
            <h3>How do memories compete?</h3>
            <p>I use cosine similarity to compare meaning, then weight matches by salience and recency. The recency signal halves every 45 days, allowing more recent experiences to influence retrieval while retaining older context.</p>
          </div>
          <div>
            <h3>Why limit the context?</h3>
            <p>I select up to six memories for each reply to keep the model&apos;s reference context focused. A bounded scan of up to 2,000 user-scoped records keeps retrieval work predictable.</p>
          </div>
        </div>
      </section>

      <section id="architecture" className={styles.section} aria-labelledby="architecture-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>05 / Application architecture</p>
          <h2 id="architecture-title">A connected application.</h2>
          <p>React owns the interface, FastAPI coordinates requests, and the backend connects authenticated sessions, stored context, and model services.</p>
        </div>
        <figure className={styles.diagram}>
          <div className={styles.flow} aria-label="Application request flow">
            <div className={styles.node}><span>Client</span><strong>React / PWA</strong><p>Responsive conversation interface</p></div>
            <ArrowRight className={styles.flowArrow} size={22} aria-hidden="true" />
            <div className={styles.node}><span>Application API</span><strong>Python / FastAPI</strong><p>Session and response orchestration</p></div>
            <ArrowRight className={styles.flowArrow} size={22} aria-hidden="true" />
            <div className={styles.node}><span>Model integration</span><strong>Runtime adapter</strong><p>Direct LiteLLM or the optional Emergent integration</p></div>
          </div>
          <div className={styles.serviceGroup}>
            <p className={styles.serviceLabel}>Services managed by the API</p>
            <div className={styles.services}>
              <div className={styles.service}><strong>Identity and sessions</strong><p>Google OAuth, email/password, JWT checks, and revocation records.</p></div>
              <div className={styles.service}><strong>MongoDB Atlas</strong><p>Conversation and memory records with stored embeddings for application-side ranking.</p></div>
            </div>
          </div>
          <figcaption>Structured chat uses Server-Sent Events to return tokens and completion metadata. The API manages authentication, persistence, and retrieval.</figcaption>
        </figure>
        <aside className={styles.runtime} aria-labelledby="runtime-title">
          <div>
            <p className={styles.eyebrow}>Dual runtime</p>
            <h3 id="runtime-title">From competition prototype to independent production</h3>
          </div>
          <div className={styles.decisionCopy}>
            <p>I put model calls behind one interface. Production uses LiteLLM directly. In an Emergent environment, the same chat and reflection logic can load the optional adapter.</p>
            <p>I successfully tested switching Aurey back to Emergent, and automated runtime-dispatch tests passed. This architecture allows me to operate production independently while preserving compatibility with the platform where Aurey began and the ability to return for future coding competitions.</p>
          </div>
        </aside>
      </section>

      <section id="sessions" className={styles.reliability} aria-labelledby="reliability-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>06 / Application reliability</p>
          <h2 id="reliability-title">Reliable sessions and streaming.</h2>
        </div>
        <div className={styles.reliabilityItems}>
          <div><h3>Session lifecycle</h3><p>I built Google OAuth and email/password sign-in around JWT sessions. Logout retries keep the original bearer credential so the API revokes the intended session. The client ignores stale authentication responses that could sign someone back in.</p></div>
          <div><h3>Responsive conversation state</h3><p>I used Server-Sent Events so people can read a reply as it arrives. React tracks the active request and updates the conversation as tokens stream in. I also made Aurey installable as a PWA from supported browsers.</p></div>
        </div>
      </section>

      <section id="delivery" className={styles.section} aria-labelledby="delivery-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>07 / Production delivery</p>
          <h2 id="delivery-title">From pull request to verified release.</h2>
          <p>I automated release checks and signing in GitHub Actions.</p>
          <p>Vercel serves the frontend. The FastAPI backend runs on Oracle Cloud ARM64 behind Nginx, with systemd managing the service.</p>
        </div>
        <ol className={styles.releaseFlow}>
          {aureyCaseStudy.releaseSteps.map((step, index) => (
            <li key={step.title}>
              <span className={styles.index}>0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
        <p className={styles.deliveryNote}>The release controller supports versioned deployments, service verification, and restoration of a previous release. I verified the supervised deployment and operator-initiated rollback process against the live Oracle backend, including local and public API health checks.</p>
      </section>

      <section className={styles.section} aria-labelledby="milestones-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>08 / Verified milestones</p>
          <h2 id="milestones-title">Evidence from production.</h2>
        </div>
        <ol className={styles.timeline}>
          {aureyCaseStudy.milestones.map((milestone) => (
            <li key={milestone.date}>
              <span className={styles.index}>{milestone.date}</span>
              <div><h3>{milestone.title}</h3><p>{milestone.detail}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <footer className={styles.caseFooter}>
        <Link href="/projects" className={styles.backLink}><ArrowLeft size={16} aria-hidden="true" /> Return to projects</Link>
        <a className={styles.primaryLink} href="https://aurey.app" target="_blank" rel="noreferrer">Visit Aurey.app <ArrowUpRight size={16} aria-hidden="true" /></a>
      </footer>
    </article>
  );
}
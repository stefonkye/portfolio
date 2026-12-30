import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CodeXml, Scale, ShieldCheck } from 'lucide-react';
import styles from './workflow.module.css';

export const metadata: Metadata = { title: 'About', description: 'About Stefon Kye, full-stack software engineer.' };

const steps = ['Plan', 'Select tools', 'Implement', 'Review', 'Validate', 'Release'];

const principles = [
  {
    icon: CodeXml,
    title: 'Independent development',
    detail: 'I write, debug, and maintain code directly, using my understanding of the system to resolve issues and evaluate changes.',
  },
  {
    icon: Scale,
    title: 'Resource-aware engineering',
    detail: 'I select tools and AI models based on task complexity, cost, and available capacity. I reserve more capable models for work that benefits from deeper reasoning.',
  },
  {
    icon: ShieldCheck,
    title: 'Engineering accountability',
    detail: 'I review changes, run tests and production builds, verify affected workflows, and manage releases through Git.',
  },
];

function EngineeringWorkflow() {
  return (
    <section className={styles.workflow} aria-labelledby="workflow-title">
      <div className={styles.intro}>
        <div>
          <p className={`eyebrow ${styles.eyebrow}`}>Engineering Workflow</p>
          <h2 id="workflow-title">Engineering Workflow &amp; <span>AI-Assisted Development</span></h2>
          <Link href="/projects/aurey#delivery" className={styles.example}>
            How I verified a release and rollback for Aurey <ArrowUpRight size={17} aria-hidden />
          </Link>
        </div>
        <div className={styles.copy}>
          <p>My development workflow combines hands-on programming with selective AI assistance. I choose tools according to the problem, evaluate proposed changes, and verify the behavior of the finished implementation.</p>
          <p>I work in Linux through WSL, use Git for version control, and run tests, production builds, and browser checks before releasing changes.</p>
        </div>
      </div>

      <div className={styles.process}>
        <ol className={styles.steps} aria-label="Development workflow">
          {steps.map((step, index) => (
            <li key={step}>
              <span aria-hidden>0{index + 1}</span>{step}
              {index < steps.length - 1 && <ArrowRight size={16} aria-hidden />}
            </li>
          ))}
        </ol>
        <dl className={styles.principles}>
          {principles.map(({ icon: Icon, title, detail }) => (
            <div key={title}>
              <dt><Icon size={20} aria-hidden />{title}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={styles.projects} aria-label="Engineering examples">
        <div>
          <h3>Aurey</h3>
          <p>Retrieval-augmented generation, authentication reliability, signed releases, and supervised deployment and rollback.</p>
          <Link href="/projects/aurey" className={styles.projectLink}>Aurey case study <ArrowUpRight size={16} aria-hidden /></Link>
        </div>
        <div>
          <h3>Whispering Woods</h3>
          <p>Creative web development, interactive book architecture, shared-domain routing, and automated capture and rendering.</p>
          <nav aria-label="Whispering Woods case studies" className={styles.projectLinks}>
            <Link href="/projects/whispering-woods-books" className={styles.projectLink}>Publishing site <ArrowUpRight size={16} aria-hidden /></Link>
            <Link href="/projects/pip-reader" className={styles.projectLink}>Pip Reader <ArrowUpRight size={16} aria-hidden /></Link>
            <Link href="/projects/pip-capture" className={styles.projectLink}>Pip Capture <ArrowUpRight size={16} aria-hidden /></Link>
          </nav>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="page-shell">
      <section className="subpage">
        <p className="eyebrow">ABOUT</p>
        <h1>Engineer by<br />practice<span className="accent-text">.</span></h1>
        <p className="subpage-lead">I’m Stefon Kye, a Computer Science student and full-stack developer building software across applied AI, interactive web experiences, and cloud infrastructure. I build and operate products from the interface and API through data architecture, testing, and production releases.</p>
        <div className="case-grid" style={{ marginTop: 44 }}>
          <div className="case-block">
            <h2>How I work</h2>
            <p>I start by understanding the problem, tracing the data, and deciding how the components should interact. I write and debug code directly, evaluate alternative implementations, and use automated tests and browser verification to check my decisions.</p>
            <p>I use AI coding assistants selectively throughout development. I assign tasks according to their complexity, review generated changes, and manage model usage with cost and available capacity in mind. I remain responsible for the architecture, implementation quality, and release decisions.</p>
          </div>
          <div className="case-block">
            <h2>Applied AI &amp; systems</h2>
            <p>I’ve built retrieval-augmented generation (RAG) into Aurey using embeddings, user-scoped memory retrieval, and relevance ranking. Through my coursework and independent projects, I’m expanding my understanding of algorithms, behavioral evaluation, and production infrastructure.</p>
          </div>
        </div>
        <EngineeringWorkflow />
        <p className="status-note" style={{ marginTop: 28 }}>More background and experience details will be added as they are confirmed.</p>
      </section>
    </div>
  );
}

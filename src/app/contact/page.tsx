import type { Metadata } from 'next';
import { Mail } from 'lucide-react';
import styles from './contact.module.css';

export const metadata: Metadata = { title: 'Contact', description: 'Get in touch with Stefon Kye.' };

export default function ContactPage() {
  return (
    <div className="page-shell">
      <section className={`subpage ${styles.contactPage}`}>
        <div className={styles.intro}>
          <p className="eyebrow">CONTACT</p>
          <h1>Let’s connect<span className="accent-text">.</span></h1>
          <p className="subpage-lead">I’m a Computer Science student and full-stack developer building across web applications, applied AI, and cloud infrastructure. If you have an opportunity, a collaboration in mind, or a project you’d like to discuss, I’d love to hear from you.</p>
        </div>
        <div className={`contact-card glass-card ${styles.card}`}>
          <Mail size={20} className="accent-text" />
          <h2>Email me directly</h2>
          <p>For job opportunities, freelance projects, technical collaborations, and general inquiries.</p>
          <a className="text-link" href="mailto:contact@stefonkye.tech" target="_blank" rel="noopener noreferrer" aria-label="Email contact@stefonkye.tech (opens your email handler)">
            contact@stefonkye.tech
          </a>
        </div>
      </section>
    </div>
  );
}

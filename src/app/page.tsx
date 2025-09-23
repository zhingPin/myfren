import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src="/ai-logo.svg"
          alt="AI Agents Logo"
          width={180}
          height={38}
          priority
        />
        <h1 className={styles.heading}>
          Build & Chat With Your Own AI Agents
        </h1>
        <p className={styles.subheading}>
          Create personalised AI assistants, automate tasks, and chat with them directly in your browser.
        </p>

        <div className={styles.ctas}>
          <Link href="/signup" className={styles.primary}>
            Get Started
          </Link>
          <Link href="/docs" className={styles.secondary}>
            Learn More
          </Link>
        </div>

        <section className={styles.features}>
          <div className={styles.card}>
            <h2>Create Agents</h2>
            <p>Design custom AI agents with unique personalities and behaviours.</p>
          </div>
          <div className={styles.card}>
            <h2>Chat in Real Time</h2>
            <p>Converse with your agents seamlessly using our real-time chat UI.</p>
          </div>
          <div className={styles.card}>
            <h2>Automate Workflows</h2>
            <p>Let your AI handle repetitive tasks and integrate with external APIs.</p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} My AI App. Built with Next.js</p>
      </footer>
    </div>
  );
}

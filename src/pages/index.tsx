import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './index.module.css';

export default function Home(): React.ReactElement {
  return (
    <Layout
      title="Employee Wellness Platform — Design Docs"
      description="Application Documentation, Wireframes & User Flows"
    >
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.badge}>UI/UX Design Deliverables</span>
          <h1 className={styles.title}>Employee Management &amp; Wellness Platform</h1>
          <p className={styles.subtitle}>
            Complete design documentation covering the Employee Mobile App, Employee Web Portal,
            and Super Admin Portal—built directly from the implemented codebase.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryBtn} to="/docs/overview">
              Explore Design Docs
            </Link>
          </div>
        </div>
      </header>

      <main className={styles.cards}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>1. Employee Mobile App</h2>
          <p className={styles.cardText}>
            14 routed screens + ComponentPreview, React Native dark tokens, Ionicons, and wellness
            tracking.
          </p>
          <Link className={styles.cardLink} to="/docs/mobile-app/overview">
            View Mobile App Docs &rarr;
          </Link>
        </div>

        <div className={styles.card}>
          <h2 className={styles.cardTitle}>2. Employee Web Portal</h2>
          <p className={styles.cardText}>
            16 role-based pages for employees, managers, HR, and company admins with Recharts
            analytics.
          </p>
          <Link className={styles.cardLink} to="/docs/web-portal/overview">
            View Web Portal Docs &rarr;
          </Link>
        </div>

        <div className={styles.card}>
          <h2 className={styles.cardTitle}>3. Super Admin Portal</h2>
          <p className={styles.cardText}>
            9 platform pages for multi-tenant onboarding, plans, feature flags, templates, and audit
            logs.
          </p>
          <Link className={styles.cardLink} to="/docs/admin-portal/overview">
            View Admin Portal Docs &rarr;
          </Link>
        </div>
      </main>
    </Layout>
  );
}

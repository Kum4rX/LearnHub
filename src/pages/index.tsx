import React from 'react';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const courses = [
  { icon: '🌐', title: 'Web Development', badge: 'Beginner → Advanced', badgeClass: 'beginner', desc: 'HTML, CSS, JavaScript, React, and modern frameworks. Build production-ready web apps.', modules: '44 modules', path: '/docs/web-development/' },
  { icon: '🤖', title: 'Generative AI', badge: 'Intermediate', badgeClass: 'intermediate', desc: 'Prompting, LLMs, DALL-E, and building AI-powered applications from scratch.', modules: '18 modules', path: '/docs/generative-ai/' },
  { icon: '🧮', title: 'DSA', badge: 'Beginner → Intermediate', badgeClass: 'beginner', desc: 'Arrays, trees, graphs, dynamic programming — with 200+ curated practice problems.', modules: '32 modules', path: '/docs/data-structure-algorithms/' },
  { icon: '⛓️', title: 'Blockchain', badge: 'Advanced', badgeClass: 'advanced', desc: 'Smart contracts, Solidity, Web3.js, and decentralized app architecture.', modules: '22 modules', path: '/docs/blockchain-development/' },
  { icon: '🚀', title: 'DevOps', badge: 'Intermediate', badgeClass: 'intermediate', desc: 'Docker, Kubernetes, CI/CD pipelines, cloud deployment, and infrastructure as code.', modules: '26 modules', path: '/docs/devops/' },
  { icon: '🧠', title: 'Artificial Intelligence', badge: 'Intermediate', badgeClass: 'intermediate', desc: 'Machine learning, neural networks, NLP, and real-world AI applications.', modules: '20 modules', path: '/docs/AI/' },
];

const whyCards = [
  { icon: '💻', title: 'Live code editor', desc: 'Write, run, and debug code directly in browser with Monaco Editor. No setup, no friction.' },
  { icon: '📊', title: 'Progress tracking', desc: 'Visual progress indicators so you always know where you are and what is next in your path.' },
  { icon: '🧠', title: 'Quizzes & assessments', desc: 'Reinforce concepts with interactive quizzes at the end of every module. Learn by doing.' },
  { icon: '🎥', title: 'Video lectures', desc: 'Prefer video? Every topic has embedded video content for visual learners on the go.' },
];

const marqueeItems = [
  'Web Development','TypeScript','Generative AI',
  'React & Next.js','Blockchain & Web3','Data Structures',
  'DevOps & CI/CD','System Design',
];

export default function Home() {
  return (
    <Layout title="LearnHub — Master Technology Skills" description="Open-source interactive learning platform">
      <main className={styles.main}>

        {/* HERO */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <div className={styles.heroTag}>
              <span className={styles.heroTagDot}></span>
              Open Source · Free Forever
            </div>
            <h1 className={styles.heroTitle}>
              Learn to code.<br />
              <span className={styles.accentGreen}>Build</span> real{' '}
              <span className={styles.accentRed}>things.</span>
            </h1>
            <p className={styles.heroSub}>
              Master Web Development, AI, Blockchain, DevOps, and DSA through
              hands-on modules, live code challenges, and interactive quizzes.
            </p>
            <div className={styles.heroActions}>
              <a href="/docs/intro" className={styles.btnPrimary}>Start Learning →</a>
              <a href="/docs/intro" className={styles.btnSecondary}>View Roadmap</a>
            </div>
            <div className={styles.heroStats}>
              <div><div className={styles.statNum}>200+</div><div className={styles.statLabel}>Learning modules</div></div>
              <div><div className={styles.statNum}>6</div><div className={styles.statLabel}>Tech domains</div></div>
              <div><div className={styles.statNum}>100%</div><div className={styles.statLabel}>Free & open source</div></div>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.badgeFloat}>
              <div className={styles.badgeTitle}>✓ Problem Solved</div>
              <div className={styles.badgeSub}>Runtime: 42ms · beats 97.8%</div>
            </div>
            <div className={styles.editorCard}>
              <div className={styles.editorBar}>
                <span className={`${styles.dot} ${styles.dotR}`}></span>
                <span className={`${styles.dot} ${styles.dotY}`}></span>
                <span className={`${styles.dot} ${styles.dotG}`}></span>
                <div className={styles.editorTabs}>
                  <span className={`${styles.etab} ${styles.etabActive}`}>binary-search.js</span>
                  <span className={styles.etab}>linked-list.ts</span>
                </div>
              </div>
              <div className={styles.editorBody}>
                <pre>{`// LeetCode — Binary Search (Medium)
// Time: O(log n) · Space: O(1)

function binarySearch(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    left = nums[mid] < target ? mid + 1 : left;
    right = nums[mid] > target ? mid - 1 : right;
  }
  return -1;
}`}</pre>
              </div>
              <div className={styles.successBar}>
                <span className={styles.successDot}></span>
                <span>All 47 test cases passed · Memory: 41.2 MB</span>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className={styles.marqueeSection}>
          <div className={styles.marqueeInner}>
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <div key={i} className={styles.marqueeItem}>
                <span className={styles.marqueeDot}></span>{item}
              </div>
            ))}
          </div>
        </div>

        {/* COURSES */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <div className={styles.sectionLabel}>Curriculum</div>
              <h2 className={styles.sectionTitle}>Six paths.<br />Infinite possibilities.</h2>
            </div>
            <p className={styles.sectionSub}>
              Every course is structured with clear learning paths,
              hands-on challenges, and real projects.
            </p>
          </div>
          <div className={styles.coursesGrid}>
            {courses.map((c, i) => (
              <a key={i} href={c.path} className={styles.courseCard}>
                <div className={`${styles.courseIcon} ${styles['ci' + i]}`}>{c.icon}</div>
                <div className={styles.courseTitle}>{c.title}</div>
                <div className={`${styles.courseBadge} ${styles['cb' + c.badgeClass]}`}>{c.badge}</div>
                <p className={styles.courseDesc}>{c.desc}</p>
                <div className={styles.courseFooter}>
                  <span className={styles.courseMeta}>{c.modules}</span>
                  <div className={styles.courseArrow}>→</div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* WHY */}
        <section className={styles.whySection}>
          <div className={styles.whyInner}>
            <div className={styles.whyLabel}>Why LearnHub</div>
            <h2 className={styles.whyTitle}>Built different.</h2>
            <div className={styles.whyGrid}>
              {whyCards.map((w, i) => (
                <div key={i} className={styles.whyCard}>
                  <div className={styles.whyIcon}>{w.icon}</div>
                  <div className={styles.whyCardTitle}>{w.title}</div>
                  <p className={styles.whyCardDesc}>{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
    </Layout>
  );
}

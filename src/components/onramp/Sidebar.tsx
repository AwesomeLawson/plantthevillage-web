'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navTree } from '@/data/nav';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav className={styles.nav}>
      <Link href="/the-onramp" className={`${styles.homeLink} ${pathname === '/the-onramp' ? styles.active : ''}`} onClick={() => setOpen(false)}>
        The Onramp
      </Link>
      {navTree.map((section) => (
        <div key={section.href} className={styles.section}>
          <Link
            href={section.href}
            className={`${styles.sectionLink} ${pathname === section.href ? styles.active : ''}`}
            style={{ '--section-accent': section.accent } as React.CSSProperties}
            onClick={() => setOpen(false)}
          >
            {section.label}
          </Link>
          {section.children.map((group) => (
            <div key={group.label} className={styles.group}>
              {group.href ? (
                <Link
                  href={group.href}
                  className={`${styles.groupLabel} ${styles.groupLink} ${pathname === group.href ? styles.active : ''}`}
                  onClick={() => setOpen(false)}
                >
                  {group.label}
                </Link>
              ) : (
                <span className={styles.groupLabel}>{group.label}</span>
              )}
              <ul className={styles.leafList}>
                {group.children.map((leaf) => (
                  <li key={leaf.href}>
                    <Link
                      href={leaf.href}
                      className={`${styles.leaf} ${pathname === leaf.href ? styles.activeLeaf : ''}`}
                      onClick={() => setOpen(false)}
                    >
                      {leaf.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </nav>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className={styles.topBar}>
        <Link href="/the-onramp" className={styles.topBarLogo}>The Onramp</Link>
        <button
          className={styles.hamburger}
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><line x1="4" y1="4" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><line x1="18" y1="4" x2="4" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><line x1="3" y1="6" x2="19" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><line x1="3" y1="16" x2="19" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          )}
        </button>
      </div>

      {/* Desktop sidebar */}
      <aside className={styles.sidebar}>
        {nav}
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className={styles.mobileOverlay} onClick={() => setOpen(false)}>
          <aside className={styles.mobileDrawer} onClick={(e) => e.stopPropagation()}>
            {nav}
          </aside>
        </div>
      )}
    </>
  );
}

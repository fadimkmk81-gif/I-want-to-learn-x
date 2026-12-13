import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown } from 'lucide-react';
import { AppView, Language } from '../types';
import { UITranslations } from '../data/translations';

interface TopBarProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  t: UITranslations;
}

const LANGUAGES: Language[] = ['en', 'ar', 'he', 'fr'];

export const TopBar: React.FC<TopBarProps> = ({
  language,
  onChangeLanguage,
  activeView,
  onNavigate,
  t,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItemClass = (view: AppView, emphasized = false) => {
    const isActive = activeView === view;
    if (emphasized) {
      return `transition-colors whitespace-nowrap shrink-0 underline-offset-4 ${
        isActive
          ? 'font-semibold text-blue-800 underline'
          : 'font-semibold text-blue-700 hover:text-blue-800 hover:underline'
      }`;
    }
    return `transition-colors whitespace-nowrap shrink-0 underline-offset-4 ${
      isActive
        ? 'font-semibold text-[var(--text-primary)] underline'
        : 'hover:text-[var(--text-primary)] hover:underline'
    }`;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--surface-card)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#/home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600 rounded"
        >
          {t.brandName}
        </a>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--text-secondary)]"
        >
          <a
            href="#/studies"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('studies');
            }}
            className={navItemClass('studies')}
          >
            {t.nav.studies}
          </a>
          <a
            href="#/audio"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('audio');
            }}
            className={navItemClass('audio')}
          >
            {t.nav.audioStudio}
          </a>
          <a
            href="#/lab"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('lab');
            }}
            className={navItemClass('lab')}
          >
            {t.nav.practiceLab}
          </a>
          <a
            href="#/difficulty-in-teaching"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('difficulty');
            }}
            className={navItemClass('difficulty', true)}
          >
            {t.nav.difficultyInTeaching}
          </a>
        </nav>

        {/* Zone 3: 1 Compact Language Control */}
        <div className="relative shrink-0" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="listbox"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            <Globe className="h-3.5 w-3.5 text-blue-700 shrink-0" aria-hidden="true" />
            <span>{t.languageNames[language]}</span>
            <ChevronDown className="h-3.5 w-3.5 text-[var(--text-secondary)] shrink-0" aria-hidden="true" />
          </button>

          {menuOpen && (
            <div
              role="listbox"
              aria-label="Language"
              className="absolute end-0 mt-2 w-44 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-1.5 shadow-lg z-50"
            >
              {LANGUAGES.map((code) => (
                <button
                  key={code}
                  type="button"
                  role="option"
                  aria-selected={language === code}
                  onClick={() => {
                    onChangeLanguage(code);
                    setMenuOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-start text-sm font-medium transition-colors min-h-[40px] ${
                    language === code
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]'
                  }`}
                >
                  <span>{t.languageNames[code]}</span>
                  <span className="font-mono-tabular text-xs uppercase text-[var(--text-secondary)]">
                    {code}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

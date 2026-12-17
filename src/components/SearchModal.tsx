import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { ALL_PAGES, DEPARTMENTS, SEARCH_GLOSSARY } from '../data/navigation';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedPages = ALL_PAGES.filter((page) => {
      if (!q) return true;
      return (
        page.title.toLowerCase().includes(q) ||
        page.summary.toLowerCase().includes(q) ||
        page.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    }).slice(0, 8);

    const matchedTerms = SEARCH_GLOSSARY.filter((item) => {
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    }).slice(0, 6);

    return { matchedPages, matchedTerms };
  }, [query]);

  if (!isOpen) return null;

  const goTo = (path: string) => {
    navigate(path);
    onClose();
    setQuery('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 pt-16 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global forensic search"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search forensic pages, techniques (GC-MS, STR, SHA-256), or standards..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-6">
          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Platform Pages ({results.matchedPages.length})
            </p>
            {results.matchedPages.length === 0 ? (
              <p className="text-sm text-slate-500 py-2">No matching routes found.</p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800/80 border border-slate-200 dark:border-slate-800 rounded-lg">
                {results.matchedPages.map((page) => {
                  const dept = DEPARTMENTS[page.department];
                  return (
                    <button
                      key={page.path}
                      type="button"
                      onClick={() => goTo(page.path)}
                      className="flex w-full items-center justify-between gap-4 px-3.5 py-2.5 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-900"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span className={dept.accentText}>{dept.shortLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{page.path}</span>
                        </div>
                        <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                          {page.title}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Forensic Techniques &amp; Glossary ({results.matchedTerms.length})
            </p>
            {results.matchedTerms.length === 0 ? (
              <p className="text-sm text-slate-500 py-2">No matching terms found.</p>
            ) : (
              <div className="space-y-2">
                {results.matchedTerms.map((term) => {
                  const dept = DEPARTMENTS[term.department];
                  return (
                    <button
                      key={term.id}
                      type="button"
                      onClick={() => goTo(term.route)}
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-800 p-3 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-900"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {term.term}
                        </span>
                        <span className={`text-xs ${dept.accentText}`}>
                          {dept.shortLabel} · {term.category}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {term.definition}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

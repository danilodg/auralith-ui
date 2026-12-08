import { useEffect, useMemo, useRef, useState } from 'react'
import { Languages, MoonStar, Settings2, Sun, User2 } from 'lucide-react'

import { createComponentDocs } from './data/component-docs'
import { createDocsPages } from './data/docs-pages'
import { createSideRailItems } from './data/side-rail-navigation'
import { DOC_CATEGORY_ORDER, getDocCategoryTitle } from './features/docs/docs-categories'
import { useSiteMotion } from './features/shared/use-site-motion'
import { getAuralithMarkDataUrl } from './features/shared/auralith-mark-data'
import { SiteBackground, type SiteBackgroundSettings } from './features/shared/site-background'
import { buildLanguageUrl, getInitialLanguage, localeStrings } from './i18n'
import { SideRail } from './lib'
import { LocaleProvider } from './locale-context'
import { SiteBackgroundProvider } from './site-background-context'
import { DocsPage } from './pages/docs-page'
import { LandingPage } from './pages/landing-page'

type PageView = 'landing' | 'docs' | 'components'

type AppRoute = {
  page: PageView
  docPageId: string | null
  componentId: string | null
}

type ThemeMode = 'dark' | 'light'

const THEME_STORAGE_KEY = 'auralith-ui:theme'
const PAGE_META = {
  pt: {
    title: 'Auralith UI | Biblioteca de componentes React',
    description:
      'Auralith UI: biblioteca de componentes React + TypeScript com tokens, temas claro e escuro, glass panels, formulários, overlays e docs vivas com preview e código.',
  },
  en: {
    title: 'Auralith UI | React component library',
    description:
      'Auralith UI: React + TypeScript component library with tokens, light and dark themes, glass panels, forms, overlays and live docs with preview and code.',
  },
} as const
const gaMeasurementId = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) || 'G-4D1S2T4M31'

function trackPageView() {
  if (!gaMeasurementId || typeof window.gtag !== 'function') {
    return
  }

  window.gtag('event', 'page_view', {
    send_to: gaMeasurementId,
    page_location: window.location.href,
    page_path: `${window.location.pathname}${window.location.search}${window.location.hash}`,
  })
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark'

  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
    return savedTheme === 'light' ? 'light' : 'dark'
  }
  catch {
    return 'dark'
  }
}

function getRouteFromHash(hash: string): AppRoute {
  const normalizedHash = hash.replace(/^#/, '')

  if (normalizedHash.startsWith('docs')) {
    const [, docPageId] = normalizedHash.split('/')

    return {
      page: 'docs',
      docPageId: docPageId || null,
      componentId: null,
    }
  }

  if (normalizedHash.startsWith('components')) {
    const [, componentId] = normalizedHash.split('/')

    return {
      page: 'components',
      docPageId: null,
      componentId: componentId || null,
    }
  }

  return { page: 'landing', docPageId: null, componentId: null }
}

function App() {
  const [route, setRoute] = useState<AppRoute>(() => getRouteFromHash(window.location.hash))
  const [language, setLanguage] = useState(getInitialLanguage)
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme)
  const [accountMenuOpen, setAccountMenuOpen] = useState(false)
  const [isSidebarPinned, setIsSidebarPinned] = useState(false)
  const [sidebarOffset, setSidebarOffset] = useState(0)
  const [siteBackground, setSiteBackground] = useState<SiteBackgroundSettings>({
    showDiffuse: true,
    showGrid: true,
    intensity: 'medium',
    gridStyle: 'orthogonal',
  })
  const accountMenuRef = useRef<HTMLDivElement | null>(null)

  const strings = localeStrings[language]
  const docsPages = useMemo(() => createDocsPages(language), [language])
  const componentDocs = useMemo(() => createComponentDocs(language), [language])

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getRouteFromHash(window.location.hash))
      trackPageView()
    }

    window.addEventListener('hashchange', handleHashChange)

    trackPageView()

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    const nextUrl = buildLanguageUrl(language)
    if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== nextUrl) {
      window.history.replaceState(null, '', nextUrl)
    }

    trackPageView()
  }, [language])

  useEffect(() => {
    document.documentElement.dataset.theme = theme

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    }
    catch {
      // Ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!accountMenuRef.current || accountMenuRef.current.contains(event.target as Node)) return
      setAccountMenuOpen(false)
    }

    window.addEventListener('mousedown', handleClickOutside)
    return () => window.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function navigateToHash(nextHash: string) {
    const normalizedHash = nextHash.startsWith('#') ? nextHash : `#${nextHash}`

    if (window.location.hash !== normalizedHash) {
      window.history.replaceState(null, '', normalizedHash)
    }

    setRoute(getRouteFromHash(normalizedHash))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleSiteBackgroundChange(patch: Partial<SiteBackgroundSettings>) {
    setSiteBackground((current) => ({ ...current, ...patch }))
  }

  const selectedDocPage = route.docPageId
    ? docsPages.find((docPage) => docPage.id === route.docPageId) ?? null
    : null

  const categoryRouteIds = new Set<string>([...DOC_CATEGORY_ORDER, 'inputs'])
  const selectedDoc = route.componentId && !categoryRouteIds.has(route.componentId)
    ? componentDocs.find((doc) => doc.id === route.componentId) ?? null
    : null

  const selectedComponentGroup = route.componentId && categoryRouteIds.has(route.componentId)
    ? route.componentId
    : null

  useSiteMotion()

  useEffect(() => {
    const isPt = language === 'pt'
    let title: string = PAGE_META[language].title
    let description: string = PAGE_META[language].description

    if (route.page === 'docs') {
      if (selectedDocPage) {
        title = `${selectedDocPage.title} | Auralith UI`
        description = selectedDocPage.description
      }
      else {
        title = isPt ? 'Fundamentos e guias | Auralith UI' : 'Foundations & guides | Auralith UI'
        description = isPt
          ? 'Instalação, uso e fundamentos para aplicar a Auralith UI no seu projeto React.'
          : 'Installation, usage and foundations for applying Auralith UI in your React project.'
      }
    }
    else if (route.page === 'components') {
      if (selectedDoc) {
        title = `${selectedDoc.name} | Auralith UI`
        description = selectedDoc.description
      }
      else if (selectedComponentGroup) {
        const groupTitle = selectedComponentGroup === 'inputs' ? 'Inputs' : getDocCategoryTitle(selectedComponentGroup, isPt)
        title = `${groupTitle} | ${isPt ? 'Componentes' : 'Components'} | Auralith UI`
      }
      else {
        title = isPt ? 'Componentes | Auralith UI' : 'Components | Auralith UI'
        description = isPt
          ? 'Catálogo completo dos componentes da Auralith UI com preview, exemplos e código.'
          : 'Full Auralith UI component catalog with previews, examples and code.'
      }
    }

    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [language, route.page, selectedDoc, selectedDocPage, selectedComponentGroup])

  const routeKey = `${route.page}/${route.docPageId ?? ''}/${route.componentId ?? ''}`

  const sideRailItems = useMemo(
    () => createSideRailItems(language, route.page, route.docPageId, route.componentId, docsPages, componentDocs, navigateToHash),
    [componentDocs, docsPages, language, route.componentId, route.docPageId, route.page],
  )

  return (
    <LocaleProvider value={{ language, setLanguage, strings }}>
      <SiteBackgroundProvider value={{ settings: siteBackground, updateSettings: handleSiteBackgroundChange }}>
        <main className="relative min-h-screen overflow-x-hidden bg-[var(--bg-base)] text-[color:var(--text-main)]">
          <SiteBackground settings={siteBackground} />

        <div className="docs-rail contents">
        <SideRail
          brandHref="#landing"
          brandIconSrc={getAuralithMarkDataUrl(theme)}
          brandSubtitle="premium component library"
          brandTitle="Auralith UI"
          items={sideRailItems}
          onPinnedChange={setIsSidebarPinned}
          onLayoutOffsetChange={setSidebarOffset}
          bottomSlot={
            <div className="relative px-1 py-1" ref={accountMenuRef}>
                <div className="flex items-center gap-2 px-1 py-1">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[linear-gradient(135deg,var(--accent-start),var(--accent-mid)_55%,var(--accent-end))] text-white shadow-[0_0_16px_var(--accent-shadow)]">
                    <User2 size={14} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <strong className="block truncate text-[0.72rem] font-semibold tracking-[0.04em] text-[color:var(--text-main)]">
                      {language === 'pt' ? 'Conta' : 'Account'}
                    </strong>
                    <span className="block truncate font-[IBM_Plex_Mono,Trebuchet_MS,monospace] text-[0.62rem] uppercase tracking-[0.12em] text-[color:var(--text-muted)]">
                      auralith project
                    </span>
                  </span>

                  <button
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-[color:var(--card-border)] bg-[color:var(--surface-soft)] text-[color:var(--text-soft)] transition hover:bg-[color:var(--surface-hover-strong)] hover:text-[color:var(--text-main)]"
                    onClick={() => setAccountMenuOpen((current) => !current)}
                    title={language === 'pt' ? 'Configurações' : 'Settings'}
                    type="button"
                  >
                    <Settings2 size={14} />
                  </button>
                </div>

                {accountMenuOpen ? (
                  <div className="absolute bottom-[calc(100%+0.45rem)] right-0 z-[140] w-[220px] rounded-[8px] border border-[color:var(--card-border)] bg-[var(--nav-bg)] p-2 shadow-[0_18px_46px_rgba(0,0,0,0.24)] backdrop-blur-[18px]">
                    <p className="px-1 pb-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[color:var(--text-muted)]">
                      {language === 'pt' ? 'Preferências' : 'Preferences'}
                    </p>

                    <div className="space-y-2">
                      <div className="rounded-[8px] border border-[color:var(--card-border)] bg-[color:var(--surface-base)] p-1">
                        <p className="px-1 pb-1 text-[0.64rem] uppercase tracking-[0.12em] text-[color:var(--text-muted)]">
                          {language === 'pt' ? 'Tema' : 'Theme'}
                        </p>
                        <div className="grid grid-cols-2 gap-1">
                          <button
                            className={[
                              'inline-flex items-center justify-center gap-1 rounded-[8px] px-2 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.1em] transition',
                              theme === 'dark'
                                ? 'bg-[linear-gradient(135deg,var(--accent-start),var(--accent-mid)_55%,var(--accent-end))] text-white'
                                : 'text-[color:var(--text-soft)] hover:bg-[color:var(--surface-hover)]',
                            ].join(' ')}
                            onClick={() => setTheme('dark')}
                            type="button"
                          >
                            <MoonStar size={12} />
                            {language === 'pt' ? 'Escuro' : 'Dark'}
                          </button>
                          <button
                            className={[
                              'inline-flex items-center justify-center gap-1 rounded-[8px] px-2 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.1em] transition',
                              theme === 'light'
                                ? 'bg-[linear-gradient(135deg,var(--accent-start),var(--accent-mid)_55%,var(--accent-end))] text-white'
                                : 'text-[color:var(--text-soft)] hover:bg-[color:var(--surface-hover)]',
                            ].join(' ')}
                            onClick={() => setTheme('light')}
                            type="button"
                          >
                            <Sun size={12} />
                            {language === 'pt' ? 'Claro' : 'Light'}
                          </button>
                        </div>
                      </div>

                      <div className="rounded-[8px] border border-[color:var(--card-border)] bg-[color:var(--surface-base)] p-1">
                        <p className="px-1 pb-1 text-[0.64rem] uppercase tracking-[0.12em] text-[color:var(--text-muted)]">
                          {language === 'pt' ? 'Idioma' : 'Language'}
                        </p>
                        <div className="grid grid-cols-2 gap-1">
                          <button
                            className={[
                              'inline-flex items-center justify-center gap-1 rounded-[8px] px-2 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.1em] transition',
                              language === 'pt'
                                ? 'bg-[linear-gradient(135deg,var(--accent-start),var(--accent-mid)_55%,var(--accent-end))] text-white'
                                : 'text-[color:var(--text-soft)] hover:bg-[color:var(--surface-hover)]',
                            ].join(' ')}
                            onClick={() => setLanguage('pt')}
                            type="button"
                          >
                            <Languages size={12} />
                            PT
                          </button>
                          <button
                            className={[
                              'inline-flex items-center justify-center gap-1 rounded-[8px] px-2 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.1em] transition',
                              language === 'en'
                                ? 'bg-[linear-gradient(135deg,var(--accent-start),var(--accent-mid)_55%,var(--accent-end))] text-white'
                                : 'text-[color:var(--text-soft)] hover:bg-[color:var(--surface-hover)]',
                            ].join(' ')}
                            onClick={() => setLanguage('en')}
                            type="button"
                          >
                            <Languages size={12} />
                            EN
                          </button>
                        </div>
                      </div>

                      <button
                        className="inline-flex w-full items-center justify-center rounded-[8px] border border-[color:var(--card-border)] bg-[color:var(--surface-soft)] px-2 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.1em] text-[color:var(--text-soft)] transition hover:bg-[color:var(--surface-hover-strong)] hover:text-[color:var(--text-main)]"
                        onClick={() => {
                          navigateToHash('#components/alert-dialog')
                          setAccountMenuOpen(false)
                        }}
                        type="button"
                      >
                        {language === 'pt' ? 'Abrir componente' : 'Open component'}
                      </button>
                    </div>
                  </div>
                ) : null}
            </div>
          }
        />
        </div>

        <div className="relative min-h-screen w-full transition-[padding] duration-200" style={{ paddingLeft: isSidebarPinned ? `${sidebarOffset}px` : undefined }}>
          <div className="mx-auto w-full max-w-[1000px] px-3 pb-6 pt-3 sm:p-2">
            <div className="route-enter flex min-h-[calc(100vh-2rem)] flex-col" key={routeKey}>
              {route.page === 'landing' ? (
                <LandingPage
                  onNavigateToHash={navigateToHash}
                  onOpenComponents={() => navigateToHash('#components')}
                  onOpenDocs={() => navigateToHash('#docs')}
                />
              ) : (
                <DocsPage
                  docs={componentDocs}
                  docPage={selectedDocPage}
                  docPages={docsPages}
                  onBackHome={() => navigateToHash('#landing')}
                  page={route.page}
                  selectedComponentGroup={selectedComponentGroup}
                  selectedDoc={selectedDoc}
                />
              )}
            </div>
          </div>
        </div>
        </main>
      </SiteBackgroundProvider>
    </LocaleProvider>
  )
}

export default App

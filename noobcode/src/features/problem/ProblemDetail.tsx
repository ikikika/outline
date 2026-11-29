import { useEffect, useRef, useState } from 'react'
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels'
import type { LanguageId, Problem } from '../../content/schema'
import { Tabs } from '../../components/Tabs'
import { useProgressStore } from '../../store/useProgressStore'
import { useSolutionStore } from '../../store/useSolutionStore'
import { useSettingsStore } from '../../store/useSettingsStore'
import { useRunner } from '../runner/useRunner'
import { analyzeCode } from '../analysis/engine'
import { buildReview } from '../analysis/classify'
import { enhanceReview } from '../review/aiReview'
import { CodeEditor } from '../editor/CodeEditor'
import { LanguageSelect } from '../editor/LanguageSelect'
import { ResultsPanel } from '../results/ResultsPanel'
import { StepViewer } from '../steps/StepViewer'
import { ProblemDescription } from './ProblemDescription'
import { ReviewPanel } from '../review/ReviewPanel'
import { HistoryPanel } from '../review/HistoryPanel'
import { ScratchPanel } from '../scratch/ScratchPanel'
import { useMediaQuery } from '../../lib/useMediaQuery'

type RightTab = 'code' | 'walkthrough' | 'results' | 'review' | 'history' | 'scratch'

const WALKTHROUGH_TAB = { id: 'walkthrough', label: 'Walkthrough' } as const
const MORE_TAB = { id: 'more', label: '...' } as const

const ALL_RIGHT_TABS = [
  { id: 'code', label: 'Code' },
  WALKTHROUGH_TAB,
  { id: 'results', label: 'Results' },
  { id: 'review', label: 'Review' },
  { id: 'history', label: 'History' },
  { id: 'scratch', label: 'Scratch' },
] as const

type MobilePane = 'problem' | 'workspace'

const MOBILE_PANES = [
  { id: 'problem', label: 'Problem' },
  { id: 'workspace', label: 'Workspace' },
] as const

export function ProblemDetail({ problem }: { problem: Problem }) {
  const [rightTab, setRightTab] = useState<RightTab>('walkthrough')
  const [showAllTabs, setShowAllTabs] = useState(false)
  const [walkthroughFullscreen, setWalkthroughFullscreen] = useState(false)
  const [mobilePane, setMobilePane] = useState<MobilePane>('problem')

  // Stack vs side-by-side; also drives the mobile full-screen pane tabs.
  const isWide = useMediaQuery('(min-width: 768px)')

  const switchRightTab = (tab: RightTab) => {
    if (tab !== 'walkthrough') setShowAllTabs(true)
    setRightTab(tab)
  }

  const onRightTabChange = (id: string) => {
    if (id === 'more') {
      setShowAllTabs((expanded) => {
        if (expanded && rightTab !== 'walkthrough') setRightTab('walkthrough')
        return !expanded
      })
      return
    }
    setRightTab(id as RightTab)
  }

  const visibleRightTabs = showAllTabs
    ? [...ALL_RIGHT_TABS, MORE_TAB]
    : [WALKTHROUGH_TAB, MORE_TAB]

  const lastLanguage = useProgressStore((s) => s.lastLanguage)
  const setLastLanguage = useProgressStore((s) => s.setLastLanguage)
  const saveCode = useProgressStore((s) => s.saveCode)
  const markSolved = useProgressStore((s) => s.markSolved)
  const updateSchedule = useProgressStore((s) => s.updateSchedule)
  const recordAttempt = useProgressStore((s) => s.recordAttempt)
  const storeReview = useProgressStore((s) => s.storeReview)
  const setLastRun = useProgressStore((s) => s.setLastRun)

  const language = useSolutionStore((s) => s.activeLanguage)
  const setLanguage = useSolutionStore((s) => s.setLanguage)
  const resetForProblem = useSolutionStore((s) => s.resetForProblem)

  const aiEnabled = useSettingsStore((s) => s.aiEnabled)
  const apiKey = useSettingsStore((s) => s.apiKey)
  const model = useSettingsStore((s) => s.model)

  const { run, interrupt, status, result, loadingMessage } = useRunner()

  // On problem mount, reset the solution viewer to the persisted language.
  // Intentionally keyed on `problem.slug` only: this should run once per problem,
  // not every time `lastLanguage`/`resetForProblem` identity changes (which would
  // clobber an in-progress language switch). Those are read fresh on each slug
  // change, so omitting them is correct here.
  useEffect(() => {
    resetForProblem(lastLanguage)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [problem.slug])

  // Reactive: re-renders when this slug+language code changes (e.g. on Reset).
  const savedValue = useProgressStore((s) => s.savedCode[`${problem.slug}:${language}`])
  const code = savedValue || problem.starterCode[language]

  const onChangeCode = (value: string) => saveCode(problem.slug, language, value)

  const onChangeLanguage = (lang: LanguageId) => {
    setLanguage(lang)
    setLastLanguage(lang)
  }

  const onReset = () => {
    saveCode(problem.slug, language, problem.starterCode[language])
  }

  const handleRun = async (sampleOnly: boolean) => {
    if (!isWide) setMobilePane('workspace')
    switchRightTab('results')
    const fnName = problem.functionName[language]
    const userCode = code
    const tests = sampleOnly ? problem.tests.filter((t) => !t.hidden) : problem.tests

    const runResult = await run({
      language,
      userCode,
      functionName: fnName,
      tests,
      kind: problem.kind,
      compare: problem.compare,
      io: problem.io,
    })
    if (sampleOnly || !runResult) return

    const passed = runResult.passed
    if (passed) markSolved(problem.slug)
    updateSchedule(problem.slug, passed)
    setLastRun(problem.slug, {
      passed: runResult.cases.filter((c) => c.passed).length,
      total: runResult.cases.length,
    })

    // Fire-and-forget review pipeline.
    void (async () => {
      try {
        const features = await analyzeCode(language, userCode, fnName)
        const heuristicReview = buildReview(features, problem)
        recordAttempt({
          slug: problem.slug,
          timestamp: Date.now(),
          passed,
          approachUsed: heuristicReview.approachUsed,
          language,
          code: userCode,
        })
        storeReview(problem.slug, heuristicReview)

        if (aiEnabled && apiKey) {
          const enhanced = await enhanceReview(
            heuristicReview,
            { problemTitle: problem.title, language, userCode, passed },
            { apiKey, model },
            {
              // Stream prose into the panel as it arrives.
              onDelta: (proseSoFar) =>
                storeReview(problem.slug, { ...heuristicReview, prose: proseSoFar, source: 'ai' }),
            },
          )
          storeReview(problem.slug, enhanced)
        }
      } catch {
        // Review is best-effort; ignore failures.
      }
    })()
  }

  const busy = status === 'loading' || status === 'running'

  // Ctrl/Cmd+Enter runs all tests. A ref keeps the listener stable while
  // always invoking the latest handler.
  const runRef = useRef(handleRun)
  runRef.current = handleRun
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault()
        if (!(status === 'loading' || status === 'running')) void runRef.current(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [status])

  // Escape exits the fullscreen Walkthrough.
  useEffect(() => {
    if (!walkthroughFullscreen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWalkthroughFullscreen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [walkthroughFullscreen])

  // The Walkthrough renders the step-by-step solution viewer. It can be popped
  // into a full-viewport overlay (desktop + mobile) via the fullscreen toggle.
  const walkthrough = (
    <StepViewer
      solutions={problem.solutions}
      language={language}
      onChangeLanguage={onChangeLanguage}
      problemTitle={problem.title}
      isFullscreen={walkthroughFullscreen}
      onToggleFullscreen={() => setWalkthroughFullscreen((f) => !f)}
    />
  )

  const leftPanel = (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1">
        <ProblemDescription problem={problem} />
      </div>
    </div>
  )

  const rightPanel = (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b border-line p-2">
        <LanguageSelect value={language} onChange={onChangeLanguage} />
        <button
          onClick={onReset}
          className="rounded-md border border-line px-2.5 py-1 text-xs text-fg-muted hover:text-fg"
        >
          Reset
        </button>
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => handleRun(true)}
            disabled={busy}
            className="rounded-md border border-line px-3 py-1 text-xs font-medium text-fg hover:bg-surface-raised disabled:opacity-50"
          >
            Run Sample
          </button>
          {busy ? (
            <button
              onClick={() => interrupt(language)}
              className="rounded-md border border-fail px-3 py-1 text-xs font-medium text-fail hover:bg-fail-surface"
            >
              Stop
            </button>
          ) : (
            <button
              onClick={() => handleRun(false)}
              title="Run all tests (Ctrl/Cmd+Enter)"
              className="flex items-center gap-1.5 rounded-md bg-accent px-3 py-1 text-xs font-medium text-accent-contrast hover:bg-accent-hover"
            >
              Run All
              <kbd className="rounded border border-accent-contrast/40 px-1 text-[10px] font-normal opacity-80">
                ⌘⏎
              </kbd>
            </button>
          )}
        </div>
      </div>

      <Tabs tabs={visibleRightTabs} active={rightTab} onChange={onRightTabChange} />

      <div className="min-h-0 flex-1">
        {rightTab === 'code' && (
          <CodeEditor value={code} language={language} onChange={onChangeCode} />
        )}
        {rightTab === 'walkthrough' && !walkthroughFullscreen && walkthrough}
        {rightTab === 'results' && (
          <ResultsPanel status={status} result={result} loadingMessage={loadingMessage} />
        )}
        {rightTab === 'review' && <ReviewPanel slug={problem.slug} />}
        {rightTab === 'history' && <HistoryPanel problem={problem} language={language} />}
        {rightTab === 'scratch' && <ScratchPanel problem={problem} language={language} />}
      </div>
    </div>
  )

  return (
    <>
      {isWide ? (
        <PanelGroup direction="horizontal" className="h-full">
          <Panel defaultSize={48} minSize={20}>
            {leftPanel}
          </Panel>
          <PanelResizeHandle className="w-1.5 bg-line/40 transition-colors hover:bg-accent" />
          <Panel defaultSize={52} minSize={20}>
            {rightPanel}
          </Panel>
        </PanelGroup>
      ) : (
        <div className="flex h-full flex-col">
          <Tabs
            tabs={[...MOBILE_PANES]}
            active={mobilePane}
            onChange={(id) => setMobilePane(id as MobilePane)}
          />
          <div className="min-h-0 flex-1">{mobilePane === 'problem' ? leftPanel : rightPanel}</div>
        </div>
      )}

      {walkthroughFullscreen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-surface">{walkthrough}</div>
      )}
    </>
  )
}

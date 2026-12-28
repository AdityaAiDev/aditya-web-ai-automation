import { useMemo, useState } from 'react';
import { ArrowRight, BarChart3, TrendingUp } from 'lucide-react';
import { ALGO_DEMO_SCENARIOS, AlgoFilterScenario } from '../data/portfolioData';

interface AlgoPnlDemoProps {
  onBuildAlgoClick: () => void;
}

function formatUsd(amount: number): string {
  const sign = amount >= 0 ? '+' : '-';
  return `${sign}$${Math.abs(amount).toLocaleString('en-US')}`;
}

export function AlgoPnlDemo({ onBuildAlgoClick }: AlgoPnlDemoProps) {
  const [activeId, setActiveId] = useState<AlgoFilterScenario['id']>('combined');
  const [compareBaseline, setCompareBaseline] = useState<boolean>(true);

  const baseline = ALGO_DEMO_SCENARIOS[0];
  const activeScenario = useMemo(
    () => ALGO_DEMO_SCENARIOS.find((item) => item.id === activeId) ?? ALGO_DEMO_SCENARIOS[0],
    [activeId]
  );

  // Determine symmetric scale so positive and negative bars align cleanly across all scenarios
  const maxAbsWeekPnl = 3400;
  const maxAbsTotalPnl = 7200;

  const deltaVsOriginal = activeScenario.totalPnl - baseline.totalPnl;

  return (
    <section
      id="algo-demo"
      aria-labelledby="algo-demo-heading"
      className="scroll-mt-20 border-t border-slate-200 dark:border-slate-800/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1222]">
          {/* Header & Filter Controls */}
          <div className="border-b border-slate-200 dark:border-slate-800 px-6 py-6 sm:px-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-cyan-400">
                  <BarChart3 className="h-4 w-4" aria-hidden="true" />
                  <span>Interactive Python Algo Performance Demo</span>
                </p>
                <h3
                  id="algo-demo-heading"
                  className="mt-2 text-balance font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl"
                >
                  See how multi-filter gating transforms weekly PnL stability.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Toggle individual strategy filters below to compare weekly equity performance,
                  trade selectivity, and drawdown control on a 3-week Nifty equities sample.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCompareBaseline((prev) => !prev)}
                aria-pressed={compareBaseline}
                className="self-start lg:self-end rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 dark:hover:border-cyan-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                {compareBaseline ? 'Hide Original Baseline' : 'Compare vs Original'}
              </button>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Algorithm filter presets"
              className="mt-6 flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/90 dark:bg-slate-950/80 p-1.5"
            >
              {ALGO_DEMO_SCENARIOS.map((scenario) => {
                const isSelected = scenario.id === activeScenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(scenario.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      isSelected
                        ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {scenario.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Chart + Week-Wise Summary Grid */}
          <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
            {/* Left: Live Comparison Bar Chart */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">
                    {activeScenario.label}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono text-indigo-600 dark:text-cyan-400">Active Filter</span>
                    {compareBaseline && activeScenario.id !== 'original' && (
                      <>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>Ghost Bar: Original (No Filter)</span>
                      </>
                    )}
                  </p>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {activeScenario.description}
                </p>

                {/* Bidirectional Comparison Bar Chart (Week 1, Week 2, Week 3, Total) */}
                <div className="mt-7 rounded-xl border border-slate-200 dark:border-slate-800/90 bg-slate-50/80 dark:bg-[#080E1B] p-5">
                  <div className="grid grid-cols-4 gap-3 sm:gap-5">
                    {[
                      ...activeScenario.weeks.map((w, idx) => ({
                        label: w.week,
                        value: w.pnl,
                        baselineValue: baseline.weeks[idx].pnl,
                        maxScale: maxAbsWeekPnl,
                        isTotal: false,
                      })),
                      {
                        label: 'Total',
                        value: activeScenario.totalPnl,
                        baselineValue: baseline.totalPnl,
                        maxScale: maxAbsTotalPnl,
                        isTotal: true,
                      },
                    ].map((col) => {
                      const posHeight =
                        col.value > 0 ? Math.min(100, Math.round((col.value / col.maxScale) * 100)) : 0;
                      const negHeight =
                        col.value < 0
                          ? Math.min(100, Math.round((Math.abs(col.value) / col.maxScale) * 100))
                          : 0;

                      const basePosHeight =
                        col.baselineValue > 0
                          ? Math.min(100, Math.round((col.baselineValue / col.maxScale) * 100))
                          : 0;
                      const baseNegHeight =
                        col.baselineValue < 0
                          ? Math.min(
                              100,
                              Math.round((Math.abs(col.baselineValue) / col.maxScale) * 100)
                            )
                          : 0;

                      const showGhost = compareBaseline && activeScenario.id !== 'original';

                      return (
                        <div key={col.label} className="flex flex-col items-center">
                          {/* Value Label */}
                          <span
                            className={`mb-2 font-mono text-xs font-semibold tabular-nums ${
                              col.value >= 0
                                ? 'text-indigo-700 dark:text-cyan-300'
                                : 'text-rose-600 dark:text-rose-400'
                            }`}
                          >
                            {formatUsd(col.value)}
                          </span>

                          {/* Positive Half (above zero axis) */}
                          <div className="flex h-28 w-full items-end justify-center gap-1.5 border-b border-slate-300 dark:border-slate-700 pb-0.5">
                            {showGhost && (
                              <div className="flex h-full w-4 sm:w-5 items-end">
                                <div
                                  title={`Original ${col.label}: ${formatUsd(col.baselineValue)}`}
                                  className="w-full origin-bottom rounded-t bg-slate-300 dark:bg-slate-700/80 transition-transform duration-300 ease-out"
                                  style={{
                                    height: '100%',
                                    transform: `scaleY(${basePosHeight / 100})`,
                                  }}
                                />
                              </div>
                            )}
                            <div className="flex h-full w-7 sm:w-9 items-end">
                              <div
                                className={`w-full origin-bottom rounded-t transition-transform duration-300 ease-out ${
                                  col.isTotal
                                    ? 'bg-gradient-to-t from-indigo-600 to-cyan-400'
                                    : 'bg-gradient-to-t from-indigo-600/90 to-cyan-500/90'
                                }`}
                                style={{
                                  height: '100%',
                                  transform: `scaleY(${posHeight / 100})`,
                                }}
                              />
                            </div>
                          </div>

                          {/* Negative Half (below zero axis) */}
                          <div className="flex h-16 w-full items-start justify-center gap-1.5 pt-0.5">
                            {showGhost && (
                              <div className="flex h-full w-4 sm:w-5 items-start">
                                <div
                                  title={`Original ${col.label}: ${formatUsd(col.baselineValue)}`}
                                  className="w-full origin-top rounded-b bg-slate-300 dark:bg-slate-700/80 transition-transform duration-300 ease-out"
                                  style={{
                                    height: '100%',
                                    transform: `scaleY(${baseNegHeight / 100})`,
                                  }}
                                />
                              </div>
                            )}
                            <div className="flex h-full w-7 sm:w-9 items-start">
                              <div
                                className="w-full origin-top rounded-b bg-rose-500/85 dark:bg-rose-500/80 transition-transform duration-300 ease-out"
                                style={{
                                  height: '100%',
                                  transform: `scaleY(${negHeight / 100})`,
                                }}
                              />
                            </div>
                          </div>

                          <span
                            className={`mt-2 text-xs font-semibold ${
                              col.isTotal
                                ? 'text-slate-950 dark:text-white'
                                : 'text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            {col.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Risk KPI Strip */}
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800 pt-5">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Profit Factor</p>
                  <p className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white tabular-nums">
                    {activeScenario.profitFactor.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Max Drawdown</p>
                  <p className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white tabular-nums">
                    {activeScenario.maxDrawdown}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Win Rate</p>
                  <p className="mt-1 font-display text-xl font-bold text-indigo-600 dark:text-cyan-300 tabular-nums">
                    {activeScenario.winRate.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Week-Wise PnL Summary Table */}
            <div className="lg:col-span-5 flex flex-col justify-between border-t border-slate-200 dark:border-slate-800 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-slate-950 dark:text-white">
                    Week-Wise PnL Summary
                  </h4>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {activeScenario.totalTrades} trades
                  </span>
                </div>

                <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                  {activeScenario.weeks.map((row) => (
                    <div key={row.week} className="py-3.5">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">
                          {row.week}
                        </span>
                        <span
                          className={`font-mono text-sm font-semibold tabular-nums ${
                            row.pnl >= 0
                              ? 'text-indigo-700 dark:text-cyan-300'
                              : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {formatUsd(row.pnl)}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                        <span className="truncate">{row.note}</span>
                        <span className="font-mono tabular-nums shrink-0">
                          {row.trades} trades · {row.winRate.toFixed(1)}% WR
                        </span>
                      </div>
                    </div>
                  ))}

                  {/* Total Summary Row */}
                  <div className="bg-slate-50 dark:bg-slate-900/60 px-3 py-4 -mx-3 rounded-lg mt-2">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-display text-sm font-bold text-slate-950 dark:text-white">
                        Total Net PnL
                      </span>
                      <span className="font-mono text-lg font-bold text-indigo-600 dark:text-cyan-300 tabular-nums">
                        {formatUsd(activeScenario.totalPnl)}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1">
                        <TrendingUp className="h-3.5 w-3.5 text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
                        {activeScenario.id === 'original'
                          ? 'Baseline unfiltered reference'
                          : `${formatUsd(deltaVsOriginal)} vs Original`}
                      </span>
                      <span className="font-mono tabular-nums">
                        {activeScenario.totalTrades} total trades
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Simulated walk-forward sample for illustration. Custom builds are tested on your
                  exact market instruments and broker fees.
                </p>
                <button
                  type="button"
                  onClick={onBuildAlgoClick}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-indigo-500 hover:to-cyan-500 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <span>Build a Custom Algo Strategy</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

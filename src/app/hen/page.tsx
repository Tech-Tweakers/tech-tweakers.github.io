import { Section } from "@/components/layout/Section";
import Link from "next/link";
import {
  Pickaxe,
  MessageSquare,
  Check,
  Bird,
  ShieldCheck,
  Vault,
  Hand,
  X,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Miner — Golden Hen Suite | Tech Tweakers",
  description:
    "Mine SOL from volatility. A non-custodial, sell-only engine on Solana that sells SOL into strength, buys it back cheaper, and knows when to stop. In one live 30-day run the wallet ended with 32% more SOL while the price fell 34%; the engine itself was behind about 0.22 SOL of the 0.78.",
};

const mechanics = [
  {
    step: "01 · pickaxe",
    title: "Swings into strength",
    body: "Price climbs, the engine sells SOL into the move and marks a vein: the price where it will rebuy cheaper. The pickaxe of the whole operation.",
  },
  {
    step: "02 · vein",
    title: "Marks the vein and waits",
    body: "You don't dig down to the vein; the price has to fall to it. A vein that isn't reached in time keeps waiting, with the capital already free. Most are reached; some expire as duds, and we count those too.",
  },
  {
    step: "03 · struck",
    title: "Strikes when the rock falls",
    body: "Price falls to the mark and the vein is struck: the SOL comes back cheaper than it was sold. A late haul, not a loss.",
  },
  {
    step: "04 · ore",
    title: "Stores the ore",
    body: "Every struck vein leaves a haul behind. The surplus is swept off the table into an on-chain vault — mined ore, stored.",
  },
];

const competitors = [
  { feature: "Runs on Solana", grid: false, hen: true },
  { feature: "Non-custodial (your keys)", grid: "some", hen: true },
  { feature: "Knows when to stop", grid: false, hen: true },
  { feature: "No fixed price range to break", grid: false, hen: true },
  { feature: "Live on-chain for 9+ months", grid: false, hen: true },
];

const sweepers = [
  {
    tag: "USDC sweeper",
    icon: Vault,
    title: "Stores the surplus ore",
    body: "A background loop watches the wallet's total against the run's baseline. Whatever sits above the line is real, realized gain — swept into the savings vault, out of the line of fire. The operational wallet always returns to baseline; only the excess leaves.",
  },
  {
    tag: "composition rescue",
    icon: Bird,
    title: "Keeps the wallet ready",
    body: "An independent loop keeps the wallet's SOL/USDC balance aligned to the regime — enough SOL to ride an upswing, enough USDC to rebuy on the dip. The engine arrives at every opportunity with ammunition, instead of caught empty.",
  },
];

const proofPoints = [
  {
    title: "The rally is its weak spot, and we show it",
    body: "A sell-only engine sells into strength, so a fast rally outruns it. In that run SOL jumped 19% in two days, from $65.85 to $78.29, and the mined total dropped from +0.787 to +0.454 SOL, about 40% given back on paper. Then the price fell back to the waiting veins and the number recovered to +0.784. Eight veins expired as duds, never struck. We would rather you see that than a straight line.",
  },
  {
    title: "The ruler is SOL, not the dollar",
    body: "Net worth measured in SOL-equivalent against baseline. A dollar figure falling while SOL falls isn't a loss — it's the ruler shrinking. The question is simple: more SOL at the end, or not.",
  },
  {
    title: "Where the number comes from",
    body: "Of the +0.784 SOL, about +0.224 is the engine itself, measured against just holding the same mix. About +0.560 is idle USDC that bought more SOL because the price fell. In dollars, cashing out at the end would have been −$32.60. We show all three because one number alone misleads.",
  },
  {
    title: "Not a promise of profit",
    body: "It's a machine that mines volatility and sometimes pays a toll to exist. Honest by construction — the duds and the rally show too.",
  },
];

const stack = [
  "Go",
  "XCT Protocol",
  "Jupiter",
  "Solana",
  "Kubernetes",
  "Self-custody",
  "Pyth",
];

export default function HenPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <Section className="bg-linear-to-br from-primary/5 via-background to-background py-20">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary backdrop-blur-sm">
            <Pickaxe className="mr-2 h-4 w-4" />
            Golden Hen Suite · Mining Engine
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-balance">
            Sells into strength.
            <br />
            <span className="text-primary">Rebuys cheaper. Waits.</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
            In one real 30-day run the price of SOL fell 34% and the wallet
            ended with{" "}
            <strong className="text-foreground">32% more SOL</strong>, counted
            in SOL. About a third of that was the engine; the rest was idle
            USDC buying a falling price. All three rulers are below. Not a
            prediction. Not a backtest. A real engine, running live on Solana,
            mining volatility instead of betting on direction.
          </p>
          <p className="text-base text-muted-foreground max-w-3xl">
            You&apos;re holding SOL anyway. It&apos;s sitting there doing
            nothing. <strong className="text-foreground">Miner</strong> turns
            the market&apos;s chop into more of the coin you already hold — and,
            unlike a trading bot, it reads its own unreached veins as a signal to
            stop swinging and wait, instead of bleeding into a trend.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
            >
              <MessageSquare className="mr-2 h-4 w-4" />
              Talk to Us
            </Link>
            <Link
              href="#how"
              className="inline-flex items-center justify-center rounded-md border bg-background px-6 py-3 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              See how it works
            </Link>
          </div>
        </div>
      </Section>

      {/* The one thing — it knows when to stop */}
      <Section className="bg-linear-to-br from-primary/10 via-muted/40 to-muted/20">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-3">
            <div className="text-sm font-semibold uppercase tracking-wider text-primary">
              The one thing
            </div>
            <h2 className="text-3xl font-bold tracking-tight">
              Most bots keep digging a barren vein. This one reads itself.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-xl border bg-card p-7 space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/10 text-red-500">
                <X className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-[15px]">
                The classic bot stalls where it shouldn&apos;t
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                A grid bot works beautifully in a choppy market and struggles in a
                trend — it keeps selling into a rally, piling up stuck positions
                until the wallet runs dry. Some pause on a price band or a
                cooldown, but they react to the chart, not to what&apos;s
                actually happening to their own positions.
              </p>
            </div>

            <div className="rounded-xl border border-primary/30 bg-primary/5 p-7 space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Hand className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-[15px]">Miner reads itself</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                When its own veins start piling up unreached, that&apos;s an
                internal signal it&apos;s mining against the tide. So the
                pickaxe stops — it opens nothing, preserves capital, and waits
                for the market to turn. No fixed range to break out of. It reacts to what has
                already happened to <em>itself</em>, not to a prediction.
              </p>
            </div>
          </div>

          <p className="text-center text-sm font-mono text-muted-foreground">
            you don&apos;t dig down to the vein — the price has to fall to it.
            the behavior wasn&apos;t designed. it emerged.
          </p>
        </div>
      </Section>

      {/* How it works */}
      <Section
        className="bg-linear-to-br from-primary/5 via-background to-background"
        id="how"
      >
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="space-y-4">
            <div className="text-sm font-semibold uppercase tracking-wider text-primary">
              How it works
            </div>
            <h2 className="text-3xl font-bold tracking-tight">
              A machine that mines volatility, move by move.
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Miner doesn&apos;t predict direction — it extracts SOL from the
              market&apos;s movement itself. It sells into the highs and rebuys
              cheaper on the turn, and keeps the ammunition ready for the next
              swing. Each move only has to happen without a loss — the result
              comes from the accumulation, not from being right.
            </p>
          </div>

          <figure className="space-y-3">
            <svg
              viewBox="0 0 720 200"
              role="img"
              aria-labelledby="haul-title"
              className="w-full h-auto text-muted-foreground"
            >
              <title id="haul-title">
                One haul: SOL sold at $92.91, a vein marked $0.60 below, the
                price falls to it and the vein is struck.
              </title>
              <line
                x1="260"
                y1="118"
                x2="660"
                y2="118"
                className="stroke-primary"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <polyline
                points="20,160 90,142 150,118 205,84 260,56 320,74 372,66 428,92 480,82 540,108 590,118 650,128"
                fill="none"
                className="stroke-foreground"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <circle cx="260" cy="56" r="5" className="fill-foreground" />
              <circle cx="590" cy="118" r="6" className="fill-primary" />
              <g className="fill-current font-mono" fontSize="12">
                <text x="270" y="44">
                  sold 1.276 SOL @ $92.91
                </text>
                <text x="270" y="140">
                  vein $92.31 (−$0.60)
                </text>
                <text x="700" y="164" textAnchor="end" className="fill-primary">
                  struck 4 h later · +$0.665 net
                </text>
                <text x="20" y="188">
                  Oct 29, 21:29
                </text>
              </g>
            </svg>
            <figcaption className="font-mono text-xs text-muted-foreground">
              One real haul from the run below, drawn schematically. The rock
              (price) fell to the vein; the miner never chased it.
            </figcaption>
          </figure>

          <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {mechanics.map((m) => (
              <li key={m.step} className="space-y-1.5 border-t pt-4">
                <div className="text-xs font-mono text-primary">{m.step}</div>
                <h4 className="font-semibold">{m.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {m.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* The vault — sweepers */}
      <Section className="bg-linear-to-br from-primary/10 via-muted/40 to-muted/20 ">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="space-y-4">
            <div className="text-sm font-semibold uppercase tracking-wider text-primary">
              The vault
            </div>
            <h2 className="text-3xl font-bold tracking-tight">
              The ore doesn&apos;t stay in the line of fire.
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Mining isn&apos;t enough — the surplus has to be stored. Two
              independent loops run in the background: one sweeps realized
              gain into a savings vault, the other keeps the working wallet in
              the right SOL/USDC balance for the current regime. Grow it, store
              it, stay ready.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {sweepers.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.tag}
                  className="rounded-lg border bg-card p-6 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-mono text-muted-foreground">
                      {s.tag}
                    </span>
                  </div>
                  <h4 className="font-semibold">{s.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {s.body}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="rounded-lg border border-dashed bg-card/50 p-6 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
              <Vault className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold">Treasury</h4>
                <span className="text-[10px] font-mono uppercase tracking-wider rounded bg-muted px-2 py-0.5 text-muted-foreground">
                  coming soon
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The vault isn&apos;t the end of the line. A sibling engine takes
                over the savings and manages it like a treasurer — preserving
                the stored ore and putting even the saved capital to
                work. Two engines, one suite: Miner grows it, Treasury guards
                it.
              </p>
            </div>
          </div>

          <p className="text-center text-sm font-mono text-muted-foreground">
            the vault is the product — the result is on-chain, not in a
            P&amp;L line.
          </p>
        </div>
      </Section>

      {/* The proof */}
      <Section className="bg-linear-to-br from-primary/5 via-background to-background ">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="space-y-4">
            <div className="text-sm font-semibold uppercase tracking-wider text-primary">
              The proof
            </div>
            <h2 className="text-3xl font-bold tracking-tight">
              Not a backtest. Not a promise. A run.
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Anyone can claim a number. Miner proves it on-chain: every move is
              a real swap, every sweep a real transaction, the whole ledger
              reconcilable against the blockchain down to a gas-and-dust gap of
              cents. It runs live, with real capital, through bull, bear, and
              lateral, and it does not chase: a vein that is not reached
              waits for the rock instead of being forced. Not a demo that
              never faced the market.
            </p>
          </div>

          {/* Real run stat block */}
          <div className="rounded-xl border bg-card p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm font-semibold">One real run</span>
              <span className="font-mono text-xs text-muted-foreground">
                Oct 26 – Nov 25, 2026 · 30 days
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <div className="text-3xl font-bold text-primary">+32%</div>
                <div className="text-xs text-muted-foreground mt-1">
                  more SOL, measured in SOL
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-red-500">−34%</div>
                <div className="text-xs text-muted-foreground mt-1">
                  SOL price over the same days
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold">263</div>
                <div className="text-xs text-muted-foreground mt-1">
                  hauls closed
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold">+9%</div>
                <div className="text-xs text-muted-foreground mt-1">
                  the engine itself, vs holding the same mix
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mt-6 border-t pt-5">
              Three rulers, one run. In SOL the wallet grew{" "}
              <strong className="text-foreground">+0.784 SOL</strong>. Against
              just holding the same mix, the engine added{" "}
              <strong className="text-foreground">+0.224 SOL</strong>; the rest
              is idle USDC that bought more SOL as the price fell. In dollars,
              cashing out at the end would have been{" "}
              <strong className="text-foreground">−$32.60</strong>. The ruler is
              SOL, not the dollar: the price fell, the coin count rose. Later
              runs, in a narrow sideways market, have been slower; we will
              publish them the same way when they close.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-start">
            {/* Comparison table */}
            <div className="rounded-xl border bg-card overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3.5 border-b bg-muted font-mono text-xs text-muted-foreground">
                <span>vs. the typical grid bot</span>
                <span>on-chain</span>
              </div>
              <div className="divide-y">
                {competitors.map((c) => (
                  <div
                    key={c.feature}
                    className="flex items-center justify-between px-5 py-3 text-sm"
                  >
                    <span className="text-muted-foreground pr-4">
                      {c.feature}
                    </span>
                    <span className="flex items-center gap-4 shrink-0 font-mono text-xs">
                      <span className="w-14 text-center">
                        {c.grid === true ? (
                          <Check className="h-4 w-4 text-green-500 inline" />
                        ) : c.grid === "some" ? (
                          <span className="text-muted-foreground">some</span>
                        ) : (
                          <X className="h-4 w-4 text-red-500/60 inline" />
                        )}
                      </span>
                      <span className="w-14 text-center">
                        <Check className="h-4 w-4 text-primary inline" />
                      </span>
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-end px-5 py-2.5 gap-4 font-mono text-[10px] uppercase tracking-wider text-muted-foreground bg-muted/40">
                  <span className="w-14 text-center">grid</span>
                  <span className="w-14 text-center text-primary">miner</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {proofPoints.map((p) => (
                <div key={p.title} className="flex gap-3">
                  <span className="flex-shrink-0 mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-green-500/15 text-green-500">
                    <Check className="h-4 w-4" />
                  </span>
                  <div>
                    <strong className="block text-[15px] mb-0.5">
                      {p.title}
                    </strong>
                    <span className="text-sm text-muted-foreground leading-relaxed">
                      {p.body}
                    </span>
                  </div>
                </div>
              ))}
              <div className="flex flex-wrap gap-2 pt-2">
                {stack.map((t) => (
                  <span
                    key={t}
                    className="bg-muted px-2.5 py-1 rounded text-xs font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section className="bg-linear-to-br from-primary/10 via-muted/40 to-muted/20">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <div className="text-sm font-semibold uppercase tracking-wider text-primary">
            Built it. Ran it. Still running.
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-balance">
            More of the coin you already hold — while the market falls.
          </h2>
          <p className="text-lg text-muted-foreground">
            It sounds a little absurd. That&apos;s why it&apos;s on-chain and
            not in a slide. A sealed, self-custody engine — the key lives only
            in the runtime, we never touch your money, and every move is a
            transaction anyone can verify. If that intrigues you, say hi.
          </p>
          <div className="flex justify-center pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
            >
              <MessageSquare className="mr-2 h-4 w-4" />
              Talk to Us
            </Link>
          </div>
          <div className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground pt-4">
            <ShieldCheck className="h-4 w-4" />
            self-custody by design · the key never leaves the box
          </div>
        </div>
      </Section>
    </div>
  );
}

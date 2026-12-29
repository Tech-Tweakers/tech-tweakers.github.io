import { Section } from "@/components/layout/Section";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Activity,
  CloudUpload,
  Coins,
  LifeBuoy,
  ListOrdered,
  MessagesSquare,
  RefreshCw,
  ShieldCheck,
  TriangleAlert,
  UserCheck,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cases | Tech Tweakers",
  description:
    "How we moved a trading platform to a setup that grows with demand and costs a fraction as much to run, closed it to the open internet, changed its parts without stopping it, and kept AI-written code under human review. And how we built a support assistant that only answers with text the company published.",
};

type Stat = { value: string; label: string };
type Note = { label: string; text: string };

type CaseProps = {
  icon: React.ComponentType<{ className?: string }>;
  tag: string;
  title: string;
  intro: string;
  stats?: Stat[];
  points: string[];
  note?: Note;
  basis: string;
};

function Points({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
          <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** One case: intro, key numbers, a few points, an optional note (what went wrong / not yet) and what it is based on. */
function Case({ icon: Icon, tag, title, intro, stats, points, note, basis }: CaseProps) {
  return (
    <div className="rounded-xl border bg-card shadow-sm overflow-hidden flex flex-col">
      <div className="p-8 space-y-6 flex-1">
        <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary">
          <Icon className="mr-2 h-4 w-4" />
          {tag}
        </div>
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="text-muted-foreground leading-relaxed">{intro}</p>
        {stats && (
          <div className="grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-lg border bg-background p-4">
                <div className="text-2xl font-bold tracking-tight">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        )}
        <Points items={points} />
        {note && (
          <p className="text-sm text-muted-foreground leading-relaxed flex items-start gap-3">
            <TriangleAlert className="h-4 w-4 text-primary mt-0.5 shrink-0" />
            <span>
              <strong className="text-foreground">{note.label}</strong> {note.text}
            </span>
          </p>
        )}
      </div>
      <p className="text-xs text-muted-foreground border-t px-8 py-4">{basis}</p>
    </div>
  );
}

const CASES: CaseProps[] = [
  {
    icon: Coins,
    tag: "Cost and growth · 2026",
    title: "A platform that costs less and grows with its users",
    intro:
      "A platform ran on a handful of mostly idle servers and could not safely take a sudden wave of users, right before launch. We moved it to managed Kubernetes on DigitalOcean (DOKS), which adds and removes capacity on its own, in about two weeks.",
    stats: [
      { value: "−83%", label: "cost of the first environment we moved" },
      { value: "1 → 10", label: "copies of the app, added on their own" },
    ],
    points: [
      "Measured what the old servers really used before choosing anything, and sized the new setup from that",
      "Moved the services one at a time, and switched the old servers off only after the new ones had proven themselves",
      "Capacity grows with demand and shrinks after it, so the platform only pays for what it uses",
      "Proved the path end to end with real use: a trading alert comes in, is checked and queued, and ends as a confirmed transaction on the blockchain",
    ],
    basis:
      "Cost: four servers about 6% used, at $144 a month, became one node at $24 (closer to 75% counting the traffic entry point); published prices against what we measured, for that one environment. Growth: one 10-minute test with about 520 thousand simulated alerts, scaling from 1 to 10 copies and 1 to 6 servers, turning the excess away instead of crashing. One test shows behaviour, not capacity in real use.",
  },
  {
    icon: LifeBuoy,
    tag: "Resilience · 2026",
    title: "Rebuilt in two hours, and safer than before",
    intro:
      "Everything the platform runs on, the cluster included, is written as code. We found out how well that works the hard way: a cluster was deleted by mistake, and we rebuilt it from the code, not by hand.",
    stats: [
      { value: "~2 h", label: "to rebuild everything, a real incident" },
      { value: "0", label: "data lost" },
    ],
    points: [
      "Automatic Kubernetes upgrades from the provider are off; upgrades are a deliberate step, tried first and applied in a planned window",
      "Bad settings are caught before they can reach production",
      "A production deploy needs a deliberate, typed confirmation; a second approver and required checks are the next step",
      "Monitoring runs outside the platform, so it keeps working when the platform doesn’t",
    ],
    note: {
      label: "What went wrong.",
      text: "An old change was out of date while the provider had upgraded Kubernetes on its own. The two disagreed, and a routine update deleted the cluster instead of adjusting it. All five services were back about two hours later, and a routine update can no longer delete the cluster.",
    },
    basis: "Timings come from the incident itself. The data lived outside what was deleted.",
  },
  {
    icon: Activity,
    tag: "Observability · 2026",
    title: "Seeing problems before the users do",
    intro:
      "A platform that handles trades can’t find out it is broken from a customer. Monitoring runs on its own server outside the cluster it watches, and critical alarms reach the team on Telegram.",
    stats: [
      { value: "5", label: "dashboards, written as code" },
      { value: "30 d", label: "of metrics kept, and 7 days of logs" },
    ],
    points: [
      "Metrics, logs and what the cluster itself does (restarts, failures to start) go to a separate server that stores them and raises the alarms",
      "In production, critical alerts page the team; elsewhere they stay quiet on purpose, so nobody learns to ignore them",
      "One dashboard anyone can read, one per service for developers, and others for traffic, container pressure and load tests",
      "Everything sits behind a login and is deployed by pipeline like the rest",
    ],
    note: {
      label: "Not yet.",
      text: "It shows that a service was slow or failing, not which part of the code caused it; that needs measuring inside the applications, and it is next. Warnings are on the dashboards but don’t page anyone yet.",
    },
    basis: "Everything described here runs in production today.",
  },
  {
    icon: ShieldCheck,
    tag: "Security · 2026",
    title: "Closed by default, then checked from the outside",
    intro:
      "A platform that moves money is a target. We made it reachable only through the company’s protection layer, and then went looking for the ways around it.",
    stats: [
      { value: "Every", label: "audit finding checked against the real code" },
      { value: "Deny", label: "by default, between services and from outside" },
    ],
    points: [
      "Nothing answers a direct visit to the servers; traffic has to come through the protection layer",
      "Each service can only talk to what it needs; everything else is denied by default",
      "Endpoints that only one partner should call accept that partner and nobody else",
      "An external security audit came in. We checked every finding against the real code and configuration, fixed what was real, showed evidence for what wasn’t, and kept one record of all of it",
    ],
    note: {
      label: "What went wrong.",
      text: "One gap came from a default of the cloud provider, not from anyone’s code: something internal could be reached from the open internet. We found it ourselves, proved it from the outside, closed it, and made the safe setting the default everywhere.",
    },
    basis:
      "Each item was checked from outside the system after the change, not only configured. We leave the details out of a public page on purpose.",
  },
  {
    icon: RefreshCw,
    tag: "Change · 2026",
    title: "Replacing parts while the platform keeps running",
    intro:
      "A core piece that routes traffic into the cluster was retired by its maintainers, and the company changed its name. Both had to change while trades kept flowing.",
    stats: [
      { value: "1 by 1", label: "addresses moved, each tested with real traffic" },
      { value: "34 min", label: "lost, in the one move that went wrong" },
    ],
    points: [
      "The new piece ran next to the old one, and we moved one address at a time, each tested with real traffic before the next",
      "Every move could be undone in minutes by pointing the address back",
      "The new domain was prepared next to the old one, so the final switch is a planned, reversible step",
      "Addresses that customers’ tools depend on stay alive; nothing breaks for someone who doesn’t update",
    ],
    note: {
      label: "What went wrong.",
      text: "One move went wrong: a record was typed into the wrong field, and trading alerts were lost for 34 minutes. We wrote down what happened and changed how we do it: every move now ends with a real alert test before it counts as done.",
    },
    basis: "Timings come from the platform’s own logs and the incident report we wrote afterwards.",
  },
  {
    icon: UserCheck,
    tag: "Engineering with AI · 2026",
    title: "Fast code, reviewed by people",
    intro:
      "AI tools let a small team write a lot of code very quickly. That speed has a cost when nobody can review what comes in.",
    stats: [
      { value: "~50k", label: "lines added in about a month" },
      { value: "100+", label: "files in the largest single change" },
    ],
    points: [
      "We measured it from the history instead of arguing about it: who changed what, how much at once, and what had to be fixed afterwards",
      "The team adopted rules for it: one change per commit, small enough to review, with tests written alongside the code and a test with every fix",
      "Prototypes made with AI are treated as a specification, not as code to copy into the product",
      "AI helps write and check, but it never commits, merges or deploys. A person approves every step",
    ],
    note: {
      label: "What went wrong.",
      text: "Each large change mixed layout, logic and fixes, so review turned into a formality: nobody can read twenty thousand generated lines at once. Problems got through and only showed up when the code ran.",
    },
    basis:
      "The numbers come from the project’s commit history. The rules were written by the client’s tech lead; our part was the data and the infrastructure, and making the pipeline enforce the rules is the next step.",
  },
  {
    icon: MessagesSquare,
    tag: "AI support · 2027",
    title: "An assistant that can’t make up an answer",
    intro:
      "A company wanted AI to answer customer questions, without the risk of it inventing a price or a policy. So the model never writes the answer: it picks the right page of the company’s own FAQ, and the customer reads the text the company published.",
    stats: [
      { value: "59 of 59", label: "test questions handled correctly with the model" },
      { value: "−87%", label: "text sent to the model per question" },
    ],
    points: [
      "The model only chooses between pages that exist; the code checks the choice and delivers the published text as it is",
      "When a question could mean two things, it offers a short menu instead of guessing; when it is out of scope, it says so",
      "The test set comes from the FAQ itself, so it follows the content when the content changes",
      "The model sees a short index instead of the whole FAQ, which makes each question cheaper and faster",
    ],
    note: {
      label: "Not yet.",
      text: "Customers don’t phrase things the way a FAQ does. The next step is to measure it with real, anonymized questions before it talks to anyone outside the company.",
    },
    basis:
      "One question per FAQ page, plus five checks for ambiguous, out-of-scope and trap questions. Simple word search, with no model, got 56 of the same 59 right and fell for one trap. Text sent: from about 19 thousand to 2.4 thousand tokens per question.",
  },
  {
    icon: ListOrdered,
    tag: "Reliability · 2027",
    title: "Still answering when the model doesn’t",
    intro:
      "AI models get slow, busy or unavailable. A support channel can’t. We built the assistant so that a problem with the model costs some precision, not the answer.",
    stats: [
      { value: "2", label: "ways to answer: with the model, and without it" },
      { value: "0", label: "restarts to publish new content" },
    ],
    points: [
      "Questions wait in a short queue in front of the model; when it is full or the model fails, a simple search answers instead of an error",
      "Time in the queue and time in the model are measured apart, so a busy day doesn’t look like a slow model",
      "New content is read and checked before it goes live; if anything is wrong with it, the current version keeps answering",
      "Every answer records how it was reached and, when the model was skipped, why",
    ],
    note: {
      label: "What went wrong.",
      text: "Our first version of the content update passed its tests and still couldn’t be used: another access check, earlier in the path, refused the request. Our own review caught it before release, and the test now goes through the same path as a real request.",
    },
    basis:
      "Tested by making each part fail on purpose: a full queue, a crash while answering, broken content. It has not been through a busy day with real customers yet.",
  },
  {
    icon: CloudUpload,
    tag: "Delivery · 2027",
    title: "An AI project inside the company’s own cloud",
    intro:
      "A prototype on someone’s laptop is easy. This one had to live in the company’s cloud, under its access rules and next to other teams’ systems, without getting in their way.",
    stats: [
      { value: "1", label: "script creates, checks and removes everything" },
      { value: "0", label: "passwords for the app to fetch its own image" },
    ],
    points: [
      "Everything we create is labelled, and the removal step only touches what carries that label",
      "The app proves who it is with an identity the cloud manages, so there is no password to leak or to renew",
      "Every change goes through automatic checks: build, tests and a search for leaked secrets",
      "The production branch only accepts a change approved by someone on the client’s side",
    ],
    note: {
      label: "Not yet.",
      text: "It runs there today with simple search only. Turning the model on, putting the company’s sign-in in front of it and publishing from the pipeline are the next steps.",
    },
    basis:
      "Describes a proof of concept, not a system in production. It uses the smallest setup that does the job, and grows when there is use to justify it.",
  },
];

export default function CasesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Section className="bg-linear-to-br from-primary/5 via-background to-background py-20">
        <div className="max-w-3xl mx-auto space-y-8">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Cases
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Work we did for others, with the results and with what went wrong.
            We say what each number is based on.
          </p>
        </div>
      </Section>

      <Section className="bg-linear-to-br from-primary/10 via-muted/40 to-muted/20 py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {CASES.map((c) => (
            <Case key={c.title} {...c} />
          ))}
        </div>
      </Section>

      <Section className="border-t bg-linear-to-br from-primary/5 via-background to-background">
        <div className="flex flex-col items-center text-center space-y-6 max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            Need your systems to hold up as you grow?
          </h2>
          <Link
            href="/contact"
            className="group inline-flex items-center text-primary font-medium hover:underline"
          >
            Talk to us{" "}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </Section>
    </div>
  );
}

import Link from "next/link";
import { Github, Bot, Code2, GitCommit, Shield, BookOpen } from "lucide-react";
import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import { Button } from "~/components/ui/button";

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-6 w-6" />
            <span className="text-lg font-semibold">Githubot</span>
          </div>

          <nav className="flex items-center gap-3">
            <Link href="/qa" className="text-sm hover:underline">
              Q&A
            </Link>
            <Link href="/dashboard" className="text-sm hover:underline">
              Dashboard
            </Link>
            <SignedOut>
              <SignInButton mode="modal">
                <Button size="sm">Sign in</Button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <Link href="/create">
                <Button size="sm" variant="outline">
                  Link Repo
                </Button>
              </Link>
            </SignedIn>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <div className="inline-flex items-center rounded-full border px-3 py-1 text-xs">
              Github Repository AI assistant
            </div>
            <h1 className="mt-4 text-4xl leading-tight font-bold md:text-5xl">
              Understand your repo. Ask questions. Track commits.
            </h1>
            <p className="text-muted-foreground mt-4 text-base">
              Githubot indexes your GitHub repository, generates code summaries
              and embeddings, and lets your team ask natural questions about the
              codebase. It also auto-summarizes new commits.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <SignedOut>
                <SignInButton mode="modal">
                  <Button size="lg">Get started</Button>
                </SignInButton>
                <Link
                  href="https://github.com/Ahmad-Imam/githubot"
                  target="_blank"
                >
                  <Button size="lg" variant="outline">
                    <Github className="mr-2 h-4 w-4" />
                    View on GitHub
                  </Button>
                </Link>
              </SignedOut>

              <SignedIn>
                <Link href="/dashboard">
                  <Button size="lg">Go to Dashboard</Button>
                </Link>
              </SignedIn>
            </div>
          </div>

          <div className="bg-card rounded-lg border p-4 shadow">
            <div className="bg-background rounded-md border p-4">
              <div className="flex items-center gap-2">
                <GitCommit className="h-4 w-4" />
                <span className="text-sm font-medium">
                  Latest commit summary
                </span>
              </div>
              <p className="text-muted-foreground mt-2 text-sm">
                Summaries are generated automatically when new commits are
                pushed to your linked repo.
              </p>
              <div className="bg-muted mt-4 rounded-md p-3 text-xs">
                • Updated embedding logic for better semantic search
                <br />
                • Added commit polling and diff summarization
                <br />• Minor UI refinements in the dashboard
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card border-t">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <Feature
            icon={<Code2 className="h-5 w-5" />}
            title="Code indexing"
            desc="We summarize files and generate embeddings for semantic search."
          />
          <Feature
            icon={<GitCommit className="h-5 w-5" />}
            title="Commit summaries"
            desc="New commits are diffed and summarized automatically."
          />
          <Feature
            icon={<BookOpen className="h-5 w-5" />}
            title="Ask about code"
            desc="Get step-by-step, context-aware answers from your repo."
          />
          <Feature
            icon={<Shield className="h-5 w-5" />}
            title="Team-ready"
            desc="Invite teammates and keep knowledge in one place."
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-lg border p-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-semibold">Ready to link a repo?</h2>
              <p className="text-muted-foreground mt-1">
                Create a project and start asking questions about your codebase.
              </p>
            </div>
            <div className="flex gap-3">
              <SignedOut>
                <SignInButton mode="modal">
                  <Button>Sign in to continue</Button>
                </SignInButton>
              </SignedOut>
              <SignedIn>
                <Link href="/create">
                  <Button>Link GitHub Repo</Button>
                </Link>
                <Link href="/dashboard">
                  <Button variant="outline">Open Dashboard</Button>
                </Link>
              </SignedIn>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="text-muted-foreground mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-sm">
          <span>© {new Date().getFullYear()} Githubot</span>
          <div className="flex items-center gap-4">
            <Link href="/qa" className="hover:underline">
              Q&A
            </Link>
            <Link href="/dashboard" className="hover:underline">
              Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Feature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="bg-background text-foreground rounded-lg border p-5">
      <div className="mb-3 inline-flex items-center justify-center rounded-md border p-2">
        {icon}
      </div>
      <div className="text-sm font-semibold">{title}</div>
      <div className="text-muted-foreground mt-1 text-sm">{desc}</div>
    </div>
  );
}

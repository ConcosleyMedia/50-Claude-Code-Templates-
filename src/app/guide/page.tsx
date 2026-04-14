export default function GuidePage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 text-xs font-semibold text-violet-300 uppercase tracking-widest mb-5">
          <span className="w-1.5 h-1.5 bg-violet-400 rounded-full" />
          Setup Guide
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
          How to Use Your Blueprint
        </h1>
        <p className="text-white/40 text-base">
          Each blueprint kit is designed to work with AI coding assistants.
          Download a kit, point your agent at it, and start building.
        </p>
      </div>

      <div className="space-y-12">
        {/* Step 1 */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-sm font-bold shrink-0">
              1
            </span>
            <h2 className="text-xl font-bold">Download &amp; Unzip</h2>
          </div>
          <div className="ml-11 space-y-3 text-white/50 text-[15px] leading-relaxed">
            <p>
              Pick a blueprint from the dashboard and download the{" "}
              <code className="bg-white/5 px-1.5 py-0.5 rounded text-[13px] text-white/60">
                .zip
              </code>{" "}
              file. Unzip it into your projects folder:
            </p>
            <pre className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-4 text-sm font-mono text-white/60 overflow-x-auto">
{`unzip 01-roast-my-resume.zip -d ~/projects/
cd ~/projects/01-roast-my-resume/`}
            </pre>
          </div>
        </section>

        {/* Step 2 */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-sm font-bold shrink-0">
              2
            </span>
            <h2 className="text-xl font-bold">Understand Your Kit</h2>
          </div>
          <div className="ml-11 space-y-3 text-white/50 text-[15px] leading-relaxed">
            <p>Each kit contains 10 files organized for AI-assisted building:</p>
            <div className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-5 font-mono text-sm space-y-1.5">
              {[
                ["README.md", "Quick start & project overview"],
                ["research.md", "Market research & competitor analysis"],
                ["PRD.md", "Product requirements, user stories, success metrics"],
                ["TechDesign.md", "Full stack, database schema, API design"],
                ["AGENTS.md", "Step-by-step AI build plan"],
                ["CLAUDE.md", "Claude Code configuration & rules"],
                ["agent_docs/tech_stack.md", "Detailed stack reference"],
                ["agent_docs/project_brief.md", "Persistent project rules"],
                ["agent_docs/product_requirements.md", "Condensed requirements"],
                ["agent_docs/testing.md", "Testing strategy & standards"],
              ].map(([file, desc]) => (
                <div key={file} className="flex gap-3">
                  <span className="text-violet-400/70 shrink-0 w-56">{file}</span>
                  <span className="text-white/30">{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Step 3 - Claude Code */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-sm font-bold shrink-0">
              3a
            </span>
            <h2 className="text-xl font-bold">Build with Claude Code</h2>
          </div>
          <div className="ml-11 space-y-3 text-white/50 text-[15px] leading-relaxed">
            <p>
              Claude Code automatically reads{" "}
              <code className="bg-white/5 px-1.5 py-0.5 rounded text-[13px] text-white/60">
                CLAUDE.md
              </code>{" "}
              and the{" "}
              <code className="bg-white/5 px-1.5 py-0.5 rounded text-[13px] text-white/60">
                agent_docs/
              </code>{" "}
              folder for context. Just open the project and start:
            </p>
            <pre className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-4 text-sm font-mono text-white/60 overflow-x-auto">
{`# Install Claude Code if you haven't
npm install -g @anthropic-ai/claude-code

# Navigate to your project
cd ~/projects/01-roast-my-resume/

# Start Claude Code — it reads CLAUDE.md automatically
claude

# Tell it to start building
> Read AGENTS.md and begin Phase 1`}
            </pre>
            <p>
              Claude Code will pick up the project rules, tech stack, and build
              plan automatically. Follow the phases in{" "}
              <code className="bg-white/5 px-1.5 py-0.5 rounded text-[13px] text-white/60">
                AGENTS.md
              </code>{" "}
              in order.
            </p>
          </div>
        </section>

        {/* Step 3b - Codex */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-sm font-bold shrink-0">
              3b
            </span>
            <h2 className="text-xl font-bold">Build with OpenAI Codex</h2>
          </div>
          <div className="ml-11 space-y-3 text-white/50 text-[15px] leading-relaxed">
            <p>
              Codex works similarly — initialize a git repo and point it at the
              build plan:
            </p>
            <pre className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-4 text-sm font-mono text-white/60 overflow-x-auto">
{`# Navigate to your project
cd ~/projects/01-roast-my-resume/

# Initialize git (Codex requires a repo)
git init && git add -A && git commit -m "Initial blueprint"

# Install and start Codex
npm install -g @openai/codex
codex

# Give it context and start building
> Read the AGENTS.md file for the full build plan,
  and agent_docs/ for project rules. Begin Phase 1.`}
            </pre>
          </div>
        </section>

        {/* Step 3c - Cursor / Windsurf */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-sm font-bold shrink-0">
              3c
            </span>
            <h2 className="text-xl font-bold">
              Build with Cursor, Windsurf, or Other IDEs
            </h2>
          </div>
          <div className="ml-11 space-y-3 text-white/50 text-[15px] leading-relaxed">
            <p>Open the project folder in your AI-powered IDE. Then:</p>
            <ol className="list-decimal list-inside space-y-2">
              <li>
                Open{" "}
                <code className="bg-white/5 px-1.5 py-0.5 rounded text-[13px] text-white/60">
                  AGENTS.md
                </code>{" "}
                — this is your master build plan
              </li>
              <li>
                Copy the Phase 1 tasks into the AI chat as your first prompt
              </li>
              <li>
                Reference{" "}
                <code className="bg-white/5 px-1.5 py-0.5 rounded text-[13px] text-white/60">
                  agent_docs/tech_stack.md
                </code>{" "}
                for stack-specific setup instructions
              </li>
              <li>
                Use{" "}
                <code className="bg-white/5 px-1.5 py-0.5 rounded text-[13px] text-white/60">
                  agent_docs/project_brief.md
                </code>{" "}
                as a system prompt or rules file
              </li>
              <li>Work through each phase sequentially</li>
            </ol>
          </div>
        </section>

        {/* Tips */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm font-bold shrink-0">
              !
            </span>
            <h2 className="text-xl font-bold">Tips for Best Results</h2>
          </div>
          <div className="ml-11">
            <ul className="space-y-3 text-white/50 text-[15px] leading-relaxed">
              <li className="flex gap-2">
                <span className="text-emerald-400/60 shrink-0">&#x2022;</span>
                <span>
                  <strong className="text-white/70">Work in phases.</strong> Don&apos;t
                  ask the AI to build everything at once. Follow the phase order
                  in AGENTS.md — each phase builds on the last.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-400/60 shrink-0">&#x2022;</span>
                <span>
                  <strong className="text-white/70">Test as you go.</strong>{" "}
                  Check{" "}
                  <code className="bg-white/5 px-1.5 py-0.5 rounded text-[13px] text-white/60">
                    agent_docs/testing.md
                  </code>{" "}
                  for the testing strategy. Run tests after each phase.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-400/60 shrink-0">&#x2022;</span>
                <span>
                  <strong className="text-white/70">
                    Customize the PRD first.
                  </strong>{" "}
                  If you want to tweak features, edit PRD.md before building.
                  The AI will follow whatever requirements are in the docs.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-400/60 shrink-0">&#x2022;</span>
                <span>
                  <strong className="text-white/70">
                    Read research.md for context.
                  </strong>{" "}
                  Understanding the market, competitors, and monetization model
                  will help you make better product decisions.
                </span>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

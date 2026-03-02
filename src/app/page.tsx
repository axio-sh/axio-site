import { SiteEffects } from "./site-effects";

export default function Home() {
  return (
    <>
      <SiteEffects />
      <div className="bg-orb bg-orb-left" aria-hidden="true" />
      <div className="bg-orb bg-orb-right" aria-hidden="true" />
      <div className="bg-grid" aria-hidden="true" />

      <header className="site-header" data-reveal>
        <a className="brand" href="#top" aria-label="Axio home">
          <span className="brand-mark" aria-hidden="true">
            AX
          </span>
          <span className="brand-word">axio</span>
          <span className="brand-chip">terminal</span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#product">Product</a>
          <a href="#agents">Agents</a>
          <a href="#safety">Safety</a>
          <a href="#providers">Providers</a>
          <a href="#architecture">Architecture</a>
          <a href="#status">Status</a>
        </nav>

        <div className="header-actions">
          <span className="status-indicator">live runtime</span>
          <a
            className="button button-ghost"
            href="https://github.com/axio-sh/axio"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </header>

      <main id="top" className="site-main">
        <section className="hero section" data-reveal>
          <div className="hero-copy">
            <p className="kicker">Rust-native coding agent</p>
            <h1>Ship code from a black-glass terminal cockpit.</h1>
            <p className="lede">
              Axio combines one-shot execution, interactive streaming chat,
              subagent delegation, and policy-gated tool use in a single CLI.
            </p>

            <div className="hero-actions">
              <a className="button" href="#product">
                Explore Product
              </a>
              <a
                className="button button-ghost"
                href="https://github.com/axio-sh/axio/tree/main/docs"
                target="_blank"
                rel="noreferrer"
              >
                Read Docs
              </a>
            </div>

            <ul className="hero-tags" aria-label="Product highlights">
              <li>
                <span>run</span> + <span>chat</span> + <span>connect</span>
              </li>
              <li>Policy-enforced tooling with approvals</li>
              <li>Delegated subagents in the same turn</li>
            </ul>
          </div>

          <div className="hero-stack">
            <article className="terminal-card panel">
              <div className="terminal-head">
                <div className="terminal-dots" aria-hidden="true">
                  <span className="dot dot-red" />
                  <span className="dot dot-amber" />
                  <span className="dot dot-green" />
                </div>
                <strong>axio session: /workspace</strong>
              </div>

              <div className="terminal-body">
                <p className="terminal-line">
                  <span className="prompt">$</span>
                  <code id="rotating-command" aria-live="polite">
                    axio chat
                  </code>
                </p>
                <p className="terminal-note">
                  Agent: <span className="token-accent">@build</span> | openai /
                  gpt-5.3-codex
                </p>
                <p className="terminal-note">
                  Delegation: <code>@explore</code> and <code>task</code> for
                  isolated deep research.
                </p>
                <p className="terminal-note">
                  Policy: <span className="token-safe">read allow</span>,{" "}
                  <span className="token-prompt">write/bash/network prompt</span>,{" "}
                  <span className="token-deny">secrets deny</span>.
                </p>
                <p className="terminal-note">
                  Session heartbeat: <span id="terminal-time">--:--:--</span> UTC
                </p>
                <p className="cursor-line" aria-hidden="true">
                  _
                </p>
              </div>
            </article>

            <article className="snapshot-card panel">
              <h2>Current release snapshot</h2>
              <ul>
                <li>
                  <strong>Implemented:</strong> <code>run</code>, <code>chat</code>,{" "}
                  <code>connect</code>, <code>auth</code>
                </li>
                <li>
                  <strong>In progress:</strong> <code>replay</code>, <code>runs</code>,{" "}
                  <code>index</code>
                </li>
                <li>
                  <strong>Runtime providers:</strong> OpenAI + Anthropic
                </li>
                <li>
                  <strong>Default priority:</strong> OpenAI first, then Anthropic
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section id="product" className="section" data-reveal>
          <div className="section-head">
            <p className="kicker">Product</p>
            <h2>Three core workflows, one command surface</h2>
          </div>
          <div className="grid grid-3">
            <article className="feature-card panel">
              <h3>One-shot execution</h3>
              <p>
                Use <code>axio run &lt;prompt&gt;</code> for direct coding tasks with
                a full tool loop and end-turn completion.
              </p>
              <p className="meta">Tool loop cap: 8 iterations for safety and control.</p>
            </article>

            <article className="feature-card panel">
              <h3>Interactive streaming chat</h3>
              <p>
                Use <code>axio chat</code> for a full-screen TUI with slash
                commands, model switching, and permission prompts.
              </p>
              <p className="meta">Automatic fallback to line mode when no TTY is available.</p>
            </article>

            <article className="feature-card panel">
              <h3>Provider onboarding</h3>
              <p>
                Use <code>axio connect</code> to set up Codex OAuth
                browser/device flows or Anthropic OAuth/API key.
              </p>
              <p className="meta">
                Credentials and settings are persisted in <code>~/.axio</code>.
              </p>
            </article>
          </div>
        </section>

        <section id="agents" className="section" data-reveal>
          <div className="section-head">
            <p className="kicker">Agents</p>
            <h2>Primary agents plus delegated subagents</h2>
          </div>
          <div className="grid grid-2">
            <article className="feature-card panel">
              <h3>Primary profiles</h3>
              <ul className="tight-list">
                <li>
                  <code>build</code> - default coding execution
                </li>
                <li>
                  <code>plan</code> - analysis and implementation planning
                </li>
                <li>
                  <code>review</code> - quality, security, performance checks
                </li>
                <li>
                  <code>debug</code> - root-cause investigation and fix validation
                </li>
              </ul>
            </article>

            <article className="feature-card panel">
              <h3>Delegation model</h3>
              <ul className="tight-list">
                <li>
                  Inline delegation: <code>@general</code> and <code>@explore</code>
                </li>
                <li>
                  Model-emitted <code>task</code> tool calls execute subagents and
                  continue the same turn
                </li>
                <li>
                  Custom agents can be loaded from markdown files in
                  project/global folders
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section id="safety" className="section" data-reveal>
          <div className="section-head">
            <p className="kicker">Safety</p>
            <h2>Policy-gated tooling with explicit approvals</h2>
          </div>
          <div className="grid grid-2">
            <article className="feature-card panel">
              <h3>Built-in tools</h3>
              <p className="tool-list">
                <code>bash</code> <code>read</code> <code>glob</code> <code>grep</code>{" "}
                <code>write</code> <code>edit</code> <code>task</code>
              </p>
              <p>
                Unknown tools are returned to the model as tool errors.
                Prompt-scoped actions can be auto-approved with <code>-y</code>.
              </p>
            </article>

            <article className="feature-card panel">
              <h3>Default policy behavior</h3>
              <table className="policy-table">
                <thead>
                  <tr>
                    <th scope="col">Scope</th>
                    <th scope="col">Default</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>FileRead</td>
                    <td>Allow</td>
                  </tr>
                  <tr>
                    <td>FileWrite</td>
                    <td>Prompt</td>
                  </tr>
                  <tr>
                    <td>ShellExecute</td>
                    <td>Prompt</td>
                  </tr>
                  <tr>
                    <td>NetworkFetch</td>
                    <td>Prompt</td>
                  </tr>
                  <tr>
                    <td>SecretsAccess</td>
                    <td>Deny</td>
                  </tr>
                </tbody>
              </table>
            </article>
          </div>
        </section>

        <section id="providers" className="section" data-reveal>
          <div className="section-head">
            <p className="kicker">Providers and models</p>
            <h2>Codex + Claude with deterministic selection</h2>
          </div>

          <div className="grid grid-3">
            <article className="feature-card panel">
              <h3>OpenAI</h3>
              <p>
                Codex OAuth via browser PKCE or headless device flow. Requests
                target Codex endpoints and refresh tokens automatically.
              </p>
            </article>

            <article className="feature-card panel">
              <h3>Anthropic</h3>
              <p>
                Claude OAuth, OAuth-to-API-key creation, or manual API key.
                OAuth mode refreshes bearer tokens automatically.
              </p>
            </article>

            <article className="feature-card panel">
              <h3>Model controls</h3>
              <p>
                Searchable picker with favorites, recents, thinking variants,
                and hot switching without restarting chat sessions.
              </p>
            </article>
          </div>

          <article className="feature-card panel select-order">
            <h3>Selection order</h3>
            <ol>
              <li>
                Explicit <code>--provider</code> with optional <code>--model</code>
              </li>
              <li>
                Explicit <code>--model provider/model</code>
              </li>
              <li>Explicit model name searched through preferred providers</li>
              <li>Auto-detect (OpenAI first, then Anthropic)</li>
            </ol>
          </article>
        </section>

        <section id="architecture" className="section" data-reveal>
          <div className="section-head">
            <p className="kicker">Architecture</p>
            <h2>Workspace layout built for maintainable internals</h2>
          </div>

          <div className="grid grid-2">
            <article className="feature-card panel">
              <h3>Core modules</h3>
              <ul className="tight-list">
                <li>
                  <code>apps/axio-cli</code> - command surface and chat UX
                </li>
                <li>
                  <code>crates/axio-core</code> - run orchestration and tool loops
                </li>
                <li>
                  <code>crates/axio-provider</code> - provider registry and auth
                  plugins
                </li>
                <li>
                  <code>crates/axio-tools</code> - built-in tool implementations
                </li>
                <li>
                  <code>crates/axio-protocol</code> - shared provider/tool policy
                  types
                </li>
              </ul>
            </article>

            <article className="feature-card panel">
              <h3>Reliability details</h3>
              <ul className="tight-list">
                <li>
                  Model catalog load path: env override, cache, bundled
                  snapshot, network fetch
                </li>
                <li>
                  CI enforces format, clippy, tests, docs, and release builds on
                  Linux/macOS/Windows
                </li>
                <li>Credential file writes use restrictive permissions on Unix</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="status" className="section" data-reveal>
          <div className="section-head">
            <p className="kicker">Status</p>
            <h2>Shipped capabilities and next UX milestones</h2>
          </div>

          <div className="grid grid-2">
            <article className="feature-card panel">
              <h3>Shipping today</h3>
              <ul className="tight-list">
                <li>Full-screen chat TUI with slash commands and modal pickers</li>
                <li>
                  Subagent delegation and <code>task</code> tool execution
                </li>
                <li>Policy-enforced tool permissions in TUI and line mode</li>
                <li>Provider connect/auth commands with persistent settings</li>
              </ul>
            </article>

            <article className="feature-card panel">
              <h3>Planned next</h3>
              <ul className="tight-list">
                <li>In-modal OAuth progress and status flow</li>
                <li>Post-connect model switch prompt</li>
                <li>Per-agent permission matrix</li>
                <li>
                  Resumable multi-subagent sessions via <code>task_id</code>
                </li>
              </ul>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer" data-reveal>
        <p>Axio is an AI coding agent built in Rust.</p>
        <div className="footer-actions">
          <a
            className="button"
            href="https://github.com/axio-sh/axio"
            target="_blank"
            rel="noreferrer"
          >
            View Repository
          </a>
          <a
            className="button button-ghost"
            href="https://github.com/axio-sh/axio/tree/main/docs"
            target="_blank"
            rel="noreferrer"
          >
            Browse Docs
          </a>
        </div>
      </footer>
    </>
  );
}

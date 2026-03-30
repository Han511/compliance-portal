import { useState, useEffect } from "react";
import "./ComplianceDashboard.css";

import findingsData from "../data/findings.json";
import actionsData from "../data/actions.json";
import servicesData from "../data/services.json";
import scoreData from "../data/score.json";

function buildMetrics(findings) {
  const openFindings = findings.filter(
    (f) => f.status === "open" || f.status === "monitoring"
  ).length;

  const criticalCount = findings.filter((f) => f.severity === "critical").length;
  const highCount = findings.filter((f) => f.severity === "high").length;
  const driftItems = findings.filter((f) => f.type === "drift").length;

  return {
    openFindings,
    criticalCount,
    highCount,
    driftItems,
    controlsPassing: scoreData.controlsPassing,
    controlsTotal: scoreData.controlsTotal,
  };
}

async function fetchComplianceSummary() {
  await new Promise((r) => setTimeout(r, 900));

  const findings = findingsData;
  const actions = actionsData;
  const services = servicesData;

  return {
    meta: {
      accountId: "aws-prod-123456",
      syncedAt: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
      framework: scoreData.framework,
    },
    score: {
      overall: scoreData.overall,
      categories: scoreData.categories,
    },
    metrics: buildMetrics(findings),
    findings,
    actions,
    services,
  };
}

function relativeTime(iso) {
  const diff = Date.now() - new Date(iso);
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(h / 24);
  if (d > 0) return `${d}d ago`;
  if (h > 0) return `${h}h ago`;
  return "Just now";
}

const SVC_COLOR = {
  healthy: "#16a34a",
  warning: "#d97706",
  critical: "#dc2626",
  review: "#2563eb",
};

const SVC_LABEL = {
  healthy: "Healthy",
  warning: "Warn",
  critical: "Critical",
  review: "Review",
};

const PRI_BADGE = {
  critical: "badge badge-danger",
  high: "badge badge-warning",
  medium: "badge badge-info",
};

function TopBar({ syncedAt, status, onRefresh, demoState, setDemoState }) {
  function fmt() {
    if (status === "loading") return "Syncing…";
    if (status === "error") return "Last sync: failed";
    if (demoState === "empty") return "Last sync: 7 days ago";
    if (!syncedAt) return "—";
    const m = Math.round((Date.now() - new Date(syncedAt)) / 60000);
    return `Last sync: ${m < 1 ? "just now" : `${m} min ago`}`;
  }

  return (
    <div className="topbar">
      <div className="topbar-copy">
        <div className="topbar-title">Cloud Infrastructure Compliance Portal</div>
        <div className="topbar-sub">
          Client-facing portal slice for operational health, configuration drift, and
          security posture. This prototype simulates a ServiceNow portal page for
          enterprise infrastructure owners.
        </div>
        <div className="topbar-meta">{fmt()}</div>
      </div>

      <div className="topbar-right">
        <span className="tab-label">Demo</span>
        <div className="state-tabs">
          {["loaded", "loading", "empty", "error"].map((s) => (
            <button
              key={s}
              className={`tab-btn${demoState === s ? " active" : ""}`}
              onClick={() => setDemoState(s)}
            >
              {s[0].toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
        <button
          className="refresh-btn"
          onClick={onRefresh}
          disabled={status === "loading"}
        >
          Refresh
        </button>
      </div>
    </div>
  );
}

function MetricsRail({ m, overallScore }) {
  const pr = Math.round((m.controlsPassing / m.controlsTotal) * 100);

  return (
    <div className="metrics-rail">
      <div className="metric-card">
        <div className="metric-label">Integrity score</div>
        <div className="metric-value c-success">{overallScore}</div>
        <div className="metric-delta" style={{ color: "#16a34a" }}>
          ↑ 3 pts this week
        </div>
      </div>

      <div className="metric-card">
        <div className="metric-label">Open findings</div>
        <div className="metric-value c-danger">{m.openFindings}</div>
        <div className="metric-delta">
          {m.criticalCount} critical · {m.highCount} high
        </div>
      </div>

      <div className="metric-card">
        <div className="metric-label">Drift items</div>
        <div className="metric-value c-warning">{m.driftItems}</div>
        <div className="metric-delta">vs last baseline</div>
      </div>

      <div className="metric-card">
        <div className="metric-label">Controls passing</div>
        <div className="metric-value">
          {m.controlsPassing}
          <span style={{ fontSize: 16, fontWeight: 500, color: "#475569" }}>
            /{m.controlsTotal}
          </span>
        </div>
        <div className="metric-delta">{pr}% pass rate</div>
      </div>
    </div>
  );
}

function ScoreCard({ score, framework }) {
  const C = 2 * Math.PI * 40;
  const offset = C * (1 - score.overall / 100);

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">Compliance score breakdown</div>
          <div className="card-subtitle">SOC 2 Type II control coverage</div>
        </div>
        <span className="badge badge-warning">{framework}</span>
      </div>

      <div className="score-layout">
        <svg width="100" height="100" viewBox="0 0 100 100" style={{ flexShrink: 0 }}>
          <circle cx="50" cy="50" r="40" fill="none" stroke="#e2e8f0" strokeWidth="9" />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="#16a34a"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={offset}
            transform="rotate(-90 50 50)"
          />
          <text x="50" y="46" textAnchor="middle" fontSize="22" fontWeight="700" fill="#0f172a">
            {score.overall}
          </text>
          <text x="50" y="62" textAnchor="middle" fontSize="11" fill="#64748b">
            / 100
          </text>
        </svg>

        <div className="score-legend">
          {score.categories.map((c) => (
            <div key={c.name} className="legend-row">
              <span className="legend-label">
                <span className="legend-dot" style={{ background: c.color }} />
                {c.name}
              </span>
              <span className="legend-value">{c.score}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ServicesCard({ services }) {
  const deg = services.filter(
    (s) => s.status === "critical" || s.status === "warning"
  ).length;

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">Services at a glance</div>
          <div className="card-subtitle">Compliance health by service</div>
        </div>
        <span className="badge badge-danger">{deg} degraded</span>
      </div>

      <div className="services-grid">
        {services.map((s) => (
          <div key={s.name} className="svc-card">
            <div className="svc-name">{s.name}</div>
            <div className="svc-bar-track">
              <div
                className="svc-bar-fill"
                style={{ width: `${s.score}%`, background: SVC_COLOR[s.status] }}
              />
            </div>
            <div className="svc-meta">
              <span style={{ color: "#475569" }}>{s.score}%</span>
              <span style={{ color: SVC_COLOR[s.status], fontSize: 11, fontWeight: 600 }}>
                {SVC_LABEL[s.status]}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FindingsCard({ findings }) {
  const crit = findings.filter((f) => f.severity === "critical").length;

  return (
    <div className="card findings-card">
      <div className="card-header">
        <div>
          <div className="card-title">Recent Findings &amp; Drift Items</div>
          <div className="card-subtitle">Showing most recent issues impacting compliance</div>
        </div>
        <span className="badge badge-danger">{crit} critical</span>
      </div>

      <div className="findings-table-wrap">
        <table className="findings-table">
          <thead>
            <tr>
              <th style={{ width: "38%" }}>Finding</th>
              <th>Severity</th>
              <th>Status</th>
              <th>Asset</th>
              <th>Last seen</th>
            </tr>
          </thead>
          <tbody>
            {findings.map((f) => (
              <tr key={f.id}>
                <td>
                  <div className="ft-title">{f.title}</div>
                  <div className="ft-desc">{f.desc}</div>
                </td>
                <td>
                  <span className={`sev-pill sev-${f.severity}`}>
                    {f.severity.toUpperCase()}
                  </span>
                </td>
                <td>
                  <span className={`status-${f.status}`}>{f.status}</span>
                </td>
                <td>
                  <span className="ft-asset">{f.asset}</span>
                </td>
                <td className="ft-age">{relativeTime(f.detectedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ActionsCard({ actions }) {
  return (
    <div className="card actions-card">
      <div className="card-header">
        <div>
          <div className="card-title">Recommended Actions</div>
          <div className="card-subtitle">Prioritised remediation steps</div>
        </div>
        <span className="badge badge-info">{actions.length} open</span>
      </div>

      <div className="actions-stack">
        {actions.map((a) => (
          <div key={a.id} className="action-card">
            <div className="action-card-title">{a.title}</div>
            <div className="action-card-owner">Owner: {a.owner}</div>
            <span className={PRI_BADGE[a.priority]}>
              {a.priority[0].toUpperCase() + a.priority.slice(1)}
            </span>
            <div className="action-card-desc">{a.desc}</div>
            <div className="action-card-footer">
              <span className="action-effort-label">
                Expected completion: {a.completion}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="dashboard-body">
      <div className="metrics-rail">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="skeleton" style={{ height: 96 }} />
        ))}
      </div>
      <div className="row-2">
        <div className="skeleton" style={{ height: 240 }} />
        <div className="skeleton" style={{ height: 240 }} />
      </div>
      <div className="row-2">
        <div className="skeleton" style={{ height: 320 }} />
        <div className="skeleton" style={{ height: 320 }} />
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="dashboard-body">
      <div className="card">
        <div className="state-card">
          <div className="state-icon state-icon-success">✓</div>
          <div className="state-title">No findings to display</div>
          <div className="state-desc">
            This example shows how the portal behaves when the compliance service
            returns no recent findings.
          </div>
        </div>
      </div>
    </div>
  );
}

function ErrorState({ message, onRetry }) {
  return (
    <div className="dashboard-body">
      <div className="card">
        <div className="state-card">
          <div className="state-icon state-icon-error">!</div>
          <div className="state-title">Failed to load compliance data</div>
          <div className="state-desc">
            The compliance API returned an error. This may be a temporary issue with
            the data pipeline.
          </div>
          {message && <code className="error-code">{message}</code>}
          <button className="retry-btn" onClick={onRetry}>
            Retry
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ComplianceDashboard() {
  const [status, setStatus] = useState("loading");
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [demoState, setDemoState] = useState(null);

  async function load() {
    setDemoState(null);
    setStatus("loading");
    setData(null);
    setError(null);

    try {
      const d = await fetchComplianceSummary();
      setData(d);
      setStatus(d.findings.length === 0 && d.metrics.openFindings === 0 ? "empty" : "loaded");
    } catch (e) {
      setError(e.message);
      setStatus("error");
    }
  }

  useEffect(() => {
    load();
  }, []);

  const active = demoState ?? status;

  return (
    <div className="dashboard-root">
      <div className="dashboard-shell">
        <TopBar
          syncedAt={data?.meta?.syncedAt}
          status={active}
          onRefresh={load}
          demoState={demoState}
          setDemoState={setDemoState}
        />

        {active === "loading" && <LoadingSkeleton />}
        {active === "error" && (
          <ErrorState message={error ?? "upstream timeout after 30s"} onRetry={load} />
        )}
        {active === "empty" && <EmptyState />}

        {active === "loaded" && data && (
          <div className="dashboard-body">
            <MetricsRail m={data.metrics} overallScore={data.score.overall} />

            <div className="row-2">
              <ScoreCard score={data.score} framework={data.meta.framework} />
              <ServicesCard services={data.services} />
            </div>

            <div className="row-2 row-equal">
              <FindingsCard findings={data.findings} />
              <ActionsCard actions={data.actions} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
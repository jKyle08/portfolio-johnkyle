import type { ReactNode } from 'react';
import {
  ArrowDown,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  Globe,
  HardDrive,
  Layers,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import type { ArchitectureDiagramKey } from '@/types/portfolio';

interface ArchitectureDiagramProps {
  diagramKey?: ArchitectureDiagramKey;
  caption: string;
}

function FlowConnector({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-2 text-center" aria-hidden="true">
      <div className="h-3 w-px bg-[var(--border-strong)]" />
      <span className="my-1 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-0.5 font-mono text-[10px] tracking-wide text-[var(--text-muted)]">
        <ArrowDown className="h-3 w-3 text-[var(--accent)]" />
        {label}
      </span>
      <div className="h-3 w-px bg-[var(--border-strong)]" />
    </div>
  );
}

function DiagramLayer({
  eyebrow,
  title,
  icon,
  highlighted = false,
  children,
}: {
  eyebrow: string;
  title: string;
  icon: ReactNode;
  highlighted?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={
        highlighted
          ? 'rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 sm:p-5'
          : 'rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4 sm:p-5'
      }
    >
      <div className="flex items-start gap-3">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--nested)] text-[var(--accent)]">
          {icon}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
            {eyebrow}
          </p>
          <h4 className="mt-0.5 text-sm sm:text-base font-semibold text-[var(--text-primary)]">
            {title}
          </h4>
        </div>
      </div>
      <div className="mt-3.5">{children}</div>
    </div>
  );
}

function DiagramNode({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] px-3 py-2.5">
      <p className="text-xs font-semibold text-[var(--text-primary)]">{title}</p>
      {subtitle && (
        <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function ScohisDiagram() {
  return (
    <div className="space-y-1">
      <DiagramLayer
        eyebrow="Presentation Layer"
        title="ASP.NET MVC / Razor Web Application"
        icon={<Globe className="h-4 w-4" />}
      >
        <div className="grid gap-2.5 sm:grid-cols-3">
          <DiagramNode
            title="Clinical Intake & Triage UI"
            subtitle="ER Triage & Patient Registration forms"
          />
          <DiagramNode
            title="Registry & Referral Portal"
            subtitle="Patient Registry lookup & inter-facility routing"
          />
          <DiagramNode
            title="Central Supply Portal"
            subtitle="Request Slips, Stock Adjustments & Transfers"
          />
        </div>
      </DiagramLayer>

      <FlowConnector label="Server-Rendered Views & REST JSON Requests" />

      <DiagramLayer
        eyebrow="Application & API Layer"
        title="ASP.NET Core API & Operational Domain Modules"
        icon={<Server className="h-4 w-4" />}
        highlighted
      >
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          <DiagramNode
            title="Central Supply"
            subtitle="Request Slip, Stock Adjustment, Inventory Transfer"
          />
          <DiagramNode
            title="ER Triage"
            subtitle="Emergency intake & clinical prioritization"
          />
          <DiagramNode
            title="Patient Registry"
            subtitle="Registration & longitudinal patient index"
          />
          <DiagramNode
            title="Referral Workflows"
            subtitle="Inter-facility & department transfer routing"
          />
        </div>
      </DiagramLayer>

      <FlowConnector label="EF Core Data Access, Parameterized T-SQL & API Contracts" />

      <div className="grid gap-3 md:grid-cols-12">
        <div className="md:col-span-7">
          <DiagramLayer
            eyebrow="Data & Reporting Layer"
            title="EF Core, Microsoft SQL Server & Crystal Reports"
            icon={<Database className="h-4 w-4" />}
          >
            <div className="grid gap-2.5 sm:grid-cols-2">
              <DiagramNode
                title="Microsoft SQL Server"
                subtitle="Normalized tables, relational constraints & stored procedures"
              />
              <DiagramNode
                title="Crystal Reports"
                subtitle="Operational supply, inventory & facility reports"
              />
            </div>
          </DiagramLayer>
        </div>

        <div className="md:col-span-5">
          <DiagramLayer
            eyebrow="Interoperability Boundary"
            title="UHC / UP Manila SILab Alignment"
            icon={<Network className="h-4 w-4" />}
          >
            <DiagramNode
              title="API-Ready Health Exchange"
              subtitle="Standards-aligned REST payloads prepared for provincial & national UHC interoperability"
            />
          </DiagramLayer>
        </div>
      </div>
    </div>
  );
}

function PayPulseDiagram() {
  return (
    <div className="space-y-1">
      <DiagramLayer
        eyebrow="Client Application"
        title="React 19 + TypeScript + Tailwind CSS Workspace"
        icon={<Code2 className="h-4 w-4" />}
      >
        <div className="grid gap-2.5 sm:grid-cols-3">
          <DiagramNode
            title="Auth & Session Views"
            subtitle="Sign-in, session state & protected routes"
          />
          <DiagramNode
            title="Organization Management"
            subtitle="Units, memberships, roles & employee records"
          />
          <DiagramNode
            title="Payroll Workspace (In Progress)"
            subtitle="Pay period setup & compensation configuration"
          />
        </div>
      </DiagramLayer>

      <FlowConnector label="Typed HTTPS Requests + Session Token Verification" />

      <DiagramLayer
        eyebrow="Backend API & Security Boundary"
        title="Express REST API (Node.js)"
        icon={<Server className="h-4 w-4" />}
        highlighted
      >
        <div className="grid gap-2.5 sm:grid-cols-3">
          <DiagramNode
            title="Auth & Role Middleware"
            subtitle="Verifies Supabase tokens & organization scope"
          />
          <DiagramNode
            title="Domain Route Handlers"
            subtitle="Organization, employee & payroll config endpoints"
          />
          <DiagramNode
            title="Server-Side Validation"
            subtitle="Input sanitization & relational integrity checks"
          />
        </div>
      </DiagramLayer>

      <FlowConnector label="Scoped Database Queries & Auth Verification" />

      <div className="grid gap-3 md:grid-cols-12">
        <div className="md:col-span-5">
          <DiagramLayer
            eyebrow="Identity Service"
            title="Supabase Auth"
            icon={<Lock className="h-4 w-4" />}
          >
            <DiagramNode
              title="User Identity & Sessions"
              subtitle="Authentication lifecycle & JWT verification"
            />
          </DiagramLayer>
        </div>

        <div className="md:col-span-7">
          <DiagramLayer
            eyebrow="Relational Persistence"
            title="PostgreSQL (Hosted on Supabase)"
            icon={<Database className="h-4 w-4" />}
          >
            <div className="grid gap-2.5 sm:grid-cols-2">
              <DiagramNode
                title="Core Organization Schema"
                subtitle="Organizations, departments, memberships & employees"
              />
              <DiagramNode
                title="Payroll Schema Foundation"
                subtitle="Pay periods & compensation/deduction entities"
              />
            </div>
          </DiagramLayer>
        </div>
      </div>
    </div>
  );
}

function JsonKitDiagram() {
  return (
    <div className="rounded-xl border border-dashed border-[var(--accent-border)] bg-[var(--surface)]/50 p-3.5 sm:p-5 space-y-1">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[var(--accent)]" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]">
            Browser Runtime Sandbox · 100% Local-First
          </span>
        </div>
        <span className="rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--accent)]">
          Zero Backend Persistence · No External Payload Upload
        </span>
      </div>

      <DiagramLayer
        eyebrow="Workspace & Editor Layer"
        title="React 19 + TypeScript + Zustand + Monaco Editor"
        icon={<Code2 className="h-4 w-4" />}
      >
        <div className="grid gap-2.5 sm:grid-cols-2">
          <DiagramNode
            title="Multi-Tab Monaco Editor"
            subtitle="Strict JSON / JSONC, split view, formatting, minification & recursive key sorting"
          />
          <DiagramNode
            title="Zustand Workspace Store"
            subtitle="In-memory tab buffers, active mode state & editor preferences"
          />
        </div>
      </DiagramLayer>

      <FlowConnector label="In-Memory Client-Side Processing Pipeline" />

      <DiagramLayer
        eyebrow="Local Processing Engines"
        title="Client-Only Validation, Diffing, Conversion & Code Generation"
        icon={<Cpu className="h-4 w-4" />}
        highlighted
      >
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          <DiagramNode
            title="Schema Validator"
            subtitle="Ajv Draft 2020-12 diagnostics"
          />
          <DiagramNode
            title="JSON Diff Engine"
            subtitle="Side-by-Side, Unified & Tree diff"
          />
          <DiagramNode
            title="Format Converters"
            subtitle="YAML, CSV & XML (XXE/DOCTYPE safe)"
          />
          <DiagramNode
            title="Code & Mock Gen"
            subtitle="TypeScript, C#, Java & schema mocks"
          />
        </div>
      </DiagramLayer>

      <FlowConnector label="Virtualized Inspection & Offline Shell" />

      <div className="grid gap-3 md:grid-cols-2">
        <DiagramLayer
          eyebrow="High-Volume Rendering"
          title="TanStack Virtual Explorers"
          icon={<FileSpreadsheet className="h-4 w-4" />}
        >
          <DiagramNode
            title="Tree & Table Views"
            subtitle="Lazy rendering for large JSON payloads with JSONPath / JSON Pointer search & CSV export"
          />
        </DiagramLayer>

        <DiagramLayer
          eyebrow="Offline Packaging"
          title="Vite PWA Runtime"
          icon={<HardDrive className="h-4 w-4" />}
        >
          <DiagramNode
            title="Offline-Ready Static Assets"
            subtitle="Service worker caches app shell locally; user payloads stay strictly in browser memory"
          />
        </DiagramLayer>
      </div>
    </div>
  );
}

function GenericArchitectureDiagram() {
  return (
    <div className="grid gap-3 sm:grid-cols-3 text-center">
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-4">
        <div className="mx-auto mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] text-[var(--accent)]">
          <Layers className="h-4 w-4" />
        </div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
          Interface Layer
        </p>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Responsive Web Workflows &amp; Interactive Views
        </p>
      </div>
      <div className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4">
        <div className="mx-auto mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--surface)] text-[var(--accent)]">
          <Workflow className="h-4 w-4" />
        </div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
          Domain &amp; State Layer
        </p>
        <p className="mt-1 text-xs text-[var(--text-primary)]">
          Business Rules, Calculations &amp; Service Contracts
        </p>
      </div>
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-4">
        <div className="mx-auto mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] text-[var(--accent)]">
          <Database className="h-4 w-4" />
        </div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
          Persistence &amp; Handoff
        </p>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Relational Storage, Exports &amp; Integrations
        </p>
      </div>
    </div>
  );
}

const DIAGRAM_ARIA_LABELS: Record<ArchitectureDiagramKey, string> = {
  scohis:
    'Architecture diagram of South Cotabato One Health Information System showing ASP.NET MVC Razor frontend, ASP.NET Core API domain modules, EF Core with SQL Server, Crystal Reports, and UHC SILab interoperability boundary.',
  paypulse:
    'Architecture diagram of PayPulse showing React 19 TypeScript Tailwind CSS frontend, Express REST API with authentication and validation middleware, Supabase Auth, and PostgreSQL relational database.',
  'json-kit':
    'Local-first client-only architecture diagram of JSON Kit running entirely inside the browser sandbox with Monaco Editor, Zustand store, Ajv schema validation, JSON diff engine, format converters, code generators, TanStack Virtual explorers, and Vite PWA offline shell.',
};

export function ArchitectureDiagram({ diagramKey, caption }: ArchitectureDiagramProps) {
  return (
    <figure
      role="figure"
      aria-label={diagramKey ? DIAGRAM_ARIA_LABELS[diagramKey] : caption}
      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-4 sm:p-5"
    >
      {diagramKey === 'scohis' ? (
        <ScohisDiagram />
      ) : diagramKey === 'paypulse' ? (
        <PayPulseDiagram />
      ) : diagramKey === 'json-kit' ? (
        <JsonKitDiagram />
      ) : (
        <GenericArchitectureDiagram />
      )}

      <figcaption className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-center font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
        {caption}
      </figcaption>
    </figure>
  );
}

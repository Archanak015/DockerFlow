import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Container,
  GitBranch,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';

const TECH_STACK = [
  'Node.js 20',
  'Express.js',
  'React 19',
  'Vite',
  'Tailwind CSS',
  'Docker',
  'Docker Compose',
  'Jenkins',
  'GitHub Actions',
  'Nginx',
  'Prometheus',
  'Grafana',
];

const FEATURES = [
  {
    icon: Zap,
    title: 'Automated CI/CD Pipelines',
    description:
      'Dual orchestration with GitHub Actions CI/CD and declarative Jenkins pipelines featuring parallel quality gates and rollback.',
  },
  {
    icon: ShieldCheck,
    title: 'Security Hardened',
    description:
      'Non-root multi-stage Alpine images, Helmet headers, Nginx rate limiting, Zod validation, and Trivy vulnerability scans.',
  },
  {
    icon: BarChart3,
    title: 'Full Observability',
    description:
      'Live Prometheus metrics, structured Winston JSON logs, alert rules, and interactive Recharts visualizations.',
  },
];

const QUICK_LINKS = [
  { to: '/dashboard', label: 'Live Dashboard', icon: Activity, desc: 'Real-time service status' },
  { to: '/users', label: 'User Management', icon: Users, desc: 'Complete CRUD operations' },
  { to: '/health', label: 'Health Probes', icon: Container, desc: 'Liveness & readiness data' },
  { to: '/metrics', label: 'Metrics & Charts', icon: BarChart3, desc: 'Prometheus telemetry' },
];

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-8"
    >
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-8 text-white shadow-lg sm:p-10 dark:border-slate-800">
        <div className="relative z-10 max-w-2xl">
          <Badge tone="info" className="bg-white/10 text-indigo-200 ring-white/20">
            <GitBranch className="h-3 w-3" />
            Production-Grade CI/CD Showcase
          </Badge>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            DockerFlow DevOps & Observability Console
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            A modern full-stack control plane integrating Node.js, Express, Docker, Jenkins, GitHub
            Actions, Nginx, Prometheus, and Grafana with real-time monitoring and user management.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/dashboard">
              <Button size="lg">
                Open Dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/users">
              <Button
                variant="secondary"
                size="lg"
                className="border-white/20 bg-white/10 text-white hover:bg-white/20"
              >
                Manage Users
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Quick Access</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_LINKS.map(({ to, label, icon: Icon, desc }) => (
            <Link key={to} to={to} className="group">
              <Card className="h-full transition-all group-hover:-translate-y-0.5 group-hover:border-brand-300 group-hover:shadow-md dark:group-hover:border-brand-500/50">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                  {label}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{desc}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">
          Core Capabilities
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <Card key={title}>
              <Icon className="h-6 w-6 text-brand-600 dark:text-brand-400" />
              <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">{title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <Card>
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
          Architecture Flow
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-600 dark:text-slate-300">
          {[
            'Developer',
            'GitHub',
            'GitHub Actions',
            'GHCR',
            'Jenkins',
            'Docker Compose',
            'Nginx',
            'Express API',
            'Prometheus',
            'Grafana',
          ].map((step, idx, arr) => (
            <span key={step} className="inline-flex items-center gap-2">
              <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 dark:border-slate-700 dark:bg-slate-800">
                {step}
              </span>
              {idx < arr.length - 1 && <span className="text-brand-500">→</span>}
            </span>
          ))}
        </div>
        <h3 className="mt-6 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Technology Stack
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {TECH_STACK.map((tech) => (
            <Badge key={tech} tone="neutral">
              {tech}
            </Badge>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}

import { Link } from 'react-router-dom';
import { Sparkles, ArrowLeft } from 'lucide-react';
import { Card } from '../ui/primitives';
import { PageShell } from '../components/PageShell';

export function ComingSoon({ title, blurb }: { title: string; blurb: string }) {
  return (
    <PageShell title={title} subtitle="Part of the Praxis Dental console">
      <Card className="flex flex-col items-center justify-center px-6 py-16 text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
          <Sparkles className="h-7 w-7" />
        </span>
        <h2 className="mt-5 text-lg font-semibold text-ink-900">
          {title} is on the way
        </h2>
        <p className="mt-2 max-w-md text-sm text-ink-500">{blurb}</p>
        <Link
          to="/dashboard"
          className="mt-6 inline-flex items-center gap-2 rounded-xl border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700 transition hover:bg-ink-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to dashboard
        </Link>
      </Card>
    </PageShell>
  );
}

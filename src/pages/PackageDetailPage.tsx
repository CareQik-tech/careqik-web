import { Link, useParams } from "react-router-dom";

export const PackageDetailPage = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <main className="min-h-screen bg-surface-subtle text-navy px-4 py-12 sm:px-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-border-hairline p-6 sm:p-8 shadow-xs">
        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-brand-green">
          Package Details
        </span>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-navy">
          Package: {id || "Selected Care Plan"}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600">
          Placeholder shell ready for package details and booking flow.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            to="/packages"
            className="inline-flex items-center text-sm font-semibold text-navy hover:text-brand-green transition-colors"
          >
            &larr; All Packages
          </Link>
          <Link
            to="/"
            className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-navy transition-colors"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
};

export default PackageDetailPage;

import { Link } from "react-router-dom";

export const PackagesPage = () => {
  return (
    <main className="min-h-screen bg-surface-subtle text-navy px-4 py-12 sm:px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-border-hairline p-6 sm:p-8 shadow-xs">
        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-brand-green">
          Packages Catalog
        </span>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-navy">
          Care Packages
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600">
          Placeholder shell ready for package catalog implementation via{" "}
          <code className="text-navy font-mono text-xs">packageService</code>.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center text-sm font-semibold text-navy hover:text-brand-green transition-colors"
          >
            &larr; Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
};

export default PackagesPage;

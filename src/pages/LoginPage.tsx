import { Link } from "react-router-dom";

export const LoginPage = () => {
  return (
    <main className="min-h-screen bg-surface-subtle text-navy px-4 py-12 sm:px-6 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-2xl border border-border-hairline p-6 sm:p-8 shadow-xs">
        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-brand-green">
          Family Portal
        </span>
        <h1 className="mt-2 text-2xl font-bold text-navy">Sign In</h1>
        <p className="mt-2 text-sm text-slate-600">
          Placeholder shell ready for OTP login integration via{" "}
          <code className="text-navy font-mono text-xs">authService</code>.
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

export default LoginPage;

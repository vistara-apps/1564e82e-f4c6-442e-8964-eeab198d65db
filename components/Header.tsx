export function Header() {
  return (
    <header className="bg-surface shadow-card">
      <div className="max-w-lg mx-auto px-4 py-6">
        <div className="text-center">
          <div className="golden-glow w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-golden-400 to-golden-600 flex items-center justify-center">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-display text-gray-900 mb-2">
            BaseFlow Assistant
          </h1>
          <p className="text-body text-gray-600">
            Navigate and build on Base – instantly
          </p>
        </div>
      </div>
    </header>
  );
}

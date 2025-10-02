export default function Home() {
  return (
    <main className="min-h-screen bg-secondary-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-secondary-900 mb-4">Activity Finder</h1>
          <p className="text-lg text-secondary-600 mb-8">
            Discover and book local sports activities in your area
          </p>

          {/* Placeholder content to demonstrate design system */}
          <div className="max-w-md mx-auto space-y-4">
            <button className="btn-primary w-full">Get Started</button>
            <button className="btn-secondary w-full">Learn More</button>
          </div>

          <div className="card p-6 mt-8 max-w-lg mx-auto">
            <h2 className="text-xl font-semibold text-secondary-900 mb-2">
              Welcome to Activity Finder
            </h2>
            <p className="text-secondary-600">
              This is a placeholder page demonstrating the design system setup. The actual
              application will be built according to the implementation plan.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

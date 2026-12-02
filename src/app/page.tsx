
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-6 text-gray-900">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">
            Theta Tau Finance Tracker
          </h1>

          <p className="mt-2 text-gray-600">
            Executive Finance Dashboard
          </p>
        </header>

        <nav aria-label="Dashboard navigation" className="mb-8 flex gap-4">
          <span className="font-semibold text-blue-700">
            Overview
          </span>
          <span className="text-gray-500">
            Finance Records (Coming Soon)
          </span>
        </nav>

        <section aria-labelledby="summary-heading">
          <h2 id="summary-heading" className="mb-4 text-xl font-semibold">
            Financial Overview
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              "Total Income",
              "Total Expenses",
              "Net Recorded Activity",
            ].map((title) => (
              <div
                key={title}
                className="rounded-lg bg-white p-6 shadow-sm"
              >
                <h3 className="text-sm font-medium text-gray-600">
                  {title}
                </h3>

                <p className="mt-3 text-lg font-semibold">
                  Awaiting data
                </p>
              </div>
            ))}
          </div>
        </section>

        
<section className="mt-8 rounded-lg bg-white p-6 shadow-sm">
  <h2 className="mb-4 text-xl font-semibold">
    Recent Finance Records
  </h2>

  <p className="mb-4 text-sm text-gray-500">
    Read-only financial records from the chapter database.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full text-left text-sm">
      <thead className="border-b bg-gray-50">
        <tr>
          <th scope="col" className="p-3">Finance ID</th>
          <th scope="col" className="p-3">Type</th>
          <th scope="col" className="p-3">Amount</th>
          <th scope="col" className="p-3">Source User ID</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td
            colSpan={4}
            className="p-8 text-center text-gray-500"
          >
            Finance records will appear here after
            authentication and data services are connected.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</section>

      </div>
    </main>
  );
}



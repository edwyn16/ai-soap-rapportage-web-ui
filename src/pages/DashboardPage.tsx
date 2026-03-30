import { useMemo, useState } from "react"
import { Plus, Search } from 'lucide-react'
import ClientCard from "../features/dashboard/components/ClientCard"
import DashboardTopBar from "../features/dashboard/components/DashboardTopBar"
import { mockClients } from "../features/dashboard/data/mockClients"
import DashboardFilters from "../features/dashboard/components/DashboardFilters"

type FilterValue = 'all' | 'today' | 'pending' | 'completed'

const DashboardPage = () => {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all')
  const [searchValue, setSearchValue] = useState('')

  const filteredClients = useMemo(() => {
    return mockClients.filter((client) => {
      const matchesSearch = client.name.toLowerCase().includes(searchValue.toLocaleLowerCase())
      const matchesFilter = activeFilter === 'all'
        ? true
        : activeFilter === 'completed'
          ? client.status === 'completed'
          : activeFilter === 'pending'
            ? client.status === 'pending'
            : client.lastVisitLabel.toLowerCase().includes('today')
      return matchesSearch && matchesFilter
    })
  }, [activeFilter, searchValue])

  return (
    <div className="min-h-screen bg-bg">
        <DashboardTopBar />

        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <section className="space-y-5 sm:space-y-6">
            <div>
              <h1 className="font-heading text-3xl font-bold text-text sm:text-4xl"> Client Overview </h1>
            </div>

            <div className="md:hidden">
              <label className="relative block">
                <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"/>
                <input type="text" placeholder="Search Clients..." value={searchValue} onChange={(e) => setSearchValue(e.target.value)}
                  className="h-11 w-full border border-border-strong bg-surface pl-11 pr-4 text-base text-text outline-none placeholder:text-text-muted focus:border-primary" />
              </label>
            </div>

            <div className="hidden md:block">
              <label htmlFor="dashboard-search" className="sr-only"> Search Clients </label>
              <input id="dashboard-search" type="text" value={searchValue} onChange={(e) => setSearchValue(e.target.value)}
                className="sr-only" />
            </div>

            <DashboardFilters activeFilter={activeFilter} onChange={setActiveFilter} />

            <div className="space-y-4">
              {filteredClients.map((client) => (
                <ClientCard key={client.id} client={client}/>
              ))}
            </div>
          </section>
        </main>

        <button type="button" aria-label="Add new entry"
          className="fixed fab-position bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-text-inverse shadow-lg transition hover:bg-primary-dark cursor-pointer">
            <Plus size={28} />
        </button>
    </div>
  )
}

export default DashboardPage
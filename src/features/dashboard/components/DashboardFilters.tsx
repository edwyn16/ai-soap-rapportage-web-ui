type FilterValue = 'all' | 'today' | 'pending'| 'completed'

type DashboardFiltersProps = {
    activeFilter: FilterValue
    onChange: (vakue: FilterValue) => void
}

const filters: Array<{ label: string, value: FilterValue }> = [
    { label: 'All', value: 'all' },
    { label: 'Today', value: 'today' },
    { label: 'Pending', value: 'pending' },
    { label: 'Completed', value: 'completed' },
]

const DashboardFilters = ({ activeFilter, onChange, }: DashboardFiltersProps) => {
  return (
    <div className="flex flex-wrap gap-2 sm:gap-3">
        {filters.map((filter) => {
            const isActive = activeFilter === filter.value

            return (
                <button key={filter.value} type="button" onClick={() => onChange(filter.value)} className={["min-h-11 px-4 py-2 font-body text-base font-semibold transition cursor-pointer",
                    isActive ? "border-primary bg-primary text-text-inverse" : "border-border-strong bg-surface text-text hover:bg-primary-light"].join(' ')}>
                    {filter.label}
                </button>
            )
        })}
    </div>
  )
}

export default DashboardFilters
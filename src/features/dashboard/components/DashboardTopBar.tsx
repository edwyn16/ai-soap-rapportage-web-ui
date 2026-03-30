import { Bell, Menu, Plus, Search, User } from "lucide-react"

const DashboardTopBar = () => {
  return (
    <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 py-4 px-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
                <button type="button" aria-label="Add new report" className="flex h-11 w-11 items-center justify-center border border-border-strong bg-surface text-text transition hover:bg-surface-muted cursor-pointer">
                    <Plus size={22} />
                </button>

                <div className="hidden sm:block">
                    <span className="font-heading text-2xl font-semibold text-text">
                        Zorg-Advies
                    </span>
                </div>
            </div>

            <div className="hidden max-w-xl flex-1 md:block">
                <label className="relative block">
                    <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                    <input type="text" placeholder="Search clients..." className="h-11 w-full border border-border-strong bg-surface pl-11 pr-4 text-base text-text outline-none placeholder:text-text-muted focus:border-primary" />
                </label>
            </div>

            <div className="flex items-center gap-3 text-text">
                <button type="button" aria-label="Notifications" className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-surface-muted">
                    <Bell size={20} />
                </button>
                <button type="button" aria-label="Profile" className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-surface-muted">
                    <User size={20} />
                </button>
                <button type="button" aria-label="Menu" className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-surface-muted md:hidden">
                    <Menu size={20} />
                </button>
            </div>
        </div>
    </header>
  )
}

export default DashboardTopBar
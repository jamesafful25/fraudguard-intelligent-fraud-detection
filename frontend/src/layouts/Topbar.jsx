

import { Search, Bell, ChevronDown } from 'lucide-react'

function Topbar() {
    return (
        <header className="topbar flex w-full shrink-0 items-center justify-between px-7">

            {/* Search */}
            <div className="relative w-full max-w-[820px]">
                <Search
                    size={21}
                    className="topbar-icon absolute left-4 top-1/2 -translate-y-1/2"
                />

                <input
                    type="search"
                    placeholder="Search transactions, users, or alerts..."
                    className="topbar-search h-[46px] w-full rounded-xl pl-12 pr-4"
                />
            </div>

            {/* Notifications and Profile */}
            <div className="ml-8 flex shrink-0 items-center gap-7">

                <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-surface-secondary)]">
                    <Bell size={23} className="topbar-icon" />

                    <span className="topbar-notification absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold">
                        3
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    <div className="topbar-avatar flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold">
                        DP
                    </div>

                    <span className="topbar-user text-sm font-semibold">
                        Default Predictor
                    </span>

                    <ChevronDown size={17} className="topbar-icon" />
                </div>

            </div>

        </header>
    )
}

export default Topbar

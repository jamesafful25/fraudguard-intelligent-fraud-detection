

import { NavLink } from 'react-router-dom'

import {
    ShieldCheck,
    LayoutDashboard,
    ShieldAlert,
    Search,
    ClipboardCheck,
    ChartNoAxesCombined,
    BrainCircuit,
    PieChart,
    FileText
} from 'lucide-react'

const navigationItems = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Fraud Monitoring', path: '/fraud-monitoring', icon: ShieldAlert },
    { name: 'Transaction Explorer', path: '/transactions', icon: Search },
    { name: 'Fraud Assessment', path: '/fraud-assessment', icon: ClipboardCheck },
    { name: 'Model Performance', path: '/model-performance', icon: ChartNoAxesCombined },
    { name: 'Model Intelligence', path: '/model-intelligence', icon: BrainCircuit },
    { name: 'Risk Analytics', path: '/risk-analytics', icon: PieChart },
    { name: 'Reports', path: '/reports', icon: FileText }
]

function Sidebar() {
    return (
        <aside className="sidebar-shell flex min-h-screen w-[264px] shrink-0 flex-col text-white">

            <div className="flex h-[136px] shrink-0 flex-col">
                <div className="flex h-[132px] items-center gap-3 px-6">
                    <ShieldCheck
                        size={52}
                        strokeWidth={1.7}
                        className="text-[var(--color-sidebar-icon)]"
                    />

                    <div>
                        <h1 className="text-[22px] font-bold tracking-tight">
                            FraudGuard
                        </h1>
                        <p className="text-[11px] text-[var(--color-sidebar-muted)]">
                            Intelligent Fraud Detection
                        </p>
                    </div>
                </div>

                <div className="flex h-1 w-full">
                    <div className="w-1/3 bg-[var(--color-accent-red)]" />
                    <div className="w-1/3 bg-[var(--color-accent-gold)]" />
                    <div className="w-1/3 bg-[var(--color-accent-green)]" />
                </div>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto px-[18px] py-6">
                {navigationItems.map((item) => {
                    const Icon = item.icon

                    return (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `sidebar-nav-link flex min-h-[52px] items-center gap-4 rounded-xl px-4 text-[14px] font-medium transition-all duration-200 ${isActive ? 'sidebar-nav-active' : 'sidebar-nav-inactive'
                                }`
                            }
                        >
                            <Icon size={21} strokeWidth={2} />
                            <span>{item.name}</span>
                        </NavLink>
                    )
                })}
            </nav>

            <div className="sidebar-divider mx-7 border-t px-0 py-5">
                <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[var(--color-status-online)]" />
                    <span className="text-xs font-semibold text-[var(--color-status-online)]">
                        System Online
                    </span>
                </div>

                <p className="mt-2 text-[11px] text-[var(--color-sidebar-muted)]">
                    Fraud monitoring active
                </p>
            </div>

            <div className="sidebar-divider mx-7 border-t py-4">
                <p className="text-xs font-medium text-white">
                    FraudGuard v1.0.0
                </p>
                <p className="mt-1 text-xs text-[var(--color-sidebar-muted)]">
                    CDH Securities
                </p>
            </div>

        </aside>
    )
}

export default Sidebar

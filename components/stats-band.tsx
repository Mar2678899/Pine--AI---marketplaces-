import { ShieldCheck, CreditCard, Star } from "lucide-react"

const stats = [
  { value: "1000+", label: "AI Apps & Agents" },
  { value: "250K+", label: "Active Subscribers" },
  { value: "10M+", label: "Total Installs" },
]

const badges = [
  {
    icon: ShieldCheck,
    title: "Verified & Secure",
    desc: "Every AI is checked for quality and safety",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    desc: "100% secure subscription billing",
  },
  {
    icon: Star,
    title: "Trusted by Users",
    desc: "4.7 average rating",
  },
]

export function StatsBand() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-6 rounded-3xl border border-primary/20 bg-card p-6 sm:p-8 lg:grid-cols-2 lg:gap-10">
        {/* Numbers */}
        <dl className="grid grid-cols-3 gap-4 lg:border-r lg:border-border lg:pr-10">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <dd className="text-2xl font-semibold text-primary sm:text-3xl">
                {stat.value}
              </dd>
              <dt className="mt-1 text-xs leading-tight text-muted-foreground sm:text-sm">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>

        {/* Trust badges */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {badges.map((badge) => {
            const Icon = badge.icon
            return (
              <div key={badge.title} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium">{badge.title}</p>
                  <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                    {badge.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

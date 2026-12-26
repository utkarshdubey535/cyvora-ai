import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  description: string
  icon: LucideIcon
  color: string
}

export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
  color
}: StatCardProps) {

  return (
    <div className="bg-[#0e1522] border border-slate-800
    rounded-xl p-5 hover:border-slate-600
    transition-all duration-300">

      <div className="flex items-center justify-between">

        <p className="text-sm text-slate-400">
          {title}
        </p>

        <div
          className="p-3 rounded-lg"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon size={23} color={color} />
        </div>

      </div>

      <h2 className="text-3xl font-bold mt-3">
        {value}
      </h2>

      <p className="text-xs text-slate-500 mt-3">
        {description}
      </p>

    </div>
  )
}
import { ShieldCheck, Clock } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function Header() {

  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <header className="sticky top-0 z-20 h-20
    bg-[#0c111c] border-b border-slate-800
    flex items-center justify-between px-6">

      <div>
        <h2 className="text-lg font-semibold">
          Security Operations Center
        </h2>

        <p className="text-xs text-slate-500 mt-1">
          Threat Monitoring & Digital Investigation
        </p>
      </div>

      <div className="flex items-center gap-5">

        <div className="hidden md:flex items-center
        gap-2 text-sm text-slate-400">
          <Clock size={17} />
          {time.toLocaleTimeString()}
        </div>

        <div className="hidden sm:flex items-center gap-2
        bg-cyan-500/10 border border-cyan-500/20
        rounded-lg px-3 py-2 text-cyan-400 text-xs">

          <ShieldCheck size={16} />
          Demo Workspace

        </div>

        <div className="w-10 h-10 rounded-full
        bg-cyan-600 flex items-center justify-center
        font-bold">

          U

        </div>

      </div>

    </header>
  )
}
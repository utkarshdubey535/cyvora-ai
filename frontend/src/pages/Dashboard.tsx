import {
  ShieldAlert,
  Activity,
  Fingerprint,
  Cloud
} from 'lucide-react'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

import StatCard from '../components/StatCard'

const activityData = [
  { time: '00:00', events: 120, threats: 8 },
  { time: '04:00', events: 180, threats: 15 },
  { time: '08:00', events: 350, threats: 28 },
  { time: '12:00', events: 280, threats: 18 },
  { time: '16:00', events: 480, threats: 42 },
  { time: '20:00', events: 390, threats: 24 },
  { time: '23:59', events: 250, threats: 12 }
]

const severityData = [
  { name: 'Critical', value: 8, color: '#ef4444' },
  { name: 'High', value: 17, color: '#f97316' },
  { name: 'Medium', value: 32, color: '#eab308' },
  { name: 'Low', value: 43, color: '#22c55e' }
]

export default function Dashboard() {

  return (
    <div className="space-y-6">

      <div>
        <p className="text-cyan-400 text-xs tracking-widest mb-2">
          SECURITY OPERATIONS
        </p>

        <h1 className="text-3xl font-bold">
          Security Overview
        </h1>

        <p className="text-slate-400 mt-2">
          Monitor threats, incidents and cloud security activity.
        </p>

        <p className="text-amber-400 text-xs mt-2">
          Demo analytics — backend not connected
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2
      xl:grid-cols-4 gap-5">

        <StatCard
          title="Security Events"
          value="2,048"
          description="Sample monitored events"
          icon={Activity}
          color="#22d3ee"
        />

        <StatCard
          title="Detected Threats"
          value={100}
          description="Sample threat detections"
          icon={ShieldAlert}
          color="#ef4444"
        />

        <StatCard
          title="Active Incidents"
          value={12}
          description="Sample investigation queue"
          icon={Fingerprint}
          color="#a855f7"
        />

        <StatCard
          title="Cloud Resources"
          value={36}
          description="Sample cloud inventory"
          icon={Cloud}
          color="#3b82f6"
        />

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        <div className="xl:col-span-2 bg-[#0e1522]
        border border-slate-800 rounded-xl p-5">

          <h2 className="font-semibold text-lg">
            Security Activity
          </h2>

          <p className="text-xs text-slate-500 mb-6">
            Event and threat activity over 24 hours
          </p>

          <ResponsiveContainer width="100%" height={300}>

            <AreaChart data={activityData}>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#1e293b"
              />

              <XAxis dataKey="time" stroke="#64748b" />

              <YAxis stroke="#64748b" />

              <Tooltip contentStyle={{
                background: '#0f172a',
                border: '1px solid #334155',
                borderRadius: 8
              }} />

              <Area
                type="monotone"
                dataKey="events"
                stroke="#22d3ee"
                fill="#22d3ee"
                fillOpacity={0.12}
              />

              <Area
                type="monotone"
                dataKey="threats"
                stroke="#ef4444"
                fill="#ef4444"
                fillOpacity={0.1}
              />

            </AreaChart>

          </ResponsiveContainer>

        </div>

        <div className="bg-[#0e1522] border border-slate-800
        rounded-xl p-5">

          <h2 className="font-semibold text-lg">
            Threat Severity
          </h2>

          <ResponsiveContainer width="100%" height={240}>

            <PieChart>
              <Pie
                data={severityData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
              >
                {severityData.map(item => (
                  <Cell key={item.name} fill={item.color} />
                ))}
              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

          <div className="space-y-3">

            {severityData.map(item => (
              <div
                key={item.name}
                className="flex justify-between text-sm"
              >
                <span className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ background: item.color }}
                  />
                  {item.name}
                </span>

                <span>{item.value}%</span>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  )
}
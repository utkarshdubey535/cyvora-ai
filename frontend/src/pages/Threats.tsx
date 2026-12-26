import { useState, useEffect } from 'react'
import { Search, Radar } from 'lucide-react'
import type { Threat, ThreatStatus } from '../types/security'

const sampleThreats: Threat[] = [
  {
    id: 'THR-001',
    title: 'Suspicious Login Activity',
    sourceIP: '192.0.2.105',
    severity: 'High',
    status: 'Open',
    timestamp: '10:32 AM'
  },
  {
    id: 'THR-002',
    title: 'Unusual Cloud API Request',
    sourceIP: '198.51.100.24',
    severity: 'Critical',
    status: 'Investigating',
    timestamp: '10:45 AM'
  },
  {
    id: 'THR-003',
    title: 'Multiple Failed Logins',
    sourceIP: '203.0.113.17',
    severity: 'Medium',
    status: 'Open',
    timestamp: '11:02 AM'
  }
]

export default function Threats() {

  const [threats, setThreats] = useState<Threat[]>(() => {
    try {
      const saved = localStorage.getItem('cyvora-threats')
      return saved ? JSON.parse(saved) : sampleThreats
    } catch {
      return sampleThreats
    }
  })

  const [search, setSearch] = useState('')
  const [severity, setSeverity] = useState('All')

  useEffect(() => {
    localStorage.setItem(
      'cyvora-threats',
      JSON.stringify(threats)
    )
  }, [threats])

  const filteredThreats = threats.filter(threat =>
    (
      threat.title.toLowerCase().includes(search.toLowerCase()) ||
      threat.sourceIP.includes(search) ||
      threat.id.toLowerCase().includes(search.toLowerCase())
    ) &&
    (severity === 'All' || threat.severity === severity)
  )

  function updateStatus(id: string, status: ThreatStatus) {
    setThreats(previous =>
      previous.map(threat =>
        threat.id === id ? { ...threat, status } : threat
      )
    )
  }

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Radar className="text-cyan-400" />
          Threat Detection
        </h1>

        <p className="text-slate-400 mt-2">
          Monitor and manage security alerts
        </p>

        <p className="text-amber-400 text-xs mt-2">
          Simulated security events
        </p>
      </div>

      <div className="flex flex-wrap gap-4">

        <div className="flex items-center gap-3 bg-[#0e1522]
        border border-slate-800 rounded-lg px-4 flex-1">

          <Search size={18} className="text-slate-500" />

          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search threats..."
            className="bg-transparent outline-none py-3 w-full"
          />

        </div>

        <select
          value={severity}
          onChange={e => setSeverity(e.target.value)}
          className="bg-[#0e1522] border border-slate-800
          rounded-lg px-4 py-3"
        >
          {['All', 'Critical', 'High', 'Medium', 'Low'].map(item => (
            <option key={item}>{item}</option>
          ))}
        </select>

      </div>

      <div className="bg-[#0e1522] border border-slate-800
      rounded-xl overflow-x-auto">

        <table className="w-full text-left text-sm">

          <thead className="bg-slate-800/40 text-slate-400">
            <tr>
              {['ID', 'Threat', 'Source IP', 'Severity', 'Status', 'Time']
                .map(item => (
                  <th key={item} className="p-4">{item}</th>
                ))}
            </tr>
          </thead>

          <tbody>

            {filteredThreats.map(threat => (
              <tr
                key={threat.id}
                className="border-t border-slate-800
                hover:bg-slate-800/30"
              >
                <td className="p-4 text-cyan-400">{threat.id}</td>

                <td className="p-4">{threat.title}</td>

                <td className="p-4 font-mono">{threat.sourceIP}</td>

                <td className={`p-4 font-semibold ${
                  threat.severity === 'Critical'
                    ? 'text-red-400'
                    : threat.severity === 'High'
                    ? 'text-orange-400'
                    : threat.severity === 'Medium'
                    ? 'text-yellow-400'
                    : 'text-green-400'
                }`}>
                  {threat.severity}
                </td>

                <td className="p-4">
                  <select
                    value={threat.status}
                    onChange={e => updateStatus(
                      threat.id,
                      e.target.value as ThreatStatus
                    )}
                    className="bg-slate-800 rounded-md p-2"
                  >
                    <option>Open</option>
                    <option>Investigating</option>
                    <option>Resolved</option>
                  </select>
                </td>

                <td className="p-4 text-slate-400">
                  {threat.timestamp}
                </td>

              </tr>
            ))}

          </tbody>

        </table>

        {filteredThreats.length === 0 && (
          <p className="p-8 text-center text-slate-500">
            No matching threats found.
          </p>
        )}

      </div>

    </div>
  )
}
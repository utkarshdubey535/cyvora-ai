export type Severity =
  'Critical' | 'High' | 'Medium' | 'Low'

export type ThreatStatus =
  'Open' | 'Investigating' | 'Resolved'

export interface Threat {
  id: string
  title: string
  sourceIP: string
  severity: Severity
  status: ThreatStatus
  timestamp: string
}
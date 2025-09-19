"use client"

import { useEffect, useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Phone, Stethoscope, Clock } from "lucide-react"

type Appointment = {
  _id: string
  patientName: string
  patientPhone?: string
  status: "new" | "in_progress" | "resolved" | "cancelled"
  reportId: string
  medications?: string[]
}

export default function CaseTrackerPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [medDraft, setMedDraft] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)

  const load = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/appointments')
      const data = await res.json()
      if (data?.success) setAppointments(data.items || [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const updateStatus = async (id: string, status: Appointment["status"]) => {
    await fetch('/api/appointments', { method: 'PATCH', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ id, status }) })
    await load()
  }

  const addMedication = async (id: string) => {
    const med = (medDraft[id] || '').trim()
    if (!med) return
    await fetch('/api/appointments', { method: 'PATCH', headers: { 'Content-Type':'application/json' }, body: JSON.stringify({ id, $push: { medications: med } }) })
    setMedDraft(prev => ({ ...prev, [id]: '' }))
    await load()
  }

  return (
    <AuthGuard requiredRole="ngo">
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-accent/10">
        <Navigation userRole="ngo" />
        <div className="md:ml-64 p-4 md:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold">Case Management</h1>
            <p className="text-sm text-muted-foreground">Manage doctor pings and appointments</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>New Appointments</CardTitle>
            </CardHeader>
            <CardContent>
              {loading && <div className="text-sm text-muted-foreground">Loading…</div>}
              {!loading && appointments.length === 0 && (
                <div className="text-sm text-muted-foreground">No appointments yet.</div>
              )}

              <div className="divide-y">
                {appointments.map((a) => (
                  <div key={a._id} className="py-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <Stethoscope className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <div className="font-medium">{a.patientName}</div>
                        <Badge variant="secondary" className="text-xs uppercase">{a.status}</Badge>
                      </div>
                      <div className="text-xs text-muted-foreground flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{a.patientPhone || 'N/A'}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />Report #{a.reportId}</span>
                      </div>
                      {a.medications && a.medications.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {a.medications.map((m, i)=> (
                            <Badge key={i} variant="outline" className="text-xs">{m}</Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Input
                        placeholder="Add medication"
                        value={medDraft[a._id] || ''}
                        onChange={e=>setMedDraft(p=>({ ...p, [a._id]: e.target.value }))}
                        className="w-48"
                      />
                      <Button size="sm" onClick={() => addMedication(a._id)}>Save</Button>
                      <Button size="sm" variant="outline" onClick={()=>window.location.href = `/report/20`}>View Report</Button>
                      {a.status !== 'in_progress' && (
                        <Button size="sm" variant="outline" onClick={()=>updateStatus(a._id, 'in_progress')}>Start</Button>
                      )}
                      {a.status !== 'resolved' && (
                        <Button size="sm" variant="outline" onClick={()=>updateStatus(a._id, 'resolved')}>Resolve</Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AuthGuard>
  )
}



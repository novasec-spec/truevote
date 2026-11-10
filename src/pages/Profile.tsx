import { useStore } from '../store/store'

export default function Profile() {
  const user = useStore((s) => s.currentUser())!
  const geo = useStore((s) => s.geo)

  const rows: [string, string][] = [
    ['Full name', user.fullName],
    ['National ID', user.nationalId],
    ['Email', user.email],
    ['Phone', user.phone],
    ['County', geo.counties.find((c) => c.id === user.countyId)?.name || ''],
    ['Constituency', geo.constituencies.find((c) => c.id === user.constituencyId)?.name || ''],
    ['Ward', geo.wards.find((w) => w.id === user.wardId)?.name || ''],
    ['Polling station', geo.pollingStations.find((p) => p.id === user.pollingStationId)?.name || ''],
    ['Status', user.status],
  ]

  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <h1 className="font-heading text-3xl font-extrabold mb-8">My Profile</h1>
      <div className="card divide-y divide-slate-100 dark:divide-slate-700">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between px-5 py-3 text-sm">
            <span className="text-slate-400">{k}</span>
            <span className="font-medium capitalize">{v}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

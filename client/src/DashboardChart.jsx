import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

export default function DashboardChart({ data }) {
  const dark = document.documentElement.dataset.theme === 'dark'
  const styles = getComputedStyle(document.documentElement)
  const token = (name) => styles.getPropertyValue(name).trim()
  const grid = token('--line')
  const tick = token('--muted')
  const ink = token('--ink')
  const surface = token('--surface')
  const accent = token('--accent')
  const remaining = dark ? '#40544a' : '#d9e2da'

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{ top: 8, right: 6, left: -23, bottom: 0 }}
        barSize={13}
      >
        <CartesianGrid stroke={grid} vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 12, fill: tick }}
          axisLine={false}
          tickLine={false}
          interval={0}
        />
        <YAxis
          tick={{ fontSize: 12, fill: tick }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          cursor={{ fill: dark ? '#ffffff0a' : '#1d2b2308' }}
          contentStyle={{
            borderRadius: 12,
            border: '1px solid ' + grid,
            background: surface,
            color: ink,
            boxShadow: '0 12px 36px rgba(20, 35, 27, .12)',
            fontSize: 13,
          }}
        />
        <Bar dataKey="completed" name="Completed" fill={accent} radius={[5, 5, 0, 0]} />
        <Bar dataKey="remaining" name="Remaining" fill={remaining} radius={[5, 5, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

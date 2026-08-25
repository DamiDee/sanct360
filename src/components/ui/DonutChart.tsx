import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface DonutSlice {
  name: string
  value: number
  color: string
}

interface DonutChartProps {
  data: DonutSlice[]
  centerLabel?: string
  centerValue?: string | number
  size?: number
  innerRadius?: number
  outerRadius?: number
  className?: string
  showLegend?: boolean
  loading?: boolean
}

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div
      className="rounded-xl px-3.5 py-2.5 shadow-xl text-white border border-white/10 backdrop-blur-md"
      style={{ background: 'rgba(10, 22, 40, 0.92)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <div className="flex items-center gap-2 mb-1">
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.payload.color }} />
        <span className="text-xs font-semibold text-slate-300">{d.name}</span>
      </div>
      <p className="text-lg font-extrabold leading-none" style={{ fontVariantNumeric: 'tabular-nums' }}>
        {d.value.toLocaleString()}
      </p>
    </div>
  )
}

export function DonutChart({
  data, centerLabel, centerValue, size = 180, innerRadius, outerRadius,
  className, showLegend = true, loading = false,
}: DonutChartProps) {
  const inner = innerRadius ?? size * 0.33
  const outer = outerRadius ?? size * 0.44

  if (loading) {
    return (
      <div className={cn('flex flex-col items-center gap-4', className)}>
        <div className="shimmer rounded-full" style={{ width: size, height: size }} />
      </div>
    )
  }

  return (
    <div className={cn('flex flex-col items-center', className)} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
        style={{ width: size, height: size }}
        className="relative"
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={inner}
              outerRadius={outer}
              paddingAngle={3}
              dataKey="value"
              strokeWidth={0}
              animationBegin={0}
              animationDuration={700}
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        {(centerLabel || centerValue !== undefined) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            {centerValue !== undefined && (
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-extrabold text-slate-900 leading-none tracking-tight"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {centerValue.toLocaleString()}
              </motion.span>
            )}
            {centerLabel && (
              <span className="text-[11px] text-slate-400 mt-1 font-semibold uppercase tracking-wider">{centerLabel}</span>
            )}
          </div>
        )}
      </motion.div>

      {/* Legend */}
      {showLegend && (
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4 w-full pt-3 border-t border-[var(--border-subtle)]">
          {data.map((d, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: d.color }} />
              <span className="text-xs text-slate-600 truncate font-semibold">{d.name}</span>
              <span className="text-xs font-bold text-slate-900 ml-auto" style={{ fontVariantNumeric: 'tabular-nums' }}>
                {d.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

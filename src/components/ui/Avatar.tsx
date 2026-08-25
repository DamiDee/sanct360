import { cn, getInitials, avatarUrl as buildAvatarUrl } from '@/lib/utils'

interface AvatarProps {
  name?: string
  src?: string
  size?: number
  className?: string
  ring?: boolean
  ringColor?: string
}

export function Avatar({ name = 'User', src, size = 36, className, ring = false, ringColor }: AvatarProps) {
  const fallbackUrl = buildAvatarUrl(name, size * 2) // 2x for retina
  const imgSrc = src || fallbackUrl

  return (
    <div
      className={cn(
        'rounded-full overflow-hidden flex-shrink-0 bg-slate-200',
        ring && 'ring-2 ring-white',
        className
      )}
      style={{ width: size, height: size, ...(ring && ringColor ? { outlineColor: ringColor } : {}) }}
    >
      <img
        src={imgSrc}
        alt={name}
        width={size}
        height={size}
        className="w-full h-full object-cover"
        onError={(e) => {
          // Fallback to initials on image error
          const target = e.currentTarget
          target.style.display = 'none'
          const parent = target.parentElement
          if (parent) {
            parent.style.background = '#3B82F6'
            parent.style.display = 'flex'
            parent.style.alignItems = 'center'
            parent.style.justifyContent = 'center'
            parent.style.color = 'white'
            parent.style.fontWeight = '600'
            parent.style.fontSize = `${size * 0.38}px`
            parent.textContent = getInitials(name)
          }
        }}
      />
    </div>
  )
}

interface AvatarStackProps {
  names: string[]
  srcs?: (string | undefined)[]
  size?: number
  max?: number
  className?: string
}

export function AvatarStack({ names, srcs = [], size = 32, max = 6, className }: AvatarStackProps) {
  const visible = names.slice(0, max)
  const overflow = names.length - max

  return (
    <div className={cn('flex items-center', className)} style={{ gap: -(size / 4) }}>
      {visible.map((name, i) => (
        <div
          key={i}
          className="rounded-full ring-2 ring-white flex-shrink-0"
          style={{ marginLeft: i === 0 ? 0 : -(size / 4) }}
          title={name}
        >
          <Avatar name={name} src={srcs[i]} size={size} />
        </div>
      ))}
      {overflow > 0 && (
        <div
          className="rounded-full ring-2 ring-white bg-slate-200 flex items-center justify-center flex-shrink-0 text-slate-600 font-semibold"
          style={{ width: size, height: size, marginLeft: -(size / 4), fontSize: size * 0.32 }}
        >
          +{overflow}
        </div>
      )}
    </div>
  )
}

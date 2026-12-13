import { useId } from 'react'
import { TARP_COLORS, type TarpColorId } from './campingData'

type Walls = Record<'front' | 'back' | 'left' | 'right', string>

export function TarpPreview({ color, walls, poles, roof = true, reverse = false }: {
  color: TarpColorId
  walls: Walls
  poles: boolean
  roof?: boolean
  reverse?: boolean
}) {
  const id = useId()
  const fabric = TARP_COLORS.find(c => c.id === color)!.hex
  const pole = poles ? '#e9a748' : '#526781'
  function wall(side: keyof Walls, transform: string) {
    const material = walls[side]
    if (material.startsWith('오픈')) return null
    const mesh = material.includes('메쉬')
    const clear = material.includes('TPU')
    return <g transform={transform} stroke="#172739" strokeWidth="1.4">
      <rect width="100" height="80" fill={mesh ? '#19314577' : clear ? '#b4e9ff99' : fabric} />
      {mesh ? <rect width="100" height="80" fill={'url(#' + id + ')'} />
        : clear ? <path d="M8 65L36 9h8L16 65Zm50 0L86 9h4L62 65Z" fill="#ffffff80" stroke="none" />
        : <path d="M9 64V17Q9 11 16 11H84Q91 11 91 17V64Z" fill="#101d332e" stroke="#ffffff85" />}
      <path d="M0 76H100M50 0V80" strokeWidth="2" />
    </g>
  }
  return <svg className="tarp-model" viewBox="0 0 380 225" role="img" aria-label={reverse ? '후면과 오른쪽 설치 예시' : '정면과 왼쪽 설치 예시'}>
    <defs>
      <pattern id={id} width="3" height="3" patternUnits="userSpaceOnUse">
        <path d="M0 3V0H3" stroke="#111f35" strokeWidth=".8" fill="none" />
      </pattern>
    </defs>
    <path d="M12 157L231 107 365 163 143 216Z" fill="#24425e1c" />
    <path d="M42 146L230 105 333 157 145 198Z" fill="#2d496340" />
    {wall(reverse ? 'front' : 'back', 'matrix(1.88 -.41 0 1 42 66)')}
    {wall(reverse ? 'left' : 'right', 'matrix(1.03 .52 0 1 230 25)')}
    {wall(reverse ? 'right' : 'left', 'matrix(1.03 .52 0 1 42 66)')}
    {wall(reverse ? 'back' : 'front', 'matrix(1.88 -.41 0 1 145 118)')}
    {roof && <g fill={fabric} stroke="#172739" strokeLinejoin="round">
      <path d="M42 66L136 6 239 58 145 118Z" />
      <path d="M42 66L136 6 239 58 145 118Z" fill="#ffffff31" />
      <path d="M136 6L230 25 333 77 239 58Z" />
      <path d="M145 118L239 58 333 77V85L239 66 145 126Z" />
      <path d="M42 66L145 118V126L42 74Z" />
      <path d="M42 66L134 64 145 118M239 58L134 64 136 6M239 58L235 29 333 77" fill="none" stroke="#ffffff44" />
    </g>}
    <path d="M42 66V146M145 118V198M239 58V178M333 77V157" stroke={pole} strokeWidth="3.3" />
    {poles && <path d="M42 66L12 155M145 118L115 208M239 58L274 198M333 77L369 163" stroke="#b07830" fill="none" />}
  </svg>
}

export function PartIcon({ group, side }: { group: string; side?: string }) {
  return <svg className="part-icon" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="#254460" strokeWidth="2" strokeLinejoin="round">
    {group === 'tarp' ? <>
      <path d="M8 27v21m21-14v22m27-32v22M42 28v23" />
      <path d="M7 27 22 12 44 8 57 24 29 35Z" fill="#758567"/>
      <path d="M22 12 42 21 29 35M42 21 57 24" />
    </> : group === 'accessory' ? <>
      <path d="M10 52 45 9m-28 45L52 11M29 55l24-30M8 36l18-22" strokeWidth="4" />
      <path d="m20 38 8 7M31 26l7 6" stroke="#d48b37" strokeWidth="5" />
    </> : <g transform={side?.startsWith('side') ? 'translate(9 0) scale(.72 1)' : undefined}>
      <rect x="6" y="14" width="52" height="36" rx="2" fill={group === 'tpu' ? '#b2e4ff' : group === 'mesh' ? '#a2b2c1' : '#748467'} />
      {group === 'mesh' ? <path d="M15 14v36m8-36v36m18-36v36m8-36v36M6 23h52M6 32h52M6 41h52" strokeWidth=".8" />
        : group === 'tpu' ? <path d="M11 41 25 21m-7 21 11-16m8 16 14-20" stroke="white" strokeWidth="3" />
        : <path d="M13 44V21h38v23Z" />}
      <path d="M32 14v36" />
    </g>}
  </svg>
}

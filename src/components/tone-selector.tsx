'use client'

import type { UserPlan } from '@/types'

const TONES = ['Friendly', 'Professional', 'Urgent'] as const
export type Tone = typeof TONES[number]

interface Props {
  plan: UserPlan
  value: Tone
  onChange: (tone: Tone) => void
}

export default function ToneSelector({ plan, value, onChange }: Props) {
  const isPro = plan === 'pro'

  return (
    <div>
      <label className="block text-sm text-gray-600 mb-1.5">
        Follow-up tone
        {!isPro && (
          <span className="ml-2 text-xs text-gray-400 border border-gray-200 rounded px-1.5 py-0.5">
            Pro
          </span>
        )}
      </label>
      <div className={`flex gap-2 ${!isPro ? 'opacity-40' : ''}`}>
        {TONES.map(tone => (
          <button
            key={tone}
            type="button"
            disabled={!isPro}
            onClick={() => onChange(tone)}
            title={!isPro ? 'Upgrade to customize how you follow up' : undefined}
            className={`
              px-3 py-1.5 rounded-md text-xs border transition-colors disabled:cursor-not-allowed
              ${value === tone && isPro
                ? 'bg-black text-white border-black'
                : 'border-gray-200 text-gray-600 hover:border-gray-400'
              }
            `}
          >
            {tone}
          </button>
        ))}
      </div>
      {!isPro && (
        <p className="text-xs text-gray-400 mt-1.5">
          Upgrade to customize how you follow up
        </p>
      )}
    </div>
  )
}

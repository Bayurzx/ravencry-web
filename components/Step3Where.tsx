'use client'

import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import LocationPicker from '@/components/LocationPicker'
import { useGeolocation } from '@/hooks/useGeolocation'
import { errorClass, fieldClass, labelClass } from '@/lib/ui'
import type { ReportFormData } from '@/types'

export default function Step3Where({
  data,
  update,
  showErrors,
}: {
  data: ReportFormData
  update: (patch: Partial<ReportFormData>) => void
  showErrors: boolean
}) {
  const { t } = useTranslation()
  const { lat, lng, loading, error, requestLocation } = useGeolocation()

  useEffect(() => {
    if (lat != null && lng != null) {
      update({ coordinates: { lat, lng } })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lat, lng])

  const locError = showErrors && !data.last_seen_location.trim()

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-foreground">{t('step3_title')}</h2>

      <div>
        <label htmlFor="location" className={labelClass}>
          Where were they last seen? *
        </label>
        <input
          id="location"
          type="text"
          value={data.last_seen_location}
          onChange={(e) => update({ last_seen_location: e.target.value })}
          placeholder={t('location_placeholder')}
          className={fieldClass}
        />
        {locError && <p className={errorClass}>Location is required.</p>}
      </div>

      <button
        type="button"
        onClick={requestLocation}
        className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-border bg-card font-semibold text-foreground"
      >
        📍 {loading ? t('loading') : t('use_my_location')}
      </button>
      {error && <p className={errorClass}>{error}</p>}

      <LocationPicker
        value={data.coordinates}
        onChange={(coords) => update({ coordinates: coords })}
      />

      <div>
        <label htmlFor="when" className={labelClass}>
          {t('when_hint')}
        </label>
        <input
          id="when"
          type="datetime-local"
          value={data.last_seen_time ?? ''}
          onChange={(e) => update({ last_seen_time: e.target.value })}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="extra" className={labelClass}>
          {t('extra_details')}
        </label>
        <textarea
          id="extra"
          rows={3}
          value={data.extra ?? ''}
          onChange={(e) => update({ extra: e.target.value })}
          className={fieldClass}
        />
      </div>
    </div>
  )
}

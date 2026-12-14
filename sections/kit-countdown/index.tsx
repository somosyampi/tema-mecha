import { LandingCountdown } from '@useyampi/store-components/landing-countdown'
import type { Props } from '../../src/shared'

export default function KitCountdown({ settings, model }: Props) {
  return (
    model.page === 'landing' && (
      <div className="lp-countdown">
        <LandingCountdown settings={settings} />
      </div>
    )
  )
}

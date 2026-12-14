import { LandingGuarantees } from '@useyampi/store-components/landing-guarantees'
import { Icon, type Props } from '../../src/shared'

export default function KitGuarantees({ settings, model }: Props) {
  return (
    model.page === 'landing' && (
      <div className="lp-guarantees">
        <LandingGuarantees settings={settings} icon={(name) => <Icon name={name} />} />
      </div>
    )
  )
}

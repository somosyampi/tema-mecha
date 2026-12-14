import { Video } from '@useyampi/store-components/video'
import { MechaArt } from '../../src/art'
import { Block, Heading, Hint, type Props } from '../../src/shared'

export default function VideoSection({ settings, preview }: Props) {
  if (!settings.url && !preview) return null

  return (
    <Block settings={settings} name="video-block">
      <div className="wrap" data-width={settings.width}>
        <Heading settings={settings} center />
        {settings.url ? (
          <Video url={settings.url} title={settings.title ?? ''} sizes={settings.width === 'full' ? '100vw' : '(min-width: 1100px) 1040px, 100vw'} />
        ) : (
          <>
            <div className="video video-example">
              <MechaArt />
            </div>
            <Hint>Cole o endereço de um vídeo do YouTube no campo da seção.</Hint>
          </>
        )}
      </div>
    </Block>
  )
}

import { Block, fold, Heading, Icon, type Props, type Settings } from '../../src/shared'

function Cell({ value, yes, no }: { value: string; yes: string; no: string }) {
  const word = fold(value || '')
  if (['sim', 's', 'yes', '✓'].includes(word))
    return (
      <span className="compare-mark" data-mark="yes">
        <Icon name="yes" />
        <span className="sr-only">{yes}</span>
      </span>
    )
  if (['nao', 'n', 'no', '✗', 'x', ''].includes(word))
    return (
      <span className="compare-mark" data-mark="no">
        <Icon name="no" />
        <span className="sr-only">{no}</span>
      </span>
    )
  return <span className="compare-text">{value}</span>
}

export default function Compare({ settings }: Props) {
  const rows = (settings.rows as Settings[]).filter((row) => row.feature)
  if (!rows.length) return null
  const ours = settings.ours_label || 'Nós'
  const theirs = settings.theirs_label || 'Outros'

  return (
    <Block settings={settings} name="comparison">
      <div className="wrap">
        <Heading settings={settings} center />
        <div className="comparison-frame">
          <table className="comparison-table">
            <thead>
              <tr>
                <td />
                <th scope="col" data-ours="">
                  {ours}
                </th>
                <th scope="col">{theirs}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index}>
                  <th scope="row">{row.feature}</th>
                  <td data-ours="">
                    <Cell value={row.ours} yes="Sim" no="Não" />
                  </td>
                  <td>
                    <Cell value={row.theirs} yes="Sim" no="Não" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {settings.note && <p className="note comparison-note">{settings.note}</p>}
      </div>
    </Block>
  )
}

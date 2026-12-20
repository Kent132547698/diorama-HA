import { Billboard, Html, Text } from '@react-three/drei'
import { paramValue, type DecorationKind } from '#/decoration/catalog.ts'
import type { DecorationConfig } from '#/types.ts'
import type { ItemState } from '#/scene/decor/state.ts'
import type { CSSProperties } from 'react'

type Props = { kind: DecorationKind; item: DecorationConfig; state: ItemState | null }

// A floating, text-only readout for a numeric Home Assistant entity.
// No furniture, screen, base or other 3D geometry is drawn.
export default function SensorDisplay({ kind, item, state }: Props) {
  const p = (id: string) => paramValue(kind, item.params, id, item.variant)
  const fontSize = p('size')
  const elevation = p('elevation')
  const decimals = Math.min(3, Math.max(0, Math.round(p('decimals'))))
  const value = state?.value
  const reading = value === undefined || !Number.isFinite(value) ? '—' : value.toFixed(decimals)
  const unit = state?.unit ?? ''
  const display = unit ? `${reading} ${unit}` : reading
  const textColor = item.colors?.text ?? '#ffffff'

  return (
    <Billboard position={[0, elevation, 0]} follow lockX={false} lockY={false} lockZ={false}>
      <Text
        fontSize={fontSize}
        maxWidth={2}
        color={textColor}
        anchorX="center"
        anchorY="middle"
        textAlign="center"
        outlineWidth={0.004}
        outlineColor="#101418"
        depthOffset={-1}
      >
        {display}
      </Text>
      {item.icon && (
        <Html
          position={[-0.42, 0, 0]}
          center
          distanceFactor={8}
          occlude
          zIndexRange={[10, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <ha-icon
            icon={item.icon}
            style={{ color: textColor, '--mdc-icon-size': `${Math.max(16, fontSize * 110)}px` } as CSSProperties}
          />
        </Html>
      )}
    </Billboard>
  )
}

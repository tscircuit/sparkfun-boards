// Pad, drill and placement data from SparkFun’s published eagle board.
// https://github.com/sparkfun/LIS3DH_Breakout/blob/a57ba3b3d98e85724a43635a34a181869db26e82/Hardware/SparkFun_LIS3DH-Breakout.brd
// Upstream hardware license applies; see the source repository LICENSE.
// EAGLE tKeepout regions are not imported as enforced IPC courtyards.
export const factoryFootprints = {
  R2: {
    pcbX: -1.905,
    pcbY: 2.921,
    pcbRotation: 180.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-0.85}
          pcbY={-0.0}
          width={1.1}
          height={1.0}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.85}
          pcbY={0.0}
          width={1.1}
          height={1.0}
        />
      </footprint>
    ),
  },
  R3: {
    pcbX: 4.318,
    pcbY: 2.794,
    pcbRotation: 0.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-0.85}
          pcbY={0.0}
          width={1.1}
          height={1.0}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.85}
          pcbY={0.0}
          width={1.1}
          height={1.0}
        />
      </footprint>
    ),
  },
} as const

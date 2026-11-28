// Pad, drill and placement data from SparkFun’s published eagle board.
// https://github.com/sparkfun/I2S_Audio_Breakout/blob/4b6487e40ee022b4924a7f498bb211c3212f24e1/Hardware/SparkFun_I2S_Audio_Breakout.brd
// Upstream hardware license applies; see the source repository LICENSE.
// EAGLE tKeepout regions are not imported as enforced IPC courtyards.
export const factoryFootprints = {
  C1: {
    pcbX: 1.0414,
    pcbY: -5.08,
    pcbRotation: 270.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-0.9}
          pcbY={-0.0}
          width={0.8}
          height={1.2}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.9}
          pcbY={0.0}
          width={0.8}
          height={1.2}
        />
      </footprint>
    ),
  },
  C2: {
    pcbX: -0.5334,
    pcbY: -5.1308,
    pcbRotation: 270.0,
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
} as const

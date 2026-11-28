// Pad, drill and placement data from SparkFun’s published eagle board.
// https://github.com/sparkfun/PCA9306_Level_Translator_Breakout/blob/900d87cd963127ef8dbb335c340fc24a5815aa8b/Hardware/SparkFun_Level_Translator_PCA9306.brd
// Upstream hardware license applies; see the source repository LICENSE.
// EAGLE tKeepout regions are not imported as enforced IPC courtyards.
export const factoryFootprints = {
  U1: {
    pcbX: 0.635,
    pcbY: 0.0,
    pcbRotation: 0.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-1.57}
          pcbY={0.734}
          width={0.8}
          height={0.3}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={-1.57}
          pcbY={0.234}
          width={0.8}
          height={0.3}
        />
        <smtpad
          portHints={["pin3"]}
          shape="rect"
          pcbX={-1.57}
          pcbY={-0.266}
          width={0.8}
          height={0.3}
        />
        <smtpad
          portHints={["pin4"]}
          shape="rect"
          pcbX={-1.57}
          pcbY={-0.766}
          width={0.8}
          height={0.3}
        />
        <smtpad
          portHints={["pin5"]}
          shape="rect"
          pcbX={1.53}
          pcbY={-0.766}
          width={0.8}
          height={0.3}
        />
        <smtpad
          portHints={["pin6"]}
          shape="rect"
          pcbX={1.53}
          pcbY={-0.266}
          width={0.8}
          height={0.3}
        />
        <smtpad
          portHints={["pin7"]}
          shape="rect"
          pcbX={1.53}
          pcbY={0.234}
          width={0.8}
          height={0.3}
        />
        <smtpad
          portHints={["pin8"]}
          shape="rect"
          pcbX={1.53}
          pcbY={0.734}
          width={0.8}
          height={0.3}
        />
      </footprint>
    ),
  },
  C1: {
    pcbX: 3.0988,
    pcbY: 3.048,
    pcbRotation: 90.0,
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
    pcbX: 1.6256,
    pcbY: 3.048,
    pcbRotation: 90.0,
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
  R4: {
    pcbX: 0.127,
    pcbY: 3.048,
    pcbRotation: 90.0,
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
  R5: {
    pcbX: -1.651,
    pcbY: 3.064,
    pcbRotation: 90.0,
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

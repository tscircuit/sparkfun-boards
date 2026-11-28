// Pad, drill and placement data from SparkFun’s published eagle board.
// https://github.com/sparkfun/HIH6130_Breakout/blob/90fb053f9f53d68abcf899989816d925ec3182c6/Hardware/HIH6130_Breakout.brd
// Upstream hardware license applies; see the source repository LICENSE.
// EAGLE tKeepout regions are not imported as enforced IPC courtyards.
export const factoryFootprints = {
  U1: {
    pcbX: 0.0,
    pcbY: 1.27,
    pcbRotation: 270.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-1.905}
          pcbY={-2.6162}
          width={0.6096}
          height={2.2098}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={-0.635}
          pcbY={-2.6162}
          width={0.6096}
          height={2.2098}
        />
        <smtpad
          portHints={["pin3"]}
          shape="rect"
          pcbX={0.635}
          pcbY={-2.6162}
          width={0.6096}
          height={2.2098}
        />
        <smtpad
          portHints={["pin4"]}
          shape="rect"
          pcbX={1.905}
          pcbY={-2.6162}
          width={0.6096}
          height={2.2098}
        />
        <smtpad
          portHints={["pin5"]}
          shape="rect"
          pcbX={1.905}
          pcbY={2.6162}
          width={0.6096}
          height={2.2098}
        />
        <smtpad
          portHints={["pin6"]}
          shape="rect"
          pcbX={0.635}
          pcbY={2.6162}
          width={0.6096}
          height={2.2098}
        />
        <smtpad
          portHints={["pin7"]}
          shape="rect"
          pcbX={-0.635}
          pcbY={2.6162}
          width={0.6096}
          height={2.2098}
        />
        <smtpad
          portHints={["pin8"]}
          shape="rect"
          pcbX={-1.905}
          pcbY={2.6162}
          width={0.6096}
          height={2.2098}
        />
      </footprint>
    ),
  },
  C1: {
    pcbX: -1.905,
    pcbY: 5.08,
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
  C2: {
    pcbX: 1.905,
    pcbY: 5.08,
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
} as const

// Pad, drill and placement data from SparkFun’s published eagle board.
// https://github.com/sparkfun/Hall-Effect_Current_Sensor_Breakout-ACS712/blob/332bba49b1037b1ef870a19c0c5bcf1de8561172/Hardware/SparkFun_ACS723_Current_Sensor_Breakout.brd
// Upstream hardware license applies; see the source repository LICENSE.
// EAGLE tKeepout regions are not imported as enforced IPC courtyards.
export const factoryFootprints = {
  JP2: {
    pcbX: -8.255,
    pcbY: 3.81,
    pcbRotation: 0.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <platedhole
          portHints={["pin1"]}
          shape="circle"
          pcbX={0.0}
          pcbY={0.0}
          holeDiameter={3.81}
          outerDiameter={6.1976}
        />
      </footprint>
    ),
  },
  JP3: {
    pcbX: -4.445,
    pcbY: -1.27,
    pcbRotation: 90.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <platedhole
          portHints={["pin1"]}
          shape="circle"
          pcbX={0.0}
          pcbY={0.0}
          holeDiameter={1.016}
          outerDiameter={1.8796}
        />
        <platedhole
          portHints={["pin2"]}
          shape="circle"
          pcbX={2.54}
          pcbY={0.0}
          holeDiameter={1.016}
          outerDiameter={1.8796}
        />
      </footprint>
    ),
  },
  JP4: {
    pcbX: -8.255,
    pcbY: -3.81,
    pcbRotation: 0.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <platedhole
          portHints={["pin1"]}
          shape="circle"
          pcbX={0.0}
          pcbY={0.0}
          holeDiameter={3.81}
          outerDiameter={6.1976}
        />
      </footprint>
    ),
  },
} as const

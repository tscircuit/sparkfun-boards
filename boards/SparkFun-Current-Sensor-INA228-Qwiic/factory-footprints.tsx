// Pad, drill and placement data from SparkFun’s published kicad board.
// https://github.com/sparkfun/SparkFun_Qwiic_Current_Sensor_INA2XX/blob/313d3e2c03218f00eb5fb051d5594f05c95abecf/Hardware/SparkFun_Qwiic_Current_Sensor_INA2XX.kicad_pcb
// Upstream hardware license applies; see the source repository LICENSE.
// EAGLE tKeepout regions are not imported as enforced IPC courtyards.
export const factoryFootprints = {
  J1: {
    pcbX: -7.9375,
    pcbY: 0.0,
    pcbRotation: 270.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-1.5}
          pcbY={-0.0}
          width={0.6}
          height={1.35}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={-0.5}
          pcbY={-0.0}
          width={0.6}
          height={1.35}
        />
        <smtpad
          portHints={["pin3"]}
          shape="rect"
          pcbX={0.5}
          pcbY={0.0}
          width={0.6}
          height={1.35}
        />
        <smtpad
          portHints={["pin4"]}
          shape="rect"
          pcbX={1.5}
          pcbY={0.0}
          width={0.6}
          height={1.35}
        />
        <smtpad
          portHints={["pinNC1"]}
          shape="rect"
          pcbX={2.8}
          pcbY={-3.675}
          width={1.2}
          height={2.0}
        />
        <smtpad
          portHints={["pinNC2"]}
          shape="rect"
          pcbX={-2.8}
          pcbY={-3.675}
          width={1.2}
          height={2.0}
        />
      </footprint>
    ),
  },
  J2: {
    pcbX: 7.9375,
    pcbY: 0.0,
    pcbRotation: 90.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-1.5}
          pcbY={-0.0}
          width={0.6}
          height={1.35}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={-0.5}
          pcbY={-0.0}
          width={0.6}
          height={1.35}
        />
        <smtpad
          portHints={["pin3"]}
          shape="rect"
          pcbX={0.5}
          pcbY={0.0}
          width={0.6}
          height={1.35}
        />
        <smtpad
          portHints={["pin4"]}
          shape="rect"
          pcbX={1.5}
          pcbY={0.0}
          width={0.6}
          height={1.35}
        />
        <smtpad
          portHints={["pinNC1"]}
          shape="rect"
          pcbX={2.8}
          pcbY={-3.675}
          width={1.2}
          height={2.0}
        />
        <smtpad
          portHints={["pinNC2"]}
          shape="rect"
          pcbX={-2.8}
          pcbY={-3.675}
          width={1.2}
          height={2.0}
        />
      </footprint>
    ),
  },
} as const

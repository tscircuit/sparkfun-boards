// Pad, drill and placement data from SparkFun’s published kicad board.
// https://github.com/sparkfun/SparkFun_Qwiic_Current_Sensor_INA2XX/blob/313d3e2c03218f00eb5fb051d5594f05c95abecf/Hardware/SparkFun_Qwiic_Current_Sensor_INA2XX.kicad_pcb
// Upstream hardware license applies; see the source repository LICENSE.
// EAGLE tKeepout regions are not imported as enforced IPC courtyards.
export const factoryFootprints = {
  U2: {
    pcbX: 0.0,
    pcbY: -2.2225,
    pcbRotation: 0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-2.2}
          pcbY={1.0}
          width={1.4}
          height={0.3}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={-2.2}
          pcbY={0.5}
          width={1.4}
          height={0.3}
        />
        <smtpad
          portHints={["pin3"]}
          shape="rect"
          pcbX={-2.2}
          pcbY={0.0}
          width={1.4}
          height={0.3}
        />
        <smtpad
          portHints={["pin4"]}
          shape="rect"
          pcbX={-2.2}
          pcbY={-0.5}
          width={1.4}
          height={0.3}
        />
        <smtpad
          portHints={["pin5"]}
          shape="rect"
          pcbX={-2.2}
          pcbY={-1.0}
          width={1.4}
          height={0.3}
        />
        <smtpad
          portHints={["pin6"]}
          shape="rect"
          pcbX={2.2}
          pcbY={-1.0}
          width={1.4}
          height={0.3}
        />
        <smtpad
          portHints={["pin7"]}
          shape="rect"
          pcbX={2.2}
          pcbY={-0.5}
          width={1.4}
          height={0.3}
        />
        <smtpad
          portHints={["pin8"]}
          shape="rect"
          pcbX={2.2}
          pcbY={0.0}
          width={1.4}
          height={0.3}
        />
        <smtpad
          portHints={["pin9"]}
          shape="rect"
          pcbX={2.2}
          pcbY={0.5}
          width={1.4}
          height={0.3}
        />
        <smtpad
          portHints={["pin10"]}
          shape="rect"
          pcbX={2.2}
          pcbY={1.0}
          width={1.4}
          height={0.3}
        />
      </footprint>
    ),
  },
} as const

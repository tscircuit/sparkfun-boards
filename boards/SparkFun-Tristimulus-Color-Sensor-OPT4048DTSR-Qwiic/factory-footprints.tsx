// Pad, drill and placement data from SparkFun’s published eagle board.
// https://github.com/sparkfun/SparkFun_Tristimulus_Color_Sensor-OPT4048/blob/e9f300b54d0f1a3485fb81930411f79493a0acc3/Hardware/Qwiic/SparkFun_Color_Sensor_OPT4048.brd
// Upstream hardware license applies; see the source repository LICENSE.
// EAGLE tKeepout regions are not imported as enforced IPC courtyards.
export const factoryFootprints = {
  JP1: {
    pcbX: 7.5946,
    pcbY: 0.0,
    pcbRotation: 90.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pinNC2"]}
          shape="rect"
          pcbX={-2.8}
          pcbY={-3.675}
          width={1.2}
          height={2.0}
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
      </footprint>
    ),
  },
  JP2: {
    pcbX: -7.62,
    pcbY: 0.0,
    pcbRotation: 270.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pinNC2"]}
          shape="rect"
          pcbX={-2.8}
          pcbY={-3.675}
          width={1.2}
          height={2.0}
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
      </footprint>
    ),
  },
} as const

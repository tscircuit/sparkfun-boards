// Pad, drill and placement data from SparkFun’s published eagle board.
// https://github.com/sparkfun/HMC6343_Breakout/blob/fbf992ea2d4b75a3d542096c5980e1a0421aec73/Hardware/SparkFun_HMC6343_Breakout.brd
// Upstream hardware license applies; see the source repository LICENSE.
// EAGLE tKeepout regions are not imported as enforced IPC courtyards.
export const factoryFootprints = {
  U1: {
    pcbX: 0.0,
    pcbY: -1.27,
    pcbRotation: 180.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin5"]}
          shape="rect"
          pcbX={-4.4}
          pcbY={0.0}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin4"]}
          shape="rect"
          pcbX={-4.4}
          pcbY={0.8}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin3"]}
          shape="rect"
          pcbX={-4.4}
          pcbY={1.6}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={-4.4}
          pcbY={2.4}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-4.4}
          pcbY={3.2}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin6"]}
          shape="rect"
          pcbX={-4.4}
          pcbY={-0.8}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin7"]}
          shape="rect"
          pcbX={-4.4}
          pcbY={-1.6}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin8"]}
          shape="rect"
          pcbX={-4.4}
          pcbY={-2.4}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin9"]}
          shape="rect"
          pcbX={-4.4}
          pcbY={-3.2}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin14"]}
          shape="rect"
          pcbX={-0.0}
          pcbY={-4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin13"]}
          shape="rect"
          pcbX={-0.8}
          pcbY={-4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin12"]}
          shape="rect"
          pcbX={-1.6}
          pcbY={-4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin11"]}
          shape="rect"
          pcbX={-2.4}
          pcbY={-4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin10"]}
          shape="rect"
          pcbX={-3.2}
          pcbY={-4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin15"]}
          shape="rect"
          pcbX={0.8}
          pcbY={-4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin16"]}
          shape="rect"
          pcbX={1.6}
          pcbY={-4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin17"]}
          shape="rect"
          pcbX={2.4}
          pcbY={-4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin18"]}
          shape="rect"
          pcbX={3.2}
          pcbY={-4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin23"]}
          shape="rect"
          pcbX={4.4}
          pcbY={0.0}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin22"]}
          shape="rect"
          pcbX={4.4}
          pcbY={-0.8}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin21"]}
          shape="rect"
          pcbX={4.4}
          pcbY={-1.6}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin20"]}
          shape="rect"
          pcbX={4.4}
          pcbY={-2.4}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin19"]}
          shape="rect"
          pcbX={4.4}
          pcbY={-3.2}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin24"]}
          shape="rect"
          pcbX={4.4}
          pcbY={0.8}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin25"]}
          shape="rect"
          pcbX={4.4}
          pcbY={1.6}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin26"]}
          shape="rect"
          pcbX={4.4}
          pcbY={2.4}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin27"]}
          shape="rect"
          pcbX={4.4}
          pcbY={3.2}
          width={1.0}
          height={0.42}
        />
        <smtpad
          portHints={["pin32"]}
          shape="rect"
          pcbX={-0.0}
          pcbY={4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin31"]}
          shape="rect"
          pcbX={0.8}
          pcbY={4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin30"]}
          shape="rect"
          pcbX={1.6}
          pcbY={4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin29"]}
          shape="rect"
          pcbX={2.4}
          pcbY={4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin28"]}
          shape="rect"
          pcbX={3.2}
          pcbY={4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin33"]}
          shape="rect"
          pcbX={-0.8}
          pcbY={4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin34"]}
          shape="rect"
          pcbX={-1.6}
          pcbY={4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin35"]}
          shape="rect"
          pcbX={-2.4}
          pcbY={4.4}
          width={0.42}
          height={1.0}
        />
        <smtpad
          portHints={["pin36"]}
          shape="rect"
          pcbX={-3.2}
          pcbY={4.4}
          width={0.42}
          height={1.0}
        />
      </footprint>
    ),
    connections: {
      pin3: "net.V3_3",
      pin11: "net.V3_3",
      pin22: "net.HMC_N_1",
      pin21: "net.V3_3",
      pin25: "net.GND",
      pin32: "net.SCL",
      pin29: "net.GND",
      pin35: "net.HMC_N_1",
      pin36: "net.SDA",
    },
  },
  C1: {
    pcbX: 6.985,
    pcbY: -1.27,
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
    connections: { pin1: "net.V3_3", pin2: "net.GND" },
    capacitance: "0.1uF",
  },
  C2: {
    pcbX: 8.89,
    pcbY: -1.27,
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
    connections: { pin1: "net.V3_3", pin2: "net.GND" },
    capacitance: "1.0uF",
  },
  R1: {
    pcbX: 2.54,
    pcbY: -8.89,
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
    connections: { pin1: "net.SCL", pin2: "net.HMC_N_4" },
    resistance: "10K",
  },
  R2: {
    pcbX: 2.54,
    pcbY: -7.62,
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
    connections: { pin1: "net.SDA", pin2: "net.HMC_N_5" },
    resistance: "10K",
  },
  JP1: {
    pcbX: 6.35,
    pcbY: -7.62,
    pcbRotation: 270.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-0.8128}
          pcbY={-0.0}
          width={0.635}
          height={1.27}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={-0.0}
          pcbY={0.0}
          width={0.635}
          height={1.27}
        />
        <smtpad
          portHints={["pin3"]}
          shape="rect"
          pcbX={0.8128}
          pcbY={0.0}
          width={0.635}
          height={1.27}
        />
      </footprint>
    ),
    connections: { pin1: "net.HMC_N_5", pin2: "net.V3_3", pin3: "net.HMC_N_4" },
  },
  J3: {
    pcbX: 2.54,
    pcbY: 8.89,
    pcbRotation: 180.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <platedhole
          portHints={["pin1"]}
          shape="circular_hole_with_rect_pad"
          pcbX={0.0}
          pcbY={-0.0}
          holeDiameter={1.016}
          rectPadWidth={1.8796}
          rectPadHeight={1.8796}
        />
        <platedhole
          portHints={["pin2"]}
          shape="circle"
          pcbX={2.54}
          pcbY={-0.0}
          holeDiameter={1.016}
          outerDiameter={1.8796}
        />
        <platedhole
          portHints={["pin3"]}
          shape="circle"
          pcbX={5.08}
          pcbY={-0.0}
          holeDiameter={1.016}
          outerDiameter={1.8796}
        />
        <platedhole
          portHints={["pin4"]}
          shape="circle"
          pcbX={7.62}
          pcbY={-0.0}
          holeDiameter={1.016}
          outerDiameter={1.8796}
        />
      </footprint>
    ),
    connections: {
      pin1: "net.GND",
      pin2: "net.V3_3",
      pin3: "net.SDA",
      pin4: "net.SCL",
    },
  },
} as const

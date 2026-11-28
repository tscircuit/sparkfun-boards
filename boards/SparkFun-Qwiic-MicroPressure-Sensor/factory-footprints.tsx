// Pad, drill and placement data from SparkFun’s published eagle board.
// https://github.com/sparkfun/MicroPressure_Sensor/blob/8dbe741d6e9372edd12e93c4f34f845914d4b4b4/Hardware/SparkFun_MicroPressure_Sensor.brd
// Upstream hardware license applies; see the source repository LICENSE.
// EAGLE tKeepout regions are not imported as enforced IPC courtyards.
export const factoryFootprints = {
  U1: {
    pcbX: 0.0,
    pcbY: 0.0,
    pcbRotation: 180.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin10"]}
          shape="rect"
          pcbX={2.1}
          pcbY={1.27}
          width={0.65}
          height={0.7}
        />
        <smtpad
          portHints={["pin11"]}
          shape="rect"
          pcbX={2.1}
          pcbY={0.0}
          width={0.65}
          height={0.7}
        />
        <smtpad
          portHints={["pin12"]}
          shape="rect"
          pcbX={2.1}
          pcbY={-1.27}
          width={0.65}
          height={0.7}
        />
        <smtpad
          portHints={["pin6"]}
          shape="rect"
          pcbX={-2.1}
          pcbY={1.27}
          width={0.65}
          height={0.7}
        />
        <smtpad
          portHints={["pin5"]}
          shape="rect"
          pcbX={-2.1}
          pcbY={-0.0}
          width={0.65}
          height={0.7}
        />
        <smtpad
          portHints={["pin4"]}
          shape="rect"
          pcbX={-2.1}
          pcbY={-1.27}
          width={0.65}
          height={0.7}
        />
        <smtpad
          portHints={["pin3"]}
          shape="rect"
          pcbX={-1.27}
          pcbY={-2.1}
          width={0.7}
          height={0.65}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.0}
          pcbY={-2.1}
          width={0.7}
          height={0.65}
        />
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={1.27}
          pcbY={-2.1}
          width={0.7}
          height={0.65}
        />
        <smtpad
          portHints={["pin7"]}
          shape="rect"
          pcbX={-1.27}
          pcbY={2.1}
          width={0.7}
          height={0.65}
        />
        <smtpad
          portHints={["pin8"]}
          shape="rect"
          pcbX={-0.0}
          pcbY={2.1}
          width={0.7}
          height={0.65}
        />
        <smtpad
          portHints={["pin9"]}
          shape="rect"
          pcbX={1.27}
          pcbY={2.1}
          width={0.7}
          height={0.65}
        />
        <hole pcbX={-0.86} pcbY={0.05} diameter={1.0} />
      </footprint>
    ),
    connections: {
      pin10: "net.GND",
      pin12: "net.V3_3",
      pin6: "net.MPR_N_7",
      pin4: "net.MPR_N_6",
      pin3: "net.SCL",
      pin2: "net.SDA",
      pin8: "net.EOC",
      pin9: "net.RESET",
    },
  },
  C1: {
    pcbX: -3.81,
    pcbY: 0.381,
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
    connections: { pin1: "net.V3_3", pin2: "net.GND" },
    capacitance: "0.1uF",
  },
  C2: {
    pcbX: 3.81,
    pcbY: 0.381,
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
    connections: { pin1: "net.MPR_N_7", pin2: "net.MPR_N_6" },
    capacitance: "1nF",
  },
  R1: {
    pcbX: -1.778,
    pcbY: 4.572,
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
    connections: { pin1: "net.SDA", pin2: "net.MPR_N_4" },
    resistance: "2.2k",
  },
  R2: {
    pcbX: 1.778,
    pcbY: 4.572,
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
    connections: { pin1: "net.SCL", pin2: "net.MPR_N_3" },
    resistance: "2.2k",
  },
  R3: {
    pcbX: 0.0,
    pcbY: -4.699,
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
    connections: { pin1: "net.V3_3", pin2: "net.RESET" },
    resistance: "2.2k",
  },
  R4: {
    pcbX: -8.382,
    pcbY: 6.096,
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
    connections: { pin1: "net.MPR_N_2", pin2: "net.MPR_N_1" },
    resistance: "1k",
  },
  D1: {
    pcbX: -8.382,
    pcbY: 4.572,
    pcbRotation: 0.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="polygon"
          points={[
            { x: 1.227, y: -0.5 },
            { x: 0.527, y: -0.5 },
            { x: 0.4977365, y: -0.4971178 },
            { x: 0.4695975, y: -0.4885819 },
            { x: 0.4436645, y: -0.4747204 },
            { x: 0.420934, y: -0.456066 },
            { x: 0.4022796, y: -0.4333355 },
            { x: 0.3884181, y: -0.4074025 },
            { x: 0.3798822, y: -0.3792635 },
            { x: 0.377, y: -0.35 },
            { x: 0.377, y: 0.35 },
            { x: 0.3798822, y: 0.3792635 },
            { x: 0.3884181, y: 0.4074025 },
            { x: 0.4022796, y: 0.4333355 },
            { x: 0.420934, y: 0.456066 },
            { x: 0.4436645, y: 0.4747204 },
            { x: 0.4695975, y: 0.4885819 },
            { x: 0.4977365, y: 0.4971178 },
            { x: 0.527, y: 0.5 },
            { x: 1.227, y: 0.5 },
            { x: 1.2562635, y: 0.4971178 },
            { x: 1.2844025, y: 0.4885819 },
            { x: 1.3103355, y: 0.4747204 },
            { x: 1.333066, y: 0.456066 },
            { x: 1.3517204, y: 0.4333355 },
            { x: 1.3655819, y: 0.4074025 },
            { x: 1.3741178, y: 0.3792635 },
            { x: 1.377, y: 0.35 },
            { x: 1.377, y: -0.35 },
            { x: 1.3741178, y: -0.3792635 },
            { x: 1.3655819, y: -0.4074025 },
            { x: 1.3517204, y: -0.4333355 },
            { x: 1.333066, y: -0.456066 },
            { x: 1.3103355, y: -0.4747204 },
            { x: 1.2844025, y: -0.4885819 },
            { x: 1.2562635, y: -0.4971178 },
          ]}
        />
        <smtpad
          portHints={["pin2"]}
          shape="polygon"
          points={[
            { x: -0.527, y: -0.5 },
            { x: -1.227, y: -0.5 },
            { x: -1.2562635, y: -0.4971178 },
            { x: -1.2844025, y: -0.4885819 },
            { x: -1.3103355, y: -0.4747204 },
            { x: -1.333066, y: -0.456066 },
            { x: -1.3517204, y: -0.4333355 },
            { x: -1.3655819, y: -0.4074025 },
            { x: -1.3741178, y: -0.3792635 },
            { x: -1.377, y: -0.35 },
            { x: -1.377, y: 0.35 },
            { x: -1.3741178, y: 0.3792635 },
            { x: -1.3655819, y: 0.4074025 },
            { x: -1.3517204, y: 0.4333355 },
            { x: -1.333066, y: 0.456066 },
            { x: -1.3103355, y: 0.4747204 },
            { x: -1.2844025, y: 0.4885819 },
            { x: -1.2562635, y: 0.4971178 },
            { x: -1.227, y: 0.5 },
            { x: -0.527, y: 0.5 },
            { x: -0.4977365, y: 0.4971178 },
            { x: -0.4695975, y: 0.4885819 },
            { x: -0.4436645, y: 0.4747204 },
            { x: -0.420934, y: 0.456066 },
            { x: -0.4022796, y: 0.4333355 },
            { x: -0.3884181, y: 0.4074025 },
            { x: -0.3798822, y: 0.3792635 },
            { x: -0.377, y: 0.35 },
            { x: -0.377, y: -0.35 },
            { x: -0.3798822, y: -0.3792635 },
            { x: -0.3884181, y: -0.4074025 },
            { x: -0.4022796, y: -0.4333355 },
            { x: -0.420934, y: -0.456066 },
            { x: -0.4436645, y: -0.4747204 },
            { x: -0.4695975, y: -0.4885819 },
            { x: -0.4977365, y: -0.4971178 },
          ]}
        />
      </footprint>
    ),
    connections: { pin1: "net.GND", pin2: "net.MPR_N_2" },
  },
  I2C_PU: {
    pcbX: 0.0,
    pcbY: 7.239,
    pcbRotation: 0.0,
    layer: "bottom" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-1.0414}
          pcbY={0.0}
          width={0.6604}
          height={1.27}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={-0.0}
          pcbY={0.0}
          width={0.6604}
          height={1.27}
        />
        <smtpad
          portHints={["pin3"]}
          shape="rect"
          pcbX={1.0414}
          pcbY={0.0}
          width={0.6604}
          height={1.27}
        />
        <smtpad
          shape="polygon"
          portHints={["pin1"]}
          points={[
            { x: -0.7112, y: 0.127 },
            { x: -0.7112, y: -0.127 },
            { x: -0.711078, y: -0.1282388 },
            { x: -0.7107166, y: -0.12943 },
            { x: -0.7101298, y: -0.1305279 },
            { x: -0.7093401, y: -0.1314901 },
            { x: -0.7083779, y: -0.1322798 },
            { x: -0.70728, y: -0.1328666 },
            { x: -0.7060888, y: -0.133228 },
            { x: -0.70485, y: -0.13335 },
            { x: 0.70485, y: -0.13335 },
            { x: 0.7060888, y: -0.133228 },
            { x: 0.70728, y: -0.1328666 },
            { x: 0.7083779, y: -0.1322798 },
            { x: 0.7093401, y: -0.1314901 },
            { x: 0.7101298, y: -0.1305279 },
            { x: 0.7107166, y: -0.12943 },
            { x: 0.711078, y: -0.1282388 },
            { x: 0.7112, y: -0.127 },
            { x: 0.7112, y: 0.127 },
            { x: 0.711078, y: 0.1282388 },
            { x: 0.7107166, y: 0.12943 },
            { x: 0.7101298, y: 0.1305279 },
            { x: 0.7093401, y: 0.1314901 },
            { x: 0.7083779, y: 0.1322798 },
            { x: 0.70728, y: 0.1328666 },
            { x: 0.7060888, y: 0.133228 },
            { x: 0.70485, y: 0.13335 },
            { x: -0.70485, y: 0.13335 },
            { x: -0.7060888, y: 0.133228 },
            { x: -0.70728, y: 0.1328666 },
            { x: -0.7083779, y: 0.1322798 },
            { x: -0.7093401, y: 0.1314901 },
            { x: -0.7101298, y: 0.1305279 },
            { x: -0.7107166, y: 0.12943 },
            { x: -0.711078, y: 0.1282388 },
          ]}
          noSolderPaste
        />
      </footprint>
    ),
    connections: { pin1: "net.MPR_N_3", pin2: "net.V3_3", pin3: "net.MPR_N_4" },
  },
  PWR: {
    pcbX: -8.382,
    pcbY: 5.334,
    pcbRotation: 90.0,
    layer: "bottom" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-0.5207}
          pcbY={0.0}
          width={0.6604}
          height={1.27}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.5207}
          pcbY={-0.0}
          width={0.6604}
          height={1.27}
        />
        <smtpad
          shape="polygon"
          portHints={["pin1"]}
          points={[
            { x: -0.70485, y: 0.127 },
            { x: -0.70485, y: -0.127 },
            { x: -0.704728, y: -0.1282388 },
            { x: -0.7043666, y: -0.12943 },
            { x: -0.7037798, y: -0.1305279 },
            { x: -0.7029901, y: -0.1314901 },
            { x: -0.7020279, y: -0.1322798 },
            { x: -0.70093, y: -0.1328666 },
            { x: -0.6997388, y: -0.133228 },
            { x: -0.6985, y: -0.13335 },
            { x: 0.18415, y: -0.13335 },
            { x: 0.1853888, y: -0.133228 },
            { x: 0.18658, y: -0.1328666 },
            { x: 0.1876779, y: -0.1322798 },
            { x: 0.1886401, y: -0.1314901 },
            { x: 0.1894298, y: -0.1305279 },
            { x: 0.1900166, y: -0.12943 },
            { x: 0.190378, y: -0.1282388 },
            { x: 0.1905, y: -0.127 },
            { x: 0.1905, y: 0.127 },
            { x: 0.190378, y: 0.1282388 },
            { x: 0.1900166, y: 0.12943 },
            { x: 0.1894298, y: 0.1305279 },
            { x: 0.1886401, y: 0.1314901 },
            { x: 0.1876779, y: 0.1322798 },
            { x: 0.18658, y: 0.1328666 },
            { x: 0.1853888, y: 0.133228 },
            { x: 0.18415, y: 0.13335 },
            { x: -0.6985, y: 0.13335 },
            { x: -0.6997388, y: 0.133228 },
            { x: -0.70093, y: 0.1328666 },
            { x: -0.7020279, y: 0.1322798 },
            { x: -0.7029901, y: 0.1314901 },
            { x: -0.7037798, y: 0.1305279 },
            { x: -0.7043666, y: 0.12943 },
            { x: -0.704728, y: 0.1282388 },
          ]}
          noSolderPaste
        />
      </footprint>
    ),
    connections: { pin1: "net.V3_3", pin2: "net.MPR_N_1" },
  },
  J1: {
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
    connections: {
      pin1: "net.GND",
      pin2: "net.V3_3",
      pin3: "net.SDA",
      pin4: "net.SCL",
    },
  },
  J2: {
    pcbX: 7.62,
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
    connections: {
      pin1: "net.GND",
      pin2: "net.V3_3",
      pin3: "net.SDA",
      pin4: "net.SCL",
    },
  },
  J3: {
    pcbX: -6.35,
    pcbY: -11.43,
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
        <platedhole
          portHints={["pin3"]}
          shape="circle"
          pcbX={5.08}
          pcbY={0.0}
          holeDiameter={1.016}
          outerDiameter={1.8796}
        />
        <platedhole
          portHints={["pin4"]}
          shape="circle"
          pcbX={7.62}
          pcbY={0.0}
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
  J4: {
    pcbX: 3.81,
    pcbY: -11.43,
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
    connections: { pin1: "net.RESET", pin2: "net.EOC" },
  },
} as const

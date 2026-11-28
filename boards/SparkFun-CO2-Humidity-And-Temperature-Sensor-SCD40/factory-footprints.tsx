// Pad, drill and placement data from SparkFun’s published eagle board.
// https://github.com/sparkfun/SparkFun_Qwiic_CO2_Sensor_SCD4X/blob/cc7038afb5866ae185909394f119b9622c563c26/Hardware/SCD40/SparkFun_Qwiic_CO2_Sensor_SCD40.brd
// Upstream hardware license applies; see the source repository LICENSE.
// EAGLE tKeepout regions are not imported as enforced IPC courtyards.
export const factoryFootprints = {
  U1: {
    pcbX: 0.0,
    pcbY: 0.0,
    pcbRotation: 0.0,
    layer: "top" as const,
    pcbPositionMode: "relative_to_board_anchor" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin21"]}
          shape="rect"
          pcbX={0.0}
          pcbY={0.0}
          width={4.8}
          height={4.8}
        />
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-4.0}
          pcbY={2.5}
          width={0.5}
          height={0.5}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={-4.0}
          pcbY={1.25}
          width={1.5}
          height={0.8}
        />
        <smtpad
          portHints={["pin3"]}
          shape="rect"
          pcbX={-4.0}
          pcbY={0.0}
          width={1.5}
          height={0.8}
        />
        <smtpad
          portHints={["pin4"]}
          shape="rect"
          pcbX={-4.0}
          pcbY={-1.25}
          width={1.5}
          height={0.8}
        />
        <smtpad
          portHints={["pin5"]}
          shape="rect"
          pcbX={-4.0}
          pcbY={-2.5}
          width={1.5}
          height={0.8}
        />
        <smtpad
          portHints={["pin6"]}
          shape="rect"
          pcbX={-2.5}
          pcbY={-4.0}
          width={0.8}
          height={1.5}
        />
        <smtpad
          portHints={["pin7"]}
          shape="rect"
          pcbX={-1.25}
          pcbY={-4.0}
          width={0.8}
          height={1.5}
        />
        <smtpad
          portHints={["pin8"]}
          shape="rect"
          pcbX={0.0}
          pcbY={-4.0}
          width={0.8}
          height={1.5}
        />
        <smtpad
          portHints={["pin9"]}
          shape="rect"
          pcbX={1.25}
          pcbY={-4.0}
          width={0.8}
          height={1.5}
        />
        <smtpad
          portHints={["pin10"]}
          shape="rect"
          pcbX={2.5}
          pcbY={-4.0}
          width={0.8}
          height={1.5}
        />
        <smtpad
          portHints={["pin11"]}
          shape="rect"
          pcbX={4.0}
          pcbY={-2.5}
          width={1.5}
          height={0.8}
        />
        <smtpad
          portHints={["pin12"]}
          shape="rect"
          pcbX={4.0}
          pcbY={-1.25}
          width={1.5}
          height={0.8}
        />
        <smtpad
          portHints={["pin13"]}
          shape="rect"
          pcbX={4.0}
          pcbY={0.0}
          width={1.5}
          height={0.8}
        />
        <smtpad
          portHints={["pin14"]}
          shape="rect"
          pcbX={4.0}
          pcbY={1.25}
          width={1.5}
          height={0.8}
        />
        <smtpad
          portHints={["pin15"]}
          shape="rect"
          pcbX={4.0}
          pcbY={2.5}
          width={1.5}
          height={0.8}
        />
        <smtpad
          portHints={["pin16"]}
          shape="rect"
          pcbX={2.5}
          pcbY={4.0}
          width={0.8}
          height={1.5}
        />
        <smtpad
          portHints={["pin17"]}
          shape="rect"
          pcbX={1.25}
          pcbY={4.0}
          width={0.8}
          height={1.5}
        />
        <smtpad
          portHints={["pin18"]}
          shape="rect"
          pcbX={0.0}
          pcbY={4.0}
          width={0.8}
          height={1.5}
        />
        <smtpad
          portHints={["pin19"]}
          shape="rect"
          pcbX={-1.25}
          pcbY={4.0}
          width={0.8}
          height={1.5}
        />
        <smtpad
          portHints={["pin20"]}
          shape="rect"
          pcbX={-2.5}
          pcbY={4.0}
          width={0.8}
          height={1.5}
        />
        <smtpad
          shape="polygon"
          portHints={["pin1"]}
          points={[
            { x: -4.755, y: 2.9 },
            { x: -4.7549039, y: 2.9009755 },
            { x: -4.7546194, y: 2.9019134 },
            { x: -4.7541573, y: 2.9027779 },
            { x: -4.7535355, y: 2.9035355 },
            { x: -4.7527779, y: 2.9041573 },
            { x: -4.7519134, y: 2.9046194 },
            { x: -4.7509755, y: 2.9049039 },
            { x: -4.75, y: 2.905 },
            { x: -3.55, y: 2.905 },
            { x: -3.5490245, y: 2.9049039 },
            { x: -3.5480866, y: 2.9046194 },
            { x: -3.5472221, y: 2.9041573 },
            { x: -3.5464645, y: 2.9035355 },
            { x: -3.2464645, y: 2.6035355 },
            { x: -3.2458427, y: 2.6027779 },
            { x: -3.2453806, y: 2.6019134 },
            { x: -3.2450961, y: 2.6009755 },
            { x: -3.245, y: 2.6 },
            { x: -3.245, y: 2.1 },
            { x: -3.2450961, y: 2.0990245 },
            { x: -3.2453806, y: 2.0980866 },
            { x: -3.2458427, y: 2.0972221 },
            { x: -3.2464645, y: 2.0964645 },
            { x: -3.2472221, y: 2.0958427 },
            { x: -3.2480866, y: 2.0953806 },
            { x: -3.2490245, y: 2.0950961 },
            { x: -3.25, y: 2.095 },
            { x: -4.75, y: 2.095 },
            { x: -4.7509755, y: 2.0950961 },
            { x: -4.7519134, y: 2.0953806 },
            { x: -4.7527779, y: 2.0958427 },
            { x: -4.7535355, y: 2.0964645 },
            { x: -4.7541573, y: 2.0972221 },
            { x: -4.7546194, y: 2.0980866 },
            { x: -4.7549039, y: 2.0990245 },
            { x: -4.755, y: 2.1 },
          ]}
          noSolderPaste
        />
      </footprint>
    ),
  },
  C1: {
    pcbX: -2.032,
    pcbY: 6.35,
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
  C2: {
    pcbX: 2.286,
    pcbY: 6.35,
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

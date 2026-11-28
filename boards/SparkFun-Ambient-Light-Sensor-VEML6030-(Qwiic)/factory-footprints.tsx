// Pad, drill and placement data from SparkFun’s published eagle board.
// https://github.com/sparkfun/SparkFun_Ambient_Sensor_VEML6030/blob/3bd26752ab454b0edc459a4ec24953aff38f9807/Hardware/SparkFun_Ambient_Light_Sensor_VEML6030.brd
// Upstream hardware license applies; see the source repository LICENSE.
// EAGLE tKeepout regions are not imported as enforced IPC courtyards.
export const factoryFootprints = {
  R4: {
    pcbX: -10.1092,
    pcbY: 4.318,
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
  D1: {
    pcbX: -10.2362,
    pcbY: 5.6134,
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
  },
} as const

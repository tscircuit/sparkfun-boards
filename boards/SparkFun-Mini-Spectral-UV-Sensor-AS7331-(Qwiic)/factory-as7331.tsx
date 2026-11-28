// Footprint and placement data from SparkFun’s original Qwiic Mini EAGLE board.
// https://github.com/sparkfun/SparkFun_Spectral_UV_Sensor_AS7331/blob/b1354e6939ff35adc6eac51b0e038a8428328bf9/Hardware/Qwiic_Mini/SparkFun_Qwiic_Mini_UV_Sensor_AS7331.brd
// SparkFun hardware license: CC BY-SA 4.0 (see the upstream LICENSE.md).
// EAGLE coordinates are translated by (-12.7, -6.35) mm.
// Both EAGLE and tscircuit mirror bottom footprints before rotating them.
export const factoryAs7331 = {
  U1: {
    pcbX: 0.0,
    pcbY: 3.048,
    pcbRotation: 90.0,
    layer: "bottom" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-0.75}
          pcbY={1.575}
          width={0.3}
          height={0.3}
          noSolderPaste
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={-0.25}
          pcbY={1.575}
          width={0.3}
          height={0.3}
          noSolderPaste
        />
        <smtpad
          portHints={["pin3"]}
          shape="rect"
          pcbX={0.25}
          pcbY={1.575}
          width={0.3}
          height={0.3}
          noSolderPaste
        />
        <smtpad
          portHints={["pin4"]}
          shape="rect"
          pcbX={0.75}
          pcbY={1.575}
          width={0.3}
          height={0.3}
          noSolderPaste
        />
        <smtpad
          portHints={["pin5"]}
          shape="rect"
          pcbX={1.05}
          pcbY={0.75}
          width={0.3}
          height={0.3}
          noSolderPaste
        />
        <smtpad
          portHints={["pin6"]}
          shape="rect"
          pcbX={1.05}
          pcbY={0.25}
          width={0.3}
          height={0.3}
          noSolderPaste
        />
        <smtpad
          portHints={["pin7"]}
          shape="rect"
          pcbX={1.05}
          pcbY={-0.25}
          width={0.3}
          height={0.3}
          noSolderPaste
        />
        <smtpad
          portHints={["pin8"]}
          shape="rect"
          pcbX={1.05}
          pcbY={-0.75}
          width={0.3}
          height={0.3}
          noSolderPaste
        />
        <smtpad
          portHints={["pin9"]}
          shape="rect"
          pcbX={0.75}
          pcbY={-1.575}
          width={0.3}
          height={0.3}
          noSolderPaste
        />
        <smtpad
          portHints={["pin10"]}
          shape="rect"
          pcbX={0.25}
          pcbY={-1.575}
          width={0.3}
          height={0.3}
          noSolderPaste
        />
        <smtpad
          portHints={["pin11"]}
          shape="rect"
          pcbX={-0.25}
          pcbY={-1.575}
          width={0.3}
          height={0.3}
          noSolderPaste
        />
        <smtpad
          portHints={["pin12"]}
          shape="rect"
          pcbX={-0.75}
          pcbY={-1.575}
          width={0.3}
          height={0.3}
          noSolderPaste
        />
        <smtpad
          portHints={["pin13"]}
          shape="rect"
          pcbX={-1.05}
          pcbY={-0.75}
          width={0.3}
          height={0.3}
          noSolderPaste
        />
        <smtpad
          portHints={["pin14"]}
          shape="rect"
          pcbX={-1.05}
          pcbY={-0.25}
          width={0.3}
          height={0.3}
          noSolderPaste
        />
        <smtpad
          portHints={["pin15"]}
          shape="rect"
          pcbX={-1.05}
          pcbY={0.25}
          width={0.3}
          height={0.3}
          noSolderPaste
        />
        <smtpad
          portHints={["pin16"]}
          shape="rect"
          pcbX={-1.05}
          pcbY={0.75}
          width={0.3}
          height={0.3}
          noSolderPaste
        />
        <silkscreenpath
          route={[
            { x: 0.75, y: 2.0 },
            { x: 1.48, y: 2.0 },
          ]}
          strokeWidth={0.2}
        />
        <silkscreenpath
          route={[
            { x: 1.48, y: 2.0 },
            { x: 1.48, y: 1.28 },
          ]}
          strokeWidth={0.2}
        />
        <silkscreenpath
          route={[
            { x: -0.75, y: -2.0 },
            { x: -1.48, y: -2.0 },
          ]}
          strokeWidth={0.2}
        />
        <silkscreenpath
          route={[
            { x: -1.48, y: -2.0 },
            { x: -1.48, y: -1.28 },
          ]}
          strokeWidth={0.2}
        />
      </footprint>
    ),
  },
  J1: {
    pcbX: 8.128,
    pcbY: 2.54,
    pcbRotation: 270.0,
    layer: "top" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-1.5}
          pcbY={0.775}
          width={0.6}
          height={1.55}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={-0.5}
          pcbY={0.775}
          width={0.6}
          height={1.55}
        />
        <smtpad
          portHints={["pin3"]}
          shape="rect"
          pcbX={0.5}
          pcbY={0.775}
          width={0.6}
          height={1.55}
        />
        <smtpad
          portHints={["pin4"]}
          shape="rect"
          pcbX={1.5}
          pcbY={0.775}
          width={0.6}
          height={1.55}
        />
        <smtpad
          portHints={["pinNC1"]}
          shape="rect"
          pcbX={-2.8}
          pcbY={3.2}
          width={1.2}
          height={2.0}
        />
        <smtpad
          portHints={["pinNC2"]}
          shape="rect"
          pcbX={2.8}
          pcbY={3.2}
          width={1.2}
          height={2.0}
        />
        <silkscreenpath
          route={[
            { x: 1.905, y: 3.937 },
            { x: -1.905, y: 3.937 },
          ]}
          strokeWidth={0.254}
        />
        <silkscreenpath
          route={[
            { x: -3.175, y: 1.397 },
            { x: -3.175, y: 0.635 },
          ]}
          strokeWidth={0.254}
        />
        <silkscreenpath
          route={[
            { x: -3.175, y: 0.635 },
            { x: -2.413, y: 0.635 },
          ]}
          strokeWidth={0.254}
        />
        <silkscreenpath
          route={[
            { x: 3.175, y: 1.397 },
            { x: 3.175, y: 0.635 },
          ]}
          strokeWidth={0.254}
        />
        <silkscreenpath
          route={[
            { x: 3.175, y: 0.635 },
            { x: 2.413, y: 0.635 },
          ]}
          strokeWidth={0.254}
        />
      </footprint>
    ),
  },
  J2: {
    pcbX: -8.128,
    pcbY: 2.54,
    pcbRotation: 90.0,
    layer: "top" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-1.5}
          pcbY={0.775}
          width={0.6}
          height={1.55}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={-0.5}
          pcbY={0.775}
          width={0.6}
          height={1.55}
        />
        <smtpad
          portHints={["pin3"]}
          shape="rect"
          pcbX={0.5}
          pcbY={0.775}
          width={0.6}
          height={1.55}
        />
        <smtpad
          portHints={["pin4"]}
          shape="rect"
          pcbX={1.5}
          pcbY={0.775}
          width={0.6}
          height={1.55}
        />
        <smtpad
          portHints={["pinNC1"]}
          shape="rect"
          pcbX={-2.8}
          pcbY={3.2}
          width={1.2}
          height={2.0}
        />
        <smtpad
          portHints={["pinNC2"]}
          shape="rect"
          pcbX={2.8}
          pcbY={3.2}
          width={1.2}
          height={2.0}
        />
        <silkscreenpath
          route={[
            { x: 1.905, y: 3.937 },
            { x: -1.905, y: 3.937 },
          ]}
          strokeWidth={0.254}
        />
        <silkscreenpath
          route={[
            { x: -3.175, y: 1.397 },
            { x: -3.175, y: 0.635 },
          ]}
          strokeWidth={0.254}
        />
        <silkscreenpath
          route={[
            { x: -3.175, y: 0.635 },
            { x: -2.413, y: 0.635 },
          ]}
          strokeWidth={0.254}
        />
        <silkscreenpath
          route={[
            { x: 3.175, y: 1.397 },
            { x: 3.175, y: 0.635 },
          ]}
          strokeWidth={0.254}
        />
        <silkscreenpath
          route={[
            { x: 3.175, y: 0.635 },
            { x: 2.413, y: 0.635 },
          ]}
          strokeWidth={0.254}
        />
      </footprint>
    ),
  },
  J3: {
    pcbX: 6.35,
    pcbY: -5.08,
    pcbRotation: 180.0,
    layer: "top" as const,
    footprint: (
      <footprint>
        <platedhole
          portHints={["pin1"]}
          shape="circle"
          outerDiameter={1.8796}
          pcbX={0.0}
          pcbY={0.0}
          holeDiameter={1.016}
        />
        <platedhole
          portHints={["pin2"]}
          shape="circle"
          outerDiameter={1.8796}
          pcbX={2.54}
          pcbY={0.0}
          holeDiameter={1.016}
        />
        <platedhole
          portHints={["pin3"]}
          shape="circle"
          outerDiameter={1.8796}
          pcbX={5.08}
          pcbY={0.0}
          holeDiameter={1.016}
        />
        <platedhole
          portHints={["pin4"]}
          shape="circle"
          outerDiameter={1.8796}
          pcbX={7.62}
          pcbY={0.0}
          holeDiameter={1.016}
        />
        <platedhole
          portHints={["pin5"]}
          shape="circle"
          outerDiameter={1.8796}
          pcbX={10.16}
          pcbY={0.0}
          holeDiameter={1.016}
        />
        <platedhole
          portHints={["pin6"]}
          shape="circle"
          outerDiameter={1.8796}
          pcbX={12.7}
          pcbY={0.0}
          holeDiameter={1.016}
        />
      </footprint>
    ),
  },
  R1: {
    pcbX: -6.858,
    pcbY: -2.54,
    pcbRotation: 90.0,
    layer: "top" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
      </footprint>
    ),
  },
  R2: {
    pcbX: -3.302,
    pcbY: -2.54,
    pcbRotation: 90.0,
    layer: "top" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
      </footprint>
    ),
  },
  R3: {
    pcbX: 1.016,
    pcbY: -0.508,
    pcbRotation: 270.0,
    layer: "top" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
      </footprint>
    ),
  },
  R4: {
    pcbX: -1.016,
    pcbY: -0.508,
    pcbRotation: 270.0,
    layer: "top" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
      </footprint>
    ),
  },
  R5: {
    pcbX: 6.604,
    pcbY: -0.508,
    pcbRotation: 180.0,
    layer: "top" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
      </footprint>
    ),
  },
  R6: {
    pcbX: 0.0,
    pcbY: -1.524,
    pcbRotation: 90.0,
    layer: "top" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
      </footprint>
    ),
  },
  R7: {
    pcbX: 0.0,
    pcbY: 4.826,
    pcbRotation: 0.0,
    layer: "top" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-1.4}
          pcbY={0.0}
          width={1.6}
          height={1.8}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={1.4}
          pcbY={0.0}
          width={1.6}
          height={1.8}
        />
      </footprint>
    ),
  },
  C1: {
    pcbX: -3.048,
    pcbY: 2.794,
    pcbRotation: 270.0,
    layer: "bottom" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
      </footprint>
    ),
  },
  C2: {
    pcbX: 3.048,
    pcbY: 2.794,
    pcbRotation: 270.0,
    layer: "bottom" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
      </footprint>
    ),
  },
  A0: {
    pcbX: 2.286,
    pcbY: 2.286,
    pcbRotation: 0.0,
    layer: "top" as const,
    footprint: (
      <footprint>
        <silkscreenpath
          route={[
            { x: 1.27, y: -1.016 },
            { x: -1.27, y: -1.016 },
          ]}
          strokeWidth={0.1524}
        />
        <silkscreenpath
          route={[
            { x: 1.7272, y: -0.5588 },
            { x: 1.7272, y: 0.5588 },
          ]}
          strokeWidth={0.1524}
        />
        <silkscreenpath
          route={[
            { x: -1.7272, y: -0.5588 },
            { x: -1.7272, y: 0.5588 },
          ]}
          strokeWidth={0.1524}
        />
        <silkscreenpath
          route={[
            { x: -1.27, y: 1.016 },
            { x: 1.27, y: 1.016 },
          ]}
          strokeWidth={0.1524}
        />
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-1.0414}
          pcbY={0.0}
          width={0.6604}
          height={1.27}
          noSolderPaste
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.0}
          pcbY={0.0}
          width={0.6604}
          height={1.27}
          noSolderPaste
        />
        <smtpad
          portHints={["pin3"]}
          shape="rect"
          pcbX={1.0414}
          pcbY={0.0}
          width={0.6604}
          height={1.27}
          noSolderPaste
        />
        <smtpad
          shape="polygon"
          portHints={["pin2"]}
          points={[
            { x: -0.19685, y: 0.127 },
            { x: -0.196728, y: 0.1282388 },
            { x: -0.1963666, y: 0.12943 },
            { x: -0.1957798, y: 0.1305279 },
            { x: -0.1949901, y: 0.1314901 },
            { x: -0.1940279, y: 0.1322798 },
            { x: -0.19293, y: 0.1328666 },
            { x: -0.1917388, y: 0.133228 },
            { x: -0.1905, y: 0.13335 },
            { x: 0.5334, y: 0.13335 },
            { x: 0.5346388, y: 0.133228 },
            { x: 0.53583, y: 0.1328666 },
            { x: 0.5369279, y: 0.1322798 },
            { x: 0.5378901, y: 0.1314901 },
            { x: 0.5386798, y: 0.1305279 },
            { x: 0.5392666, y: 0.12943 },
            { x: 0.539628, y: 0.1282388 },
            { x: 0.53975, y: 0.127 },
            { x: 0.53975, y: -0.127 },
            { x: 0.539628, y: -0.1282388 },
            { x: 0.5392666, y: -0.12943 },
            { x: 0.5386798, y: -0.1305279 },
            { x: 0.5378901, y: -0.1314901 },
            { x: 0.5369279, y: -0.1322798 },
            { x: 0.53583, y: -0.1328666 },
            { x: 0.5346388, y: -0.133228 },
            { x: 0.5334, y: -0.13335 },
            { x: -0.1905, y: -0.13335 },
            { x: -0.1917388, y: -0.133228 },
            { x: -0.19293, y: -0.1328666 },
            { x: -0.1940279, y: -0.1322798 },
            { x: -0.1949901, y: -0.1314901 },
            { x: -0.1957798, y: -0.1305279 },
            { x: -0.1963666, y: -0.12943 },
            { x: -0.196728, y: -0.1282388 },
            { x: -0.19685, y: -0.127 },
          ]}
        />
        <smtpad
          shape="polygon"
          portHints={["pin2"]}
          points={[
            { x: 0.50165, y: 0.127 },
            { x: 0.501772, y: 0.1282388 },
            { x: 0.5021334, y: 0.12943 },
            { x: 0.5027202, y: 0.1305279 },
            { x: 0.5035099, y: 0.1314901 },
            { x: 0.5044721, y: 0.1322798 },
            { x: 0.50557, y: 0.1328666 },
            { x: 0.5067612, y: 0.133228 },
            { x: 0.508, y: 0.13335 },
            { x: 1.2319, y: 0.13335 },
            { x: 1.2331388, y: 0.133228 },
            { x: 1.23433, y: 0.1328666 },
            { x: 1.2354279, y: 0.1322798 },
            { x: 1.2363901, y: 0.1314901 },
            { x: 1.2371798, y: 0.1305279 },
            { x: 1.2377666, y: 0.12943 },
            { x: 1.238128, y: 0.1282388 },
            { x: 1.23825, y: 0.127 },
            { x: 1.23825, y: -0.127 },
            { x: 1.238128, y: -0.1282388 },
            { x: 1.2377666, y: -0.12943 },
            { x: 1.2371798, y: -0.1305279 },
            { x: 1.2363901, y: -0.1314901 },
            { x: 1.2354279, y: -0.1322798 },
            { x: 1.23433, y: -0.1328666 },
            { x: 1.2331388, y: -0.133228 },
            { x: 1.2319, y: -0.13335 },
            { x: 0.508, y: -0.13335 },
            { x: 0.5067612, y: -0.133228 },
            { x: 0.50557, y: -0.1328666 },
            { x: 0.5044721, y: -0.1322798 },
            { x: 0.5035099, y: -0.1314901 },
            { x: 0.5027202, y: -0.1305279 },
            { x: 0.5021334, y: -0.12943 },
            { x: 0.501772, y: -0.1282388 },
            { x: 0.50165, y: -0.127 },
          ]}
        />
      </footprint>
    ),
  },
  A1: {
    pcbX: -2.286,
    pcbY: 2.286,
    pcbRotation: 180.0,
    layer: "top" as const,
    footprint: (
      <footprint>
        <silkscreenpath
          route={[
            { x: 1.27, y: -1.016 },
            { x: -1.27, y: -1.016 },
          ]}
          strokeWidth={0.1524}
        />
        <silkscreenpath
          route={[
            { x: 1.7272, y: -0.5588 },
            { x: 1.7272, y: 0.5588 },
          ]}
          strokeWidth={0.1524}
        />
        <silkscreenpath
          route={[
            { x: -1.7272, y: -0.5588 },
            { x: -1.7272, y: 0.5588 },
          ]}
          strokeWidth={0.1524}
        />
        <silkscreenpath
          route={[
            { x: -1.27, y: 1.016 },
            { x: 1.27, y: 1.016 },
          ]}
          strokeWidth={0.1524}
        />
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-1.0414}
          pcbY={0.0}
          width={0.6604}
          height={1.27}
          noSolderPaste
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.0}
          pcbY={0.0}
          width={0.6604}
          height={1.27}
          noSolderPaste
        />
        <smtpad
          portHints={["pin3"]}
          shape="rect"
          pcbX={1.0414}
          pcbY={0.0}
          width={0.6604}
          height={1.27}
          noSolderPaste
        />
        <smtpad
          shape="polygon"
          portHints={["pin2"]}
          points={[
            { x: -0.19685, y: 0.127 },
            { x: -0.196728, y: 0.1282388 },
            { x: -0.1963666, y: 0.12943 },
            { x: -0.1957798, y: 0.1305279 },
            { x: -0.1949901, y: 0.1314901 },
            { x: -0.1940279, y: 0.1322798 },
            { x: -0.19293, y: 0.1328666 },
            { x: -0.1917388, y: 0.133228 },
            { x: -0.1905, y: 0.13335 },
            { x: 0.5334, y: 0.13335 },
            { x: 0.5346388, y: 0.133228 },
            { x: 0.53583, y: 0.1328666 },
            { x: 0.5369279, y: 0.1322798 },
            { x: 0.5378901, y: 0.1314901 },
            { x: 0.5386798, y: 0.1305279 },
            { x: 0.5392666, y: 0.12943 },
            { x: 0.539628, y: 0.1282388 },
            { x: 0.53975, y: 0.127 },
            { x: 0.53975, y: -0.127 },
            { x: 0.539628, y: -0.1282388 },
            { x: 0.5392666, y: -0.12943 },
            { x: 0.5386798, y: -0.1305279 },
            { x: 0.5378901, y: -0.1314901 },
            { x: 0.5369279, y: -0.1322798 },
            { x: 0.53583, y: -0.1328666 },
            { x: 0.5346388, y: -0.133228 },
            { x: 0.5334, y: -0.13335 },
            { x: -0.1905, y: -0.13335 },
            { x: -0.1917388, y: -0.133228 },
            { x: -0.19293, y: -0.1328666 },
            { x: -0.1940279, y: -0.1322798 },
            { x: -0.1949901, y: -0.1314901 },
            { x: -0.1957798, y: -0.1305279 },
            { x: -0.1963666, y: -0.12943 },
            { x: -0.196728, y: -0.1282388 },
            { x: -0.19685, y: -0.127 },
          ]}
        />
        <smtpad
          shape="polygon"
          portHints={["pin2"]}
          points={[
            { x: 0.50165, y: 0.127 },
            { x: 0.501772, y: 0.1282388 },
            { x: 0.5021334, y: 0.12943 },
            { x: 0.5027202, y: 0.1305279 },
            { x: 0.5035099, y: 0.1314901 },
            { x: 0.5044721, y: 0.1322798 },
            { x: 0.50557, y: 0.1328666 },
            { x: 0.5067612, y: 0.133228 },
            { x: 0.508, y: 0.13335 },
            { x: 1.2319, y: 0.13335 },
            { x: 1.2331388, y: 0.133228 },
            { x: 1.23433, y: 0.1328666 },
            { x: 1.2354279, y: 0.1322798 },
            { x: 1.2363901, y: 0.1314901 },
            { x: 1.2371798, y: 0.1305279 },
            { x: 1.2377666, y: 0.12943 },
            { x: 1.238128, y: 0.1282388 },
            { x: 1.23825, y: 0.127 },
            { x: 1.23825, y: -0.127 },
            { x: 1.238128, y: -0.1282388 },
            { x: 1.2377666, y: -0.12943 },
            { x: 1.2371798, y: -0.1305279 },
            { x: 1.2363901, y: -0.1314901 },
            { x: 1.2354279, y: -0.1322798 },
            { x: 1.23433, y: -0.1328666 },
            { x: 1.2331388, y: -0.133228 },
            { x: 1.2319, y: -0.13335 },
            { x: 0.508, y: -0.13335 },
            { x: 0.5067612, y: -0.133228 },
            { x: 0.50557, y: -0.1328666 },
            { x: 0.5044721, y: -0.1322798 },
            { x: 0.5035099, y: -0.1314901 },
            { x: 0.5027202, y: -0.1305279 },
            { x: 0.5021334, y: -0.12943 },
            { x: 0.501772, y: -0.1282388 },
            { x: 0.50165, y: -0.127 },
          ]}
        />
      </footprint>
    ),
  },
  I2C: {
    pcbX: -5.08,
    pcbY: -0.508,
    pcbRotation: 180.0,
    layer: "top" as const,
    footprint: (
      <footprint>
        <silkscreenpath
          route={[
            { x: 1.27, y: -1.016 },
            { x: -1.27, y: -1.016 },
          ]}
          strokeWidth={0.2032}
        />
        <silkscreenpath
          route={[
            { x: 1.7272, y: -0.5588 },
            { x: 1.7272, y: 0.5588 },
          ]}
          strokeWidth={0.2032}
        />
        <silkscreenpath
          route={[
            { x: -1.7272, y: -0.5588 },
            { x: -1.7272, y: 0.5588 },
          ]}
          strokeWidth={0.2032}
        />
        <silkscreenpath
          route={[
            { x: -1.27, y: 1.016 },
            { x: 1.27, y: 1.016 },
          ]}
          strokeWidth={0.2032}
        />
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-1.0414}
          pcbY={0.0}
          width={0.6604}
          height={1.27}
          noSolderPaste
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.0}
          pcbY={0.0}
          width={0.6604}
          height={1.27}
          noSolderPaste
        />
        <smtpad
          portHints={["pin3"]}
          shape="rect"
          pcbX={1.0414}
          pcbY={0.0}
          width={0.6604}
          height={1.27}
          noSolderPaste
        />
        <smtpad
          shape="polygon"
          portHints={["pin2"]}
          points={[
            { x: -0.53975, y: 0.127 },
            { x: -0.539628, y: 0.1282388 },
            { x: -0.5392666, y: 0.12943 },
            { x: -0.5386798, y: 0.1305279 },
            { x: -0.5378901, y: 0.1314901 },
            { x: -0.5369279, y: 0.1322798 },
            { x: -0.53583, y: 0.1328666 },
            { x: -0.5346388, y: 0.133228 },
            { x: -0.5334, y: 0.13335 },
            { x: 0.5334, y: 0.13335 },
            { x: 0.5346388, y: 0.133228 },
            { x: 0.53583, y: 0.1328666 },
            { x: 0.5369279, y: 0.1322798 },
            { x: 0.5378901, y: 0.1314901 },
            { x: 0.5386798, y: 0.1305279 },
            { x: 0.5392666, y: 0.12943 },
            { x: 0.539628, y: 0.1282388 },
            { x: 0.53975, y: 0.127 },
            { x: 0.53975, y: -0.127 },
            { x: 0.539628, y: -0.1282388 },
            { x: 0.5392666, y: -0.12943 },
            { x: 0.5386798, y: -0.1305279 },
            { x: 0.5378901, y: -0.1314901 },
            { x: 0.5369279, y: -0.1322798 },
            { x: 0.53583, y: -0.1328666 },
            { x: 0.5346388, y: -0.133228 },
            { x: 0.5334, y: -0.13335 },
            { x: -0.5334, y: -0.13335 },
            { x: -0.5346388, y: -0.133228 },
            { x: -0.53583, y: -0.1328666 },
            { x: -0.5369279, y: -0.1322798 },
            { x: -0.5378901, y: -0.1314901 },
            { x: -0.5386798, y: -0.1305279 },
            { x: -0.5392666, y: -0.12943 },
            { x: -0.539628, y: -0.1282388 },
            { x: -0.53975, y: -0.127 },
          ]}
        />
        <smtpad
          shape="polygon"
          portHints={["pin2"]}
          points={[
            { x: -1.23825, y: 0.127 },
            { x: -1.238128, y: 0.1282388 },
            { x: -1.2377666, y: 0.12943 },
            { x: -1.2371798, y: 0.1305279 },
            { x: -1.2363901, y: 0.1314901 },
            { x: -1.2354279, y: 0.1322798 },
            { x: -1.23433, y: 0.1328666 },
            { x: -1.2331388, y: 0.133228 },
            { x: -1.2319, y: 0.13335 },
            { x: -0.508, y: 0.13335 },
            { x: -0.5067612, y: 0.133228 },
            { x: -0.50557, y: 0.1328666 },
            { x: -0.5044721, y: 0.1322798 },
            { x: -0.5035099, y: 0.1314901 },
            { x: -0.5027202, y: 0.1305279 },
            { x: -0.5021334, y: 0.12943 },
            { x: -0.501772, y: 0.1282388 },
            { x: -0.50165, y: 0.127 },
            { x: -0.50165, y: -0.127 },
            { x: -0.501772, y: -0.1282388 },
            { x: -0.5021334, y: -0.12943 },
            { x: -0.5027202, y: -0.1305279 },
            { x: -0.5035099, y: -0.1314901 },
            { x: -0.5044721, y: -0.1322798 },
            { x: -0.50557, y: -0.1328666 },
            { x: -0.5067612, y: -0.133228 },
            { x: -0.508, y: -0.13335 },
            { x: -1.2319, y: -0.13335 },
            { x: -1.2331388, y: -0.133228 },
            { x: -1.23433, y: -0.1328666 },
            { x: -1.2354279, y: -0.1322798 },
            { x: -1.2363901, y: -0.1314901 },
            { x: -1.2371798, y: -0.1305279 },
            { x: -1.2377666, y: -0.12943 },
            { x: -1.238128, y: -0.1282388 },
            { x: -1.23825, y: -0.127 },
          ]}
        />
        <smtpad
          shape="polygon"
          portHints={["pin2"]}
          points={[
            { x: 0.50165, y: 0.127 },
            { x: 0.501772, y: 0.1282388 },
            { x: 0.5021334, y: 0.12943 },
            { x: 0.5027202, y: 0.1305279 },
            { x: 0.5035099, y: 0.1314901 },
            { x: 0.5044721, y: 0.1322798 },
            { x: 0.50557, y: 0.1328666 },
            { x: 0.5067612, y: 0.133228 },
            { x: 0.508, y: 0.13335 },
            { x: 1.2319, y: 0.13335 },
            { x: 1.2331388, y: 0.133228 },
            { x: 1.23433, y: 0.1328666 },
            { x: 1.2354279, y: 0.1322798 },
            { x: 1.2363901, y: 0.1314901 },
            { x: 1.2371798, y: 0.1305279 },
            { x: 1.2377666, y: 0.12943 },
            { x: 1.238128, y: 0.1282388 },
            { x: 1.23825, y: 0.127 },
            { x: 1.23825, y: -0.127 },
            { x: 1.238128, y: -0.1282388 },
            { x: 1.2377666, y: -0.12943 },
            { x: 1.2371798, y: -0.1305279 },
            { x: 1.2363901, y: -0.1314901 },
            { x: 1.2354279, y: -0.1322798 },
            { x: 1.23433, y: -0.1328666 },
            { x: 1.2331388, y: -0.133228 },
            { x: 1.2319, y: -0.13335 },
            { x: 0.508, y: -0.13335 },
            { x: 0.5067612, y: -0.133228 },
            { x: 0.50557, y: -0.1328666 },
            { x: 0.5044721, y: -0.1322798 },
            { x: 0.5035099, y: -0.1314901 },
            { x: 0.5027202, y: -0.1305279 },
            { x: 0.5021334, y: -0.12943 },
            { x: 0.501772, y: -0.1282388 },
            { x: 0.50165, y: -0.127 },
          ]}
        />
      </footprint>
    ),
  },
  PWR: {
    pcbX: 3.429,
    pcbY: -0.508,
    pcbRotation: 180.0,
    layer: "top" as const,
    footprint: (
      <footprint>
        <silkscreenpath
          route={[
            { x: 0.762, y: -1.016 },
            { x: -0.762, y: -1.016 },
          ]}
          strokeWidth={0.2032}
        />
        <silkscreenpath
          route={[
            { x: 1.2192, y: -0.5588 },
            { x: 1.2192, y: 0.5588 },
          ]}
          strokeWidth={0.2032}
        />
        <silkscreenpath
          route={[
            { x: -1.2192, y: -0.5588 },
            { x: -1.2192, y: 0.5588 },
          ]}
          strokeWidth={0.2032}
        />
        <silkscreenpath
          route={[
            { x: -0.762, y: 1.016 },
            { x: 0.762, y: 1.016 },
          ]}
          strokeWidth={0.2032}
        />
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={-0.5207}
          pcbY={0.0}
          width={0.6604}
          height={1.27}
          noSolderPaste
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.5207}
          pcbY={0.0}
          width={0.6604}
          height={1.27}
          noSolderPaste
        />
        <smtpad
          shape="polygon"
          portHints={["pin1"]}
          points={[
            { x: -0.70485, y: 0.127 },
            { x: -0.704728, y: 0.1282388 },
            { x: -0.7043666, y: 0.12943 },
            { x: -0.7037798, y: 0.1305279 },
            { x: -0.7029901, y: 0.1314901 },
            { x: -0.7020279, y: 0.1322798 },
            { x: -0.70093, y: 0.1328666 },
            { x: -0.6997388, y: 0.133228 },
            { x: -0.6985, y: 0.13335 },
            { x: 0.0254, y: 0.13335 },
            { x: 0.0266388, y: 0.133228 },
            { x: 0.02783, y: 0.1328666 },
            { x: 0.0289279, y: 0.1322798 },
            { x: 0.0298901, y: 0.1314901 },
            { x: 0.0306798, y: 0.1305279 },
            { x: 0.0312666, y: 0.12943 },
            { x: 0.031628, y: 0.1282388 },
            { x: 0.03175, y: 0.127 },
            { x: 0.03175, y: -0.127 },
            { x: 0.031628, y: -0.1282388 },
            { x: 0.0312666, y: -0.12943 },
            { x: 0.0306798, y: -0.1305279 },
            { x: 0.0298901, y: -0.1314901 },
            { x: 0.0289279, y: -0.1322798 },
            { x: 0.02783, y: -0.1328666 },
            { x: 0.0266388, y: -0.133228 },
            { x: 0.0254, y: -0.13335 },
            { x: -0.6985, y: -0.13335 },
            { x: -0.6997388, y: -0.133228 },
            { x: -0.70093, y: -0.1328666 },
            { x: -0.7020279, y: -0.1322798 },
            { x: -0.7029901, y: -0.1314901 },
            { x: -0.7037798, y: -0.1305279 },
            { x: -0.7043666, y: -0.12943 },
            { x: -0.704728, y: -0.1282388 },
            { x: -0.70485, y: -0.127 },
          ]}
        />
        <smtpad
          shape="polygon"
          portHints={["pin1"]}
          points={[
            { x: -0.03175, y: 0.127 },
            { x: -0.031628, y: 0.1282388 },
            { x: -0.0312666, y: 0.12943 },
            { x: -0.0306798, y: 0.1305279 },
            { x: -0.0298901, y: 0.1314901 },
            { x: -0.0289279, y: 0.1322798 },
            { x: -0.02783, y: 0.1328666 },
            { x: -0.0266388, y: 0.133228 },
            { x: -0.0254, y: 0.13335 },
            { x: 0.6985, y: 0.13335 },
            { x: 0.6997388, y: 0.133228 },
            { x: 0.70093, y: 0.1328666 },
            { x: 0.7020279, y: 0.1322798 },
            { x: 0.7029901, y: 0.1314901 },
            { x: 0.7037798, y: 0.1305279 },
            { x: 0.7043666, y: 0.12943 },
            { x: 0.704728, y: 0.1282388 },
            { x: 0.70485, y: 0.127 },
            { x: 0.70485, y: -0.127 },
            { x: 0.704728, y: -0.1282388 },
            { x: 0.7043666, y: -0.12943 },
            { x: 0.7037798, y: -0.1305279 },
            { x: 0.7029901, y: -0.1314901 },
            { x: 0.7020279, y: -0.1322798 },
            { x: 0.70093, y: -0.1328666 },
            { x: 0.6997388, y: -0.133228 },
            { x: 0.6985, y: -0.13335 },
            { x: -0.0254, y: -0.13335 },
            { x: -0.0266388, y: -0.133228 },
            { x: -0.02783, y: -0.1328666 },
            { x: -0.0289279, y: -0.1322798 },
            { x: -0.0298901, y: -0.1314901 },
            { x: -0.0306798, y: -0.1305279 },
            { x: -0.0312666, y: -0.12943 },
            { x: -0.031628, y: -0.1282388 },
            { x: -0.03175, y: -0.127 },
          ]}
        />
      </footprint>
    ),
  },
  D1: {
    pcbX: 7.112,
    pcbY: 1.524,
    pcbRotation: 90.0,
    layer: "top" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={-0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={0.5}
          pcbY={0.0}
          width={0.6}
          height={0.6}
        />
        <silkscreenpath
          route={[
            { x: 1.27, y: 0.381 },
            { x: 1.27, y: -0.381 },
          ]}
          strokeWidth={0.1524}
        />
      </footprint>
    ),
  },
  SUPPLYTIE1: {
    pcbX: -4.953,
    pcbY: 2.413,
    pcbRotation: 180.0,
    layer: "bottom" as const,
    footprint: (
      <footprint>
        <smtpad
          portHints={["pin1"]}
          shape="rect"
          pcbX={0.0}
          pcbY={0.635}
          width={1.27}
          height={0.635}
          noSolderPaste
        />
        <smtpad
          portHints={["pin2"]}
          shape="rect"
          pcbX={0.0}
          pcbY={-0.635}
          width={1.27}
          height={0.635}
          noSolderPaste
        />
        <smtpad
          shape="polygon"
          portHints={["pin1"]}
          points={[
            { x: 0.2032, y: -0.635 },
            { x: 0.1992956, y: -0.6746424 },
            { x: 0.1877323, y: -0.7127613 },
            { x: 0.1689546, y: -0.7478919 },
            { x: 0.1436841, y: -0.7786841 },
            { x: 0.1128919, y: -0.8039546 },
            { x: 0.0777613, y: -0.8227323 },
            { x: 0.0396424, y: -0.8342956 },
            { x: 0.0, y: -0.8382 },
            { x: -0.0396424, y: -0.8342956 },
            { x: -0.0777613, y: -0.8227323 },
            { x: -0.1128919, y: -0.8039546 },
            { x: -0.1436841, y: -0.7786841 },
            { x: -0.1689546, y: -0.7478919 },
            { x: -0.1877323, y: -0.7127613 },
            { x: -0.1992956, y: -0.6746424 },
            { x: -0.2032, y: -0.635 },
            { x: -0.2032, y: 0.635 },
            { x: -0.1992956, y: 0.6746424 },
            { x: -0.1877323, y: 0.7127613 },
            { x: -0.1689546, y: 0.7478919 },
            { x: -0.1436841, y: 0.7786841 },
            { x: -0.1128919, y: 0.8039546 },
            { x: -0.0777613, y: 0.8227323 },
            { x: -0.0396424, y: 0.8342956 },
            { x: 0.0, y: 0.8382 },
            { x: 0.0396424, y: 0.8342956 },
            { x: 0.0777613, y: 0.8227323 },
            { x: 0.1128919, y: 0.8039546 },
            { x: 0.1436841, y: 0.7786841 },
            { x: 0.1689546, y: 0.7478919 },
            { x: 0.1877323, y: 0.7127613 },
            { x: 0.1992956, y: 0.6746424 },
            { x: 0.2032, y: 0.635 },
          ]}
        />
      </footprint>
    ),
  },
} as const

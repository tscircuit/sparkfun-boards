import { AS7331_AQFM_OLGA16_LF_T_R } from "./AS7331"
import { factoryAs7331 } from "./factory-as7331"

export default () => {
  return (
    <board
      width="25.40mm"
      height="12.70mm"
      layers={4}
      minBoardEdgeClearance="0.1778mm"
    >
      <autoroutingphase
        minTraceWidth="0.127mm"
        minTraceToPadEdgeClearance="0.127mm"
        minViaEdgeToPadEdgeClearance="0.127mm"
        minBoardEdgeClearance="0.1778mm"
      />
      <AS7331_AQFM_OLGA16_LF_T_R
        name="U1"
        schHeight={1.4}
        schX={-0.45}
        schY={1.0}
        connections={{
          pin1: "net.AGND",
          pin2: "net.AGND",
          pin3: "net.VDDA",
          pin4: "net.AS7331_N_8",
          pin5: "net.AGND",
          pin6: "net.AGND",
          pin7: "net.ADDR_A1",
          pin8: "net._SYNC",
          pin9: "net.READY_INT",
          pin10: "net.V3_3",
          pin11: "net.GND",
          pin12: "net.SDA",
          pin13: "net.SCL",
          pin14: "net.ADDR_A0",
          pin15: "net.AGND",
          pin16: "net.AGND",
        }}
        {...factoryAs7331.U1}
      />

      {/* Factory copper tie connects the analog and digital returns here. */}
      <solderjumper
        name="SUPPLYTIE1"
        pinCount={2}
        bridgedPins={[["1", "2"]]}
        doNotPlace
        connections={{ pin1: "net.GND", pin2: "net.AGND" }}
        {...factoryAs7331.SUPPLYTIE1}
      />

      <chip
        name="J1"
        schX={-5.5}
        schY={-4.9}
        connections={{
          pin1: "net.GND",
          pin2: "net.V3_3",
          pin3: "net.SDA",
          pin4: "net.SCL",
        }}
        {...factoryAs7331.J1}
      />

      <chip
        name="J2"
        schX={-3.1}
        schY={-4.9}
        connections={{
          pin1: "net.GND",
          pin2: "net.V3_3",
          pin3: "net.SDA",
          pin4: "net.SCL",
        }}
        {...factoryAs7331.J2}
      />

      <jumper
        doNotPlace
        name="J3"
        allowOffBoard
        // pinLabels={headerPinLabels}
        schX={-0.35}
        schY={-4.75}
        schWidth={0.7}
        schDirection="left"
        schPinArrangement={{
          leftSide: {
            direction: "bottom-to-top",
            pins: ["pin1", "pin2", "pin3", "pin4", "pin5", "pin6"],
          },
        }}
        cadModel={null}
        connections={{
          pin1: "net._SYNC",
          pin2: "net.READY_INT",
          pin3: "net.GND",
          pin4: "net.V3_3",
          pin5: "net.SDA",
          pin6: "net.SCL",
        }}
        {...factoryAs7331.J3}
      />

      <resistor
        name="R1"
        resistance="2.2k"
        schX={1.95}
        schY={2.95}
        schRotation={90}
        connections={{ pin1: "net.SCL", pin2: "net.AS7331_N_3" }}
        {...factoryAs7331.R1}
      />
      <resistor
        name="R2"
        resistance="2.2k"
        schX={2.95}
        schY={2.95}
        schRotation={90}
        connections={{ pin1: "net.SDA", pin2: "net.AS7331_N_5" }}
        {...factoryAs7331.R2}
      />
      <solderjumper
        name="I2C"
        bridgedPins={[["1", "2", "3"]]}
        schX={2.45}
        schY={4.0}
        schRotation={180}
        connections={{
          pin1: "net.AS7331_N_5",
          pin2: "net.V3_3",
          pin3: "net.AS7331_N_3",
        }}
        {...factoryAs7331.I2C}
        doNotPlace
        pinCount={3}
      />

      <resistor
        name="R3"
        resistance="10k"
        schX={4.25}
        schY={2.4}
        schRotation={-90}
        connections={{ pin1: "net.AS7331_N_1", pin2: "net.VDDA" }}
        {...factoryAs7331.R3}
      />
      <resistor
        name="R4"
        resistance="10k"
        schX={5.2}
        schY={2.4}
        schRotation={-90}
        connections={{ pin1: "net.AS7331_N_2", pin2: "net.VDDA" }}
        {...factoryAs7331.R4}
      />
      <solderjumper
        name="A0"
        bridgedPins={[["2", "3"]]}
        schX={4.15}
        schY={1.0}
        schRotation={-90}
        connections={{
          pin1: "net.AS7331_N_1",
          pin2: "net.ADDR_A0",
          pin3: "net.AGND",
        }}
        {...factoryAs7331.A0}
        doNotPlace
        pinCount={3}
      />
      <solderjumper
        name="A1"
        bridgedPins={[["2", "3"]]}
        schX={5.1}
        schY={-1}
        schRotation={-90}
        connections={{
          pin1: "net.AS7331_N_2",
          pin2: "net.ADDR_A1",
          pin3: "net.AGND",
        }}
        {...factoryAs7331.A1}
        doNotPlace
        pinCount={3}
      />

      <resistor
        name="R6"
        schRotation={-90}
        resistance="10"
        schX={-3.65}
        schY={2.0}
        connections={{ pin1: "net.V3_3", pin2: "net.VDDA" }}
        {...factoryAs7331.R6}
      />
      <capacitor
        name="C1"
        capacitance="0.1uF"
        schX={-4.2}
        schY={1.05}
        schRotation={-90}
        connections={{ pin1: "net.V3_3", pin2: "net.GND" }}
        maxDecouplingTraceLength={16}
        {...factoryAs7331.C1}
      />
      <capacitor
        name="C2"
        capacitance="0.1uF"
        schX={-3.05}
        schY={1.05}
        schRotation={-90}
        connections={{ pin1: "net.VDDA", pin2: "net.AGND" }}
        maxDecouplingTraceLength={10}
        {...factoryAs7331.C2}
      />
      <resistor
        name="R7"
        resistance="3.3M"
        schX={-2.15}
        schY={0.2}
        schRotation={-90}
        connections={{ pin1: "net.AGND", pin2: "net.AS7331_N_8" }}
        {...factoryAs7331.R7}
      />

      <solderjumper
        name="PWR"
        bridgedPins={[["1", "2"]]}
        schX={10.5}
        schY={2.25}
        schRotation={90}
        connections={{ pin1: "net.AS7331_N_7", pin2: "net.V3_3" }}
        {...factoryAs7331.PWR}
        doNotPlace
        pinCount={2}
      />
      <resistor
        name="R5"
        resistance="2.2k"
        schX={10.5}
        schY={0.95}
        schRotation={90}
        connections={{ pin1: "net.AS7331_N_9", pin2: "net.AS7331_N_7" }}
        {...factoryAs7331.R5}
      />
      <led
        name="D1"
        pinLabels={{ pin1: ["cathode", "neg"], pin2: ["anode", "pos"] }}
        supplierPartNumbers={{ jlcpcb: ["C6390388"] }}
        color="red"
        schX={10.5}
        schY={-0.4}
        schRotation={-90}
        connections={{ pin2: "net.AS7331_N_9", pin1: "net.GND" }}
        {...factoryAs7331.D1}
      />

      <schematicrect
        schX={0.25}
        schY={1.1}
        width={10.9}
        height={7.4}
        color="gray"
        strokeWidth={0.02}
        isDashed
      />
      <schematicrect
        schX={10.5}
        schY={1.1}
        width={3.2}
        height={7.4}
        color="gray"
        strokeWidth={0.02}
        isDashed
      />
      <schematicrect
        schX={-3.0}
        schY={-4.75}
        width={7.8}
        height={3.4}
        color="gray"
        strokeWidth={0.02}
        isDashed
      />

      <schematictext
        text="UV A/B/C Sensor"
        schX={0.2}
        schY={5.45}
        fontSize={0.5}
      />
      <schematictext
        text="Voltage Range:"
        schX={-1.05}
        schY={3.2}
        color="gray"
        fontSize={0.2}
      />
      <schematictext
        text="2.7-3.6V"
        schX={-1.05}
        schY={2.95}
        color="gray"
        fontSize={0.2}
      />
      <schematictext
        text="Cut I2C jumper"
        schX={3.4}
        schY={4.95}
        color="gray"
        fontSize={0.2}
      />
      <schematictext
        text="to remove pull-ups"
        schX={3.4}
        schY={4.7}
        color="gray"
        fontSize={0.2}
      />
      <schematictext
        text="from the I2C lines"
        schX={3.4}
        schY={4.45}
        color="gray"
        fontSize={0.2}
      />
      <schematictext
        text="Cut and solder A0/A1"
        schX={6.7}
        schY={1.15}
        color="gray"
        fontSize={0.18}
      />
      <schematictext
        text="pins to change I2C"
        schX={6.7}
        schY={0.9}
        color="gray"
        fontSize={0.18}
      />
      <schematictext
        text="address based on the"
        schX={6.7}
        schY={0.65}
        color="gray"
        fontSize={0.18}
      />
      <schematictext
        text="below table."
        schX={6.7}
        schY={0.4}
        color="gray"
        fontSize={0.18}
      />
      <schematictable
        schX={7.55}
        schY={-3.4}
        fontSize={0.18}
        borderWidth={0.02}
        cellPadding={0.08}
      >
        <schematicrow height={0.32}>
          <schematiccell text="A1" width={0.9} />
          <schematiccell text="A0" width={0.9} />
          <schematiccell text="7-bit Address" width={1.8} />
        </schematicrow>
        <schematicrow height={0.32}>
          <schematiccell text="GND" width={0.9} />
          <schematiccell text="GND" width={0.9} />
          <schematiccell text="0x74" width={1.8} />
        </schematicrow>
        <schematicrow height={0.32}>
          <schematiccell text="GND" width={0.9} />
          <schematiccell text="VDD" width={0.9} />
          <schematiccell text="0x75" width={1.8} />
        </schematicrow>
        <schematicrow height={0.32}>
          <schematiccell text="VDD" width={0.9} />
          <schematiccell text="GND" width={0.9} />
          <schematiccell text="0x76" width={1.8} />
        </schematicrow>
        <schematicrow height={0.32}>
          <schematiccell text="VDD" width={0.9} />
          <schematiccell text="VDD" width={0.9} />
          <schematiccell text="0x77" width={1.8} />
        </schematicrow>
      </schematictable>
      <schematictext
        text="Connectors"
        schX={-3.0}
        schY={-3.45}
        fontSize={0.35}
      />
      <schematictext
        text="Qwiic Vert"
        schX={-5.5}
        schY={-5.95}
        color="gray"
        fontSize={0.18}
      />
      <schematictext
        text="Qwiic Vert"
        schX={-3.1}
        schY={-5.95}
        color="gray"
        fontSize={0.18}
      />
      <schematictext text="Power LED" schX={10.5} schY={5.2} fontSize={0.5} />
      <schematictext
        text="Cut PWR trace to"
        schX={10.95}
        schY={-1.8}
        color="gray"
        fontSize={0.2}
      />
      <schematictext
        text="disable power LED."
        schX={10.95}
        schY={-2.05}
        color="gray"
        fontSize={0.2}
      />

      <silkscreentext text="UV Sensor" fontSize={1.1} pcbX={0} pcbY={5.35} />
      <silkscreentext text="AS7331" fontSize={0.9} pcbX={0} pcbY={4.15} />
      <silkscreentext
        text="I2C"
        fontSize={0.7}
        layer="bottom"
        pcbX={3.25}
        pcbY={4.2}
      />
      <silkscreentext
        text="PWR"
        fontSize={0.7}
        layer="bottom"
        pcbX={10.8}
        pcbY={-0.35}
        pcbRotation={-90}
      />

      <hole name="H1" diameter={3.048} pcbX={-10.16} pcbY={-3.81} />
      <hole name="H2" diameter={3.048} pcbX={10.16} pcbY={-3.81} />
      {/* Factory fiducials are copper marks, not assembled components. */}
      <smtpad
        shape="circle"
        radius={0.3175}
        pcbX={-7.874}
        pcbY={5.588}
        layer="top"
        noSolderPaste
      />
      <smtpad
        shape="circle"
        radius={0.3175}
        pcbX={11.811}
        pcbY={-5.461}
        layer="top"
        noSolderPaste
      />
      <smtpad
        shape="circle"
        radius={0.3175}
        pcbX={-7.874}
        pcbY={5.588}
        layer="bottom"
        noSolderPaste
      />
      <smtpad
        shape="circle"
        radius={0.3175}
        pcbX={11.811}
        pcbY={-5.461}
        layer="bottom"
        noSolderPaste
      />
    </board>
  )
}

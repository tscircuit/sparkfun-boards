import { factoryFootprints } from "./factory-footprints"
import { sel } from "tscircuit"
import { MPRLS0025PA00001A } from "./imports/MPRLS0025PA00001A"
import { SM04B_SRSS_TB_LF__SN } from "./imports/SM04B_SRSS_TB_LF__SN"
import { SM04B_SRSS_TB_LF__SN2 } from "./imports/SM04B_SRSS_TB_LF__SN2"

const qwiicHeaderLabels = {
  pin1: ["GND"],
  pin2: ["3V3"],
  pin3: ["SDA"],
  pin4: ["SCL"],
}

const eocResetHeaderLabels = {
  pin1: ["RESET"],
  pin2: ["EOC"],
}

export default () => {
  return (
    <board width={25.4} height={25.4}>
      <schematicsection name="mprl" displayName="MPRL Micro Pressure Sensor" />
      <schematicsection name="i2c_pullup" displayName="I2C Pull-up" />
      <schematicsection name="power_led" displayName="Power LED" />
      <schematicsection name="connectors" displayName="Connectors" />

      <netlabel
        net="V3_3"
        anchorSide="bottom"
        schX={-10}
        schY={9}
        connectsTo={sel.C1.pin1}
      />
      <capacitor
        name="C1"
        schSectionName="mprl"
        schRotation={-90}
        schX={-10}
        schY={8}
        {...factoryFootprints.C1}
      />
      <netlabel
        net="GND"
        anchorSide="top"
        schX={-10}
        schY={7}
        connectsTo={sel.C1.pin2}
      />

      <MPRLS0025PA00001A
        name="U1"
        schSectionName="mprl"
        schX={-7}
        schY={8}
        // SS and MISO are unused on SparkFun's I2C sensor variant.
        {...factoryFootprints.U1}
      />
      <schematictext
        text="MPR Series"
        color="gray"
        anchor="center"
        schX={-7}
        schY={6.55}
        fontSize={0.15}
      />
      <schematictext
        text="Address: 0x18"
        color="gray"
        anchor="center"
        schX={-7}
        schY={5.75}
        fontSize={0.15}
      />
      <schematictext
        text="Supply Voltage: 1.8 - 3.6V"
        color="gray"
        anchor="center"
        schX={-7}
        schY={5.1}
        fontSize={0.15}
      />

      <capacitor
        name="C2"
        schSectionName="mprl"
        schRotation={90}
        schX={-4.9}
        schY={8.85}
        {...factoryFootprints.C2}
      />

      <netlabel
        net="V3_3"
        anchorSide="bottom"
        schX={-3.4}
        schY={9}
        connectsTo={sel.R3.pin1}
      />
      <resistor
        name="R3"
        schSectionName="mprl"
        schX={-3.4}
        schY={8}
        schRotation={90}
        {...factoryFootprints.R3}
      />
      <netlabel
        net="RESET"
        anchorSide="top"
        schX={-3.4}
        schY={7}
        connectsTo={sel.R3.pin2}
      />

      <schematictext
        text="Clear I2C jumpers to disconnect"
        color="gray"
        anchor="left"
        schX={7.25}
        schY={8.6}
        fontSize={0.15}
      />
      <schematictext
        text="pull-up resistors"
        color="gray"
        anchor="left"
        schX={7.25}
        schY={8.4}
        fontSize={0.15}
      />

      <solderjumper
        schRotation={180}
        bridgedPins={[["1", "2", "3"]]}
        schSectionName="i2c_pullup"
        schX={6}
        schY={7.7}
        name="I2C_PU"
        doNotPlace
        {...factoryFootprints.I2C_PU}
        pinCount={3}
      />
      <resistor
        name="R1"
        schSectionName="i2c_pullup"
        schX={5}
        schY={6.1}
        schRotation={90}
        {...factoryFootprints.R1}
      />
      <resistor
        name="R2"
        schSectionName="i2c_pullup"
        schX={7}
        schY={6.1}
        schRotation={90}
        {...factoryFootprints.R2}
      />
      <netlabel
        net="SDA"
        schX={5}
        schY={5.1}
        connectsTo={sel.R1.pin1}
        anchorSide="top"
      />
      <netlabel
        net="SCL"
        schX={7}
        schY={5.1}
        connectsTo={sel.R2.pin1}
        anchorSide="top"
      />

      <schematictext
        text="Clear PWR jumper to"
        color="gray"
        anchor="left"
        schX={-7.85}
        schY={-1.35}
        fontSize={0.15}
      />
      <schematictext
        text="disconnect PWR LED"
        color="gray"
        anchor="left"
        schX={-7.85}
        schY={-1.55}
        fontSize={0.15}
      />

      <solderjumper
        name="PWR"
        pinCount={2}
        bridgedPins={[["1", "2"]]}
        schSectionName="power_led"
        schX={-9}
        schY={-1}
        schRotation={90}
        doNotPlace
        {...factoryFootprints.PWR}
      />
      <resistor
        name="R4"
        schX={-9}
        schY={-2.35}
        schSectionName="power_led"
        schRotation={90}
        {...factoryFootprints.R4}
      />
      <led
        name="D1"
        pinLabels={{ pin1: "cathode", pin2: "anode" }}
        color="red"
        schSectionName="power_led"
        schX={-9}
        schY={-3.55}
        schRotation={-90}
        {...factoryFootprints.D1}
      />
      <netlabel
        net="GND"
        schX={-9}
        schY={-4.55}
        connectsTo={sel.D1.pin1}
        anchorSide="top"
      />

      <SM04B_SRSS_TB_LF__SN2
        name="J1"
        allowOffBoard
        schSectionName="connectors"
        schX={-1.5}
        schY={-1.15}
        {...factoryFootprints.J1}
      />
      <SM04B_SRSS_TB_LF__SN
        name="J2"
        allowOffBoard
        schSectionName="connectors"
        schX={2}
        schY={-1.15}
        {...factoryFootprints.J2}
      />
      <jumper
        name="J3"
        allowOffBoard
        schWidth={0.7}
        schSectionName="connectors"
        schX={-1.5}
        schY={-4.2}
        schDirection="left"
        schPinArrangement={{
          rightSide: {
            direction: "top-to-bottom",
            pins: ["SCL", "SDA", "3V3", "GND"],
          },
        }}
        pinLabels={qwiicHeaderLabels}
        doNotPlace
        {...factoryFootprints.J3}
      />
      <jumper
        name="J4"
        allowOffBoard
        pinCount={2}
        schWidth={0.7}
        schSectionName="connectors"
        schX={2}
        schY={-4.2}
        schDirection="left"
        schPinArrangement={{
          rightSide: {
            direction: "top-to-bottom",
            pins: ["EOC", "RESET"],
          },
        }}
        pinLabels={eocResetHeaderLabels}
        doNotPlace
        {...factoryFootprints.J4}
      />

      <silkscreentext text="SparkFun" fontSize={2} pcbX={0} pcbY={9} />

      <silkscreentext
        text="Qwiic Micro Pressure"
        fontSize={1.5}
        pcbX={0}
        pcbY={7}
      />

      <silkscreentext text="Sensor" fontSize={1.5} pcbX={0} pcbY={5} />

      <hole diameter={3.302} pcbX={10.16} pcbY={-10.16} />
      <hole diameter={3.302} pcbX={-10.16} pcbY={-10.16} />
      <hole diameter={3.302} pcbX={-10.16} pcbY={10.16} />
      <hole diameter={3.302} pcbX={10.16} pcbY={10.16} />
    </board>
  )
}

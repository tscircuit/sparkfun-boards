import { expect, test } from "bun:test"
import { Circuit } from "tscircuit"
import { getFullConnectivityMapFromCircuitJson } from "circuit-json-to-connectivity-map"
import Board from "../boards/SparkFun-Qwiic-Shield-For-Thing-Plus/SparkFun-Qwiic-Shield-For-Thing-Plus.circuit"

test("Thing Plus Qwiic Shield ships with the pull-up jumper open", async () => {
  const circuit = new Circuit()
  circuit.schematicDisabled = true
  circuit.pcbRoutingDisabled = true
  circuit.add(<Board />)
  await circuit.renderUntilSettled()
  const jumper = circuit.db.source_component
    .list()
    .find((part) => part.name === "I2C")!
  const ports = circuit.db.source_port
    .list()
    .filter((port) => port.source_component_id === jumper.source_component_id)
  const pin = (number: number) =>
    ports.find((port) => port.pin_number === number)!.source_port_id
  const connectivity = getFullConnectivityMapFromCircuitJson(
    circuit.getCircuitJson(),
  )
  expect(connectivity.areIdsConnected(pin(1), pin(2))).toBe(false)
  expect(connectivity.areIdsConnected(pin(2), pin(3))).toBe(false)
})

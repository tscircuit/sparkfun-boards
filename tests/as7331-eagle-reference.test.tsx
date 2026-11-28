import { padSize } from "./lib/pad-size"
import { expect, test } from "bun:test"
import { getFullConnectivityMapFromCircuitJson } from "circuit-json-to-connectivity-map"
import { Circuit } from "tscircuit"
import Board from "../boards/SparkFun-Mini-Spectral-UV-Sensor-AS7331-(Qwiic)/SparkFun-Mini-Spectral-UV-Sensor-AS7331-Qwiic.circuit"
import reference from "./fixtures/as7331-eagle-reference.json"

test("AS7331 Mini preserves SparkFun's EAGLE pad positions, layers and component values", async () => {
  const circuit = new Circuit()
  circuit.schematicDisabled = true
  circuit.pcbRoutingDisabled = true
  circuit.add(<Board />)
  await circuit.renderUntilSettled()
  const json = circuit.getCircuitJson()
  const components = new Map(
    circuit.db.source_component.list().map((part) => [part.name, part]),
  )
  const pcbComponents = new Map(
    circuit.db.pcb_component
      .list()
      .map((part) => [part.source_component_id, part.pcb_component_id]),
  )
  expect(circuit.db.pcb_board.list()[0]!.num_layers).toBe(4)
  for (const expected of reference.pads) {
    const componentId = pcbComponents.get(
      components.get(expected.component)!.source_component_id,
    )
    const candidates = json.filter(
      (pad) =>
        (pad.type === "pcb_smtpad" || pad.type === "pcb_plated_hole") &&
        pad.type === expected.type &&
        pad.pcb_component_id === componentId &&
        pad.port_hints?.includes(expected.hint) &&
        (pad.type !== "pcb_smtpad" || pad.shape !== "polygon"),
    )
    const actual = candidates.sort((a, b) => {
      const distance = (pad: typeof a) =>
        "x" in pad && "y" in pad
          ? Math.hypot(Number(pad.x) - expected.x, Number(pad.y) - expected.y)
          : Infinity
      return distance(a) - distance(b)
    })[0]
    expect(actual, `${expected.component}.${expected.hint}`).toBeDefined()
    if (
      !actual ||
      (actual.type !== "pcb_smtpad" && actual.type !== "pcb_plated_hole") ||
      (actual.type === "pcb_smtpad" && actual.shape === "polygon")
    )
      throw new Error("Missing factory pad")
    const dimensions = padSize(actual!)
    expect(dimensions.width).toBeCloseTo(expected.width, 5)
    expect(dimensions.height).toBeCloseTo(expected.height, 5)
    if ("drill" in expected && actual?.type === "pcb_plated_hole")
      expect(
        "hole_diameter" in actual ? actual.hole_diameter : undefined,
      ).toBeCloseTo(Number(expected.drill), 5)
    expect(actual.x).toBeCloseTo(expected.x, 5)
    expect(actual.y).toBeCloseTo(expected.y, 5)
    if (actual.type === "pcb_smtpad")
      expect(String(actual.layer)).toBe(expected.layer)
  }
  for (const expected of reference.holes) {
    const hole = circuit.db.pcb_hole
      .list()
      .find(
        (hole) =>
          Math.abs(hole.x - expected.x) < 1e-5 &&
          Math.abs(hole.y - expected.y) < 1e-5,
      )
    expect(hole).toMatchObject({ hole_diameter: expected.diameter })
  }
  const connectivity = getFullConnectivityMapFromCircuitJson(json)
  const groupFor = new Map(
    reference.expected_groups.flatMap((pins, group) =>
      pins.map((pin) => [pin, group] as const),
    ),
  )
  const keys = Array.from(groupFor.keys())
  const sourcePort = (key: string) => {
    const [name, hint] = key.split(":")
    return circuit.db.source_port
      .list()
      .find(
        (port) =>
          port.source_component_id ===
            components.get(name!)!.source_component_id &&
          port.port_hints?.includes(hint!),
      )!.source_port_id
  }
  for (let i = 0; i < keys.length; i++)
    for (let j = i + 1; j < keys.length; j++) {
      const first = keys[i]!,
        second = keys[j]!
      expect(
        connectivity.areIdsConnected(sourcePort(first), sourcePort(second)),
        `${first} / ${second}`,
      ).toBe(groupFor.get(first) === groupFor.get(second))
    }
  expect(components.get("R3")).toMatchObject({ resistance: 10000 })
  expect(components.get("R4")).toMatchObject({ resistance: 10000 })
  expect(components.get("R7")).toMatchObject({ resistance: 3300000 })
  expect(components.get("C1")).toMatchObject({ capacitance: 1e-7 })
  expect(
    json.filter(
      (element) => element.type === "source_failed_to_create_component_error",
    ),
  ).toHaveLength(0)
})

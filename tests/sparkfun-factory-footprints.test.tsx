import { padSize } from "./lib/pad-size"
import { expect, test } from "bun:test"
import { Glob } from "bun"
import type { AnyCircuitElement } from "circuit-json"
import { Circuit } from "tscircuit"
import { getFullConnectivityMapFromCircuitJson } from "circuit-json-to-connectivity-map"
import references from "./fixtures/sparkfun-factory-pads.json"

const center = (element: AnyCircuitElement) => {
  if (element.type === "pcb_smtpad" && element.shape === "polygon") {
    const xs = element.points.map((point) => point.x)
    const ys = element.points.map((point) => point.y)
    return {
      x: (Math.min(...xs) + Math.max(...xs)) / 2,
      y: (Math.min(...ys) + Math.max(...ys)) / 2,
    }
  }
  if (element.type === "pcb_smtpad" || element.type === "pcb_plated_hole")
    return { x: element.x, y: element.y }
  return undefined
}

test("restored factory footprints retain the published pad positions and layers", async () => {
  for (const reference of references) {
    const folder = `boards/${reference.board}`
    const [file] = Array.from(new Glob("*.circuit.tsx").scanSync(folder))
    const { default: Board } = await import(`../${folder}/${file}`)
    const circuit = new Circuit()
    circuit.pcbRoutingDisabled = true
    circuit.schematicDisabled = true
    circuit.add(<Board />)
    await circuit.renderUntilSettled()
    const json = circuit.getCircuitJson()
    const sourceComponents = new Map(
      circuit.db.source_component
        .list()
        .map((part) => [part.name, part.source_component_id]),
    )
    const components = new Map(
      circuit.db.pcb_component
        .list()
        .map((part) => [part.source_component_id, part.pcb_component_id]),
    )
    for (const expected of reference.pads) {
      const componentId = components.get(
        sourceComponents.get(expected.component)!,
      )
      const candidates = json.filter(
        (element) =>
          (element.type === "pcb_smtpad" ||
            element.type === "pcb_plated_hole") &&
          element.type === expected.type &&
          element.pcb_component_id === componentId &&
          element.port_hints?.includes(expected.hint),
      )
      const actual = candidates.sort((a, b) => {
        const distance = (element: AnyCircuitElement) => {
          const point = center(element)
          return point
            ? Math.hypot(point.x - expected.x, point.y - expected.y)
            : Infinity
        }
        return distance(a) - distance(b)
      })[0]
      const label = `${reference.board}: ${expected.component}.${expected.hint}`
      expect(actual, label).toBeDefined()
      if (
        expected.connected &&
        actual &&
        (actual.type === "pcb_smtpad" || actual.type === "pcb_plated_hole")
      )
        expect(actual.pcb_port_id, label).toBeDefined()
      const dimensions = padSize(actual!)
      expect(dimensions.width).toBeCloseTo(expected.width, 5)
      expect(dimensions.height).toBeCloseTo(expected.height, 5)
      if ("drill" in expected && actual?.type === "pcb_plated_hole")
        expect(
          "hole_diameter" in actual ? actual.hole_diameter : undefined,
        ).toBeCloseTo(Number(expected.drill), 5)
      const point = actual && center(actual)
      expect(point?.x, label).toBeCloseTo(expected.x, 5)
      expect(point?.y, label).toBeCloseTo(expected.y, 5)
      if (actual?.type === "pcb_smtpad")
        expect(String(actual.layer), label).toBe(expected.layer)
    }
    for (const [part, values] of Object.entries(reference.values)) {
      const actual = circuit.db.source_component
        .list()
        .find((element) => element.name === part)!
      for (const [property, expected] of Object.entries(values))
        expect(
          Number((actual as unknown as Record<string, unknown>)[property]) /
            Number(expected),
          `${reference.board}: ${part}.${property}`,
        ).toBeCloseTo(1, 12)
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
    if (reference.edge_clearance !== null)
      expect(circuit.db.pcb_board.list()[0]).toMatchObject({
        min_board_edge_clearance: reference.edge_clearance,
      })
    if (reference.expected_groups) {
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
              port.source_component_id === sourceComponents.get(name!) &&
              port.port_hints?.includes(hint!),
          )!.source_port_id
      }
      for (let i = 0; i < keys.length; i++)
        for (let j = i + 1; j < keys.length; j++) {
          const first = keys[i]!,
            second = keys[j]!
          expect(
            connectivity.areIdsConnected(sourcePort(first), sourcePort(second)),
            `${reference.board}: ${first} / ${second}`,
          ).toBe(groupFor.get(first) === groupFor.get(second))
        }
    }
    expect(
      json.filter(
        (element) => element.type === "source_failed_to_create_component_error",
      ),
    ).toHaveLength(0)
  }
}, 30000)

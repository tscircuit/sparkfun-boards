import type { AnyCircuitElement } from "circuit-json"

export const padSize = (pad: AnyCircuitElement) => {
  if (pad.type === "pcb_smtpad") {
    if (pad.shape === "polygon") {
      const xs = pad.points.map((point) => point.x)
      const ys = pad.points.map((point) => point.y)
      return {
        width: Math.max(...xs) - Math.min(...xs),
        height: Math.max(...ys) - Math.min(...ys),
      }
    }
    if (pad.shape === "circle")
      return { width: pad.radius * 2, height: pad.radius * 2 }
    if (pad.shape === "rect") return { width: pad.width, height: pad.height }
    if (pad.shape === "rotated_rect") {
      const radians = (pad.ccw_rotation * Math.PI) / 180
      return {
        width:
          Math.abs(pad.width * Math.cos(radians)) +
          Math.abs(pad.height * Math.sin(radians)),
        height:
          Math.abs(pad.width * Math.sin(radians)) +
          Math.abs(pad.height * Math.cos(radians)),
      }
    }
  }
  if (pad.type === "pcb_plated_hole") {
    if (pad.shape === "circle")
      return { width: pad.outer_diameter, height: pad.outer_diameter }
    if (pad.shape === "circular_hole_with_rect_pad")
      return { width: pad.rect_pad_width, height: pad.rect_pad_height }
  }
  throw new Error("Unsupported native-reference pad shape")
}

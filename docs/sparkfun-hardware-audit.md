# SparkFun hardware comparison

This review follows the product links in each board README to SparkFun's original hardware. It corrects the first routing-fix pass in PR #405. The earlier 108/108 result is superseded: routing success did not establish fidelity to the factory board, and several placement changes were unjustified.

## Sources and scope

The initial PR touched 102 board folders. All 102 product pages were inspected; 96 yielded readable EAGLE XML or KiCad reference boards. The [reference table](sparkfun-hardware-reference-table.md) links each product and pinned native board. The [manifest](sparkfun-hardware-references.json) records commits, SHA-256 hashes, coordinate transforms and incomplete comparisons. Three missing board READMEs now include the original product/hardware links.

A located reference is not a certification of the complete conversion. This review checks the PR's changes against the applicable original layout and schematic. Existing differences elsewhere in a board, supplier models, exact routed tracks, fabrication outputs and complete BOM equivalence are not certified. The generated routes are new routes, not reproductions of SparkFun's traces. The six incomplete native comparisons below remain outstanding before the PR can be called fully verified.

## Corrections from the comparison

- Removed 69 unsupported placement attributes from the first pass. Parts are not shifted merely to make routing succeed. Retained layout corrections use the original pad, drill, layer and placement data, with provenance in the footprint modules and test fixtures.
- Restored AS7331 **Qwiic Mini**, rather than the standard-size variant: four layers; the sensor and its bypass parts on the bottom; vertical Qwiic footprints; the native ground tie and mounting holes. Corrected R3/R4 to 10 kΩ, R7 to 3.3 MΩ in a 1206 footprint, and C1 to 0.1 µF. R4 connects to VDDA. Mounting drills are 3.048 mm. The native board uses a 7 mil (0.1778 mm) copper-edge rule.
- Restored the complete native placements, pad/drill geometry and net connections for the legacy HMC6343 and MicroPressure boards. MicroPressure's reset pull-up is 2.2 kΩ, and its LED resistor is 1 kΩ; the original conversion incorrectly used 10 kΩ and 1 MΩ. Source designators are retained, with explicit mappings in the fixtures (source R3 corresponds to native R4, source R4 to native R3; source J1/J2 correspond to native J2/J1). Legacy HMC source JP1 is native SJ1, and source J3 is native JP1. Its SJ1 paste assembly bridges all three pull-up jumper pads.
- Changed Thing Plus Shield's I2C jumper to the native **open** footprint and empty bridge list. Declaring every three-pad jumper closed was incorrect.
- Replaced affected generic footprints with original geometry on VEML6030, BME280, SCD40, HIH6130, MAX98357A, PCA9306, ACS723, INA228, INA237, OPT4048 and LIS3DH with headers. For example, INA237 now uses the native VSSOP pad pattern instead of a generic DFN pattern; VS (pin 6), rather than the VBUS sensing input, is marked as requiring supply power. The INA2XX source repository explicitly covers the INA228 and INA237 products.
- Imported EAGLE pad/copper geometry without treating overlapping `tKeepout` regions as mandatory IPC courtyards. Those native regions are not an assembly-clearance specification. Physical pad checks remain active; missing courtyard warnings are visible. Complete component-body clearance still needs separate review where the native files lack such a specification.
- Applied INA228's original KiCad project rule, `min_copper_edge_clearance = 0.0762 mm`, instead of imposing the generic 0.2 mm rule on its native edge connector pads. This applies only to that board. The independent audit still rejects copper extending beyond the board.
- Kept solder-jumper connectivity consistent with the factory default and corrected LED pin semantics while preserving copper placement. Copper jumpers are marked `doNotPlace` because there is no discrete part to procure. The Thing Plus factory-open case has its own regression test.
- Removed **all FT232RL changes**: the README-linked V3.7 factory board uses Micro-USB, while the existing conversion uses USB-C and a different layout. Fixing the USB-C model would not verify it against that product. Its existing build failure remains visible.

The CD74HC4067 and RS232 rotated-pad normalizations preserve the previous copper geometry (zero Hausdorff distance for all 24 and 20 pads respectively). This proves those representation changes preserve existing geometry; it does not establish RS232's native footprint or BOM equivalence.

## Incomplete native comparisons

| Board | Limitation |
| --- | --- |
| HMC6343 Qwiic | Linked hardware repository returned 404; native ZIP returned 403. Electrical/default-jumper changes remain unverified against native CAD. It still fails the build. |
| Micro VCNL4040 Qwiic | Native ZIP returned 403 and no hardware repository was linked. Retained changes are assembly metadata and a body-overhang allowance; it still fails the build. |
| RS232 | Linked repository returned 404 and native ZIP returned 403. The readable official schematic specifies ST3222B; the existing conversion uses SP3223EEY. Native package/BOM equivalence and factory jumper assembly are not certified. |
| Serial Flash 128 Mbit | Native ZIP returned 403 and no hardware repository was linked. Its change is a connector-body overhang allowance, with copper checked independently. |
| MMA8452Q | README revision V_H1.1_L1.1.0 contains binary EAGLE files that this audit could not parse. Changes are assembly metadata and connector-body overhang allowances. |
| MMA8452Q with headers | Same binary EAGLE limitation; assembled header remains populated. |

FT232RL is a separate, confirmed variant mismatch and is excluded from the changes. These exceptions are deliberately not marked verified in the manifest. The PR remains draft.

## Validation

- Native-reference regression fixtures cover **274 pad centers, sizes and layers across 14 boards**, native component drills, relevant component values, and native supply/signal connectivity for AS7331 Mini, legacy HMC6343 and MicroPressure. The tests check both required connections and prohibited shorts. Thing Plus and OPT4048 have separate default-jumper tests.
- Published locked dependencies: **101 of 108 build successfully; 7 fail**. Failures are AP3429A, ACS723, AS7331 Mini, Raspberry Pi Shim, HMC6343 Qwiic, Micro VCNL4040 and the unchanged FT232RL.
- An isolated copy with only the exact-geometry overlap fix from [checks #615](https://github.com/tscircuit/checks/pull/615): **105 of 108 build successfully; 3 fail**. HMC6343 Qwiic, Micro VCNL4040 and FT232RL still fail. The four additional passing boards were blocked by bounding-box false positives on curved pads/holes. This is a local experiment, not the shipped dependency result.
- Independent copper-edge audit: **108 generated circuit files checked, zero errors**, with component-level `allowOffBoard` exemptions removed before checking. This includes files emitted by failed builds and does not imply those boards pass other checks.
- All 324 PCB, schematic and 3D snapshots are verified against the final sources. TypeScript, repository formatting, and all six tests pass (4,992 assertions).

No direct circuit-json or footprinter dependencies, overrides, or lockfile changes were added. The package script addition runs the independent copper-edge audit. Published routing remains blocked until the checker fix is released and consumed by tscircuit, and the three remaining conversion failures are resolved.

To repeat repository checks with the locked dependencies:

```sh
bun install --frozen-lockfile
bun test
bunx tsc --noEmit
bun run format:check
bunx tsci build --concurrency 4
bun run check:board-edge-copper
bunx tsci snapshot --3d --concurrency 4
```

The build currently exits nonzero for the seven documented failures; run the edge audit separately afterward. The provenance fixtures can be independently checked against the pinned native downloads and their recorded SHA-256 hashes.

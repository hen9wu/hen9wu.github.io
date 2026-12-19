---
layout: page
title: Backside Power and Signal Delivery
description: Dual-sided routing, power integrity, clock distribution, and circuit design.
img: assets/img/Design.jpg
importance: 4
category: work
---

We explore how wafer backside interconnects can complement frontside routing to improve circuit density and electrical performance. Starting from backside power delivery networks (BSPDN), we investigate signal and clock delivery, dual-sided pin access, and circuit design across both sides of the wafer.

### Research focus

- Backside contacts, power rails, and power delivery architecture.
- Dual-sided signal and clock routing, including signal integrity and power integrity.
- Standard-cell architecture, pin redistribution, placement and routing, and dual-sided parasitic extraction.
- Co-optimization of layout, interconnect resistance and capacitance, and on-chip power delivery.

<div class="row my-3">
  <div class="col-12">
    {% include figure.liquid path="assets/img/Design.jpg" alt="Dual-sided CMOS circuit design" title="Dual-sided CMOS circuit design" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">Circuit design and interconnection across the frontside and backside.</div>

<div class="row my-3">
  <div class="col-12">
    {% include figure.liquid path="assets/img/Design2.jpg" alt="Example dual-sided physical implementation" title="Example dual-sided physical implementation" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">Example RISC-V core layout used for design-space exploration.</div>

### Representative work

Our studies include chip-level evaluation of dual-sided GAA interconnects, dual-sided clock-tree synthesis, standard-cell layout synthesis, and test structures for resistance and capacitance partitioning in GAA transistors with backside contacts.

[Explore related publications](/publications/)

---
layout: page
title: Research
permalink: /projects/
description: CMOS scaling, transistor architectures, and three-dimensional integration
nav: true
nav_order: 3
display_categories: [work]
horizontal: false
keywords: CMOS scaling, transistor architectures, nanosheet GAA, VFET, CFET, Flip FET, Flip 3D, DTCO, backside power delivery, Peking University
---

<div class="row mb-4">
    <div class="col-12">
        {% include figure.liquid 
            path="assets/img/Research Scope.png"
            class="img-fluid rounded"
            alt="Research Overview"
            loading="eager"
            zoomable=true %}
    </div>
</div>

## Research vision

Semiconductor scaling requires more than shrinking individual transistors. At the DTCO Device Lab, we study how transistor architectures, process technologies, interconnects, and circuit design can evolve together. Our work spans device-level experiments and manufacturing-aware modeling through circuit and system evaluation, with a particular focus on dual-sided and three-dimensional integration.

### Research directions

Our five research directions connect fundamental device and process research with the practical requirements of integrated circuits.


<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {% for category in page.display_categories %}
  {% assign categorized_projects = site.projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->

{% assign sorted_projects = site.projects | sort: "importance" %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>

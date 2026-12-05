import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'webpage',
      title: 'SystemVerilog for RTL Modeling, Simulation, and Verification',
      author: [ { given: 'Keyi', family: 'Zhang' } ],
      genre: 'Tutorial',
      language: 'en',
      URL: 'https://systemverilog.dev/',
      accessed: { 'date-parts': [ [ 2026, 12, 5 ] ] },
      custom: {
        institution: 'Stanford University',
        URL: [
          { link: 'https://systemverilog.dev/images/cover.svg' }, // Author and affiliation.
        ],
        free_material: [
          { link: 'https://systemverilog.dev/1.html', display_text: 'Chapter 1 · Introduction', 'Content-Type': 'text/html' },
          { link: 'https://systemverilog.dev/2.html', display_text: 'Chapter 2 · Types, Operator, and Expressions', 'Content-Type': 'text/html' },
          { link: 'https://systemverilog.dev/3.html', display_text: 'Chapter 3 · Modules, Controls, and Interfaces', 'Content-Type': 'text/html' },
          { link: 'https://systemverilog.dev/4.html', display_text: 'Chapter 4 · Common Design Patterns/Practices', 'Content-Type': 'text/html' },
          { link: 'https://systemverilog.dev/5.html', display_text: 'Chapter 5 · Class and Object-Oriented Programming', 'Content-Type': 'text/html' },
          { link: 'https://systemverilog.dev/6.html', display_text: 'Chapter 6 · Simulation and Test Benches', 'Content-Type': 'text/html' },
          { link: 'https://systemverilog.dev/7.html', display_text: 'Chapter 7 · SystemVerilog Assertions (in progress)', 'Content-Type': 'text/html' },
          { link: 'https://systemverilog.dev/8.html', display_text: 'Chapter 8 · Coverage and Constrained Random (in progress)', 'Content-Type': 'text/html' },
          { link: 'https://systemverilog.dev/9.html', display_text: 'Chapter 9 · VPI and DPI', 'Content-Type': 'text/html' },
          { link: 'https://systemverilog.dev/10.html', display_text: 'Chapter 10 · Formal Verification (in progress)', 'Content-Type': 'text/html' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]

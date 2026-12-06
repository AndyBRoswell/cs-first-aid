import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'
import * as catalog from '@cs-first-aid/bibkit/catalog'

const e85 = {
  type: 'document',
  number: 'E85',
  language: 'en',
  URL: 'https://pages.hmc.edu/harris/class/e85/',
  accessed: { 'date-parts': [ [ 2026, 12, 5 ] ] },
  custom: {
    institution: 'Harvey Mudd College',
    lecturer: [ { given: 'David', family: 'Harris' } ],
  },
} satisfies types_data.Material

export const entries = [
  {
    id: [],
    material: {
      ...e85,
      title: 'Digital Design & Computer Architecture',
      author: [
        { given: 'Sarah', family: 'Harris' },
        { given: 'David', family: 'Harris' },
      ],
      genre: 'Lecture slides',
      section: 'Chapters 1–5',
      custom: {
        ...e85.custom,
        free_material: [
          { link: 'https://pages.hmc.edu/harris/class/e85/DDCArv_Ch1.pdf', display_text: 'Chapter 1 · From Zero to One', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/DDCArv_Ch2.pdf', display_text: 'Chapter 2 · Combinational Logic Design', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/DDCArv_Ch3.pdf', display_text: 'Chapter 3 · Sequential Logic Design', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/DDCArv_Ch4.pdf', display_text: 'Chapter 4 · Hardware Description Languages', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/DDCArv_Ch5.pdf', display_text: 'Chapter 5 · Digital Building Blocks', 'Content-Type': 'application/pdf' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
  {
    id: [],
    material: {
      ...e85,
      title: 'Digital Electronics & Computer Architecture',
      genre: 'Laboratory handouts',
      section: 'Labs 1–5',
      custom: {
        ...e85.custom,
        free_material: [
          { link: 'https://pages.hmc.edu/harris/class/e85/Lab1.pdf', display_text: 'Lab 1 · Electrical Characteristics of Logic Gates (PDF)', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/Lab2.pdf', display_text: 'Lab 2 · FPGA Tools and Combinational Logic Design (PDF)', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/Lab3.pdf', display_text: 'Lab 3 · Finite State Machine Design (PDF)', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/Lab4.pdf', display_text: 'Lab 4 · Behavioral Verilog FSM (PDF)', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/Lab5.pdf', display_text: 'Lab 5 · Music Keyboard (PDF)', 'Content-Type': 'application/pdf' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
  {
    id: [],
    material: {
      ...e85,
      title: 'Digital Design and Computer Engineering',
      genre: 'Problem sets',
      section: 'Problem Sets 1–6',
      custom: {
        ...e85.custom,
        free_material: [
          { link: 'https://pages.hmc.edu/harris/class/e85/ps1.pdf', display_text: 'Problem Set 1 (PDF)', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/ps2.pdf', display_text: 'Problem Set 2 (PDF)', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/ps3.pdf', display_text: 'Problem Set 3 (PDF)', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/ps4.pdf', display_text: 'Problem Set 4 (PDF)', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/ps5.pdf', display_text: 'Problem Set 5 (PDF)', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/ps6.pdf', display_text: 'Problem Set 6 (PDF)', 'Content-Type': 'application/pdf' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
  {
    id: [],
    material: {
      ...e85,
      title: 'Digital Design & Computer Architecture',
      author: [
        { given: 'Sarah', family: 'Harris' },
        { given: 'David', family: 'Harris' },
      ],
      genre: 'Lecture slides',
      section: 'Chapters 6–7, 9 and Appendix C',
      note: 'Chapter 8 (Memory Systems) is included in the textbook’s companion lecture slides ZIP (DDCArv_LectureSlides.zip).',
      custom: {
        ...e85.custom,
        free_material: [
          { link: 'https://pages.hmc.edu/harris/class/e85/DDCArv_Ch6.pdf', display_text: 'Chapter 6 · Architecture', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/DDCArv_Ch7.pdf', display_text: 'Chapter 7 · Microarchitecture', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/DDCArv_Ch9.pdf', display_text: 'Chapter 9 · Embedded Systems', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/DDCArv_AppC.pdf', display_text: 'Appendix C · C Programming', 'Content-Type': 'application/pdf' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
  {
    id: [],
    material: {
      ...e85,
      title: 'Digital Electronics & Computer Architecture',
      genre: 'Laboratory handouts',
      section: 'Labs 6–11',
      custom: {
        ...e85.custom,
        free_material: [
          { link: 'https://pages.hmc.edu/harris/class/e85/Lab6.pdf', display_text: 'Lab 6 · Linear Algebra in C on a Microcontroller', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/Lab7.pdf', display_text: 'Lab 7 · Simon', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/Lab8.pdf', display_text: 'Lab 8 · Digital Level', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/Lab9.pdf', display_text: 'Lab 9 · Airbag Trigger', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/Lab10.pdf', display_text: 'Lab 10 · Multicycle Controller', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/Lab11.pdf', display_text: 'Lab 11 · Multicycle Processor', 'Content-Type': 'application/pdf' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
  {
    id: [],
    material: {
      ...e85,
      title: 'Digital Design and Computer Engineering',
      genre: 'Problem sets',
      section: 'Problem Sets 7–10',
      custom: {
        ...e85.custom,
        free_material: [
          { link: 'https://pages.hmc.edu/harris/class/e85/ps7.pdf', display_text: 'Problem Set 7 (PDF)', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/ps8.pdf', display_text: 'Problem Set 8 (PDF)', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/ps9.pdf', display_text: 'Problem Set 9 (PDF)', 'Content-Type': 'application/pdf' },
          { link: 'https://pages.hmc.edu/harris/class/e85/ps10.pdf', display_text: 'Problem Set 10 (PDF)', 'Content-Type': 'application/pdf' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]

export function resolve_relations(): void {
  const textbooks = catalog.filter(
    item => item.type === 'book' && item.title === 'Digital Design and Computer Architecture, RISC-V Edition' && item.author?.[0]?.family === 'Harris',
    { count: 1 }
  )

  for (const entry of entries) {
    const material: types_data.Material = entry.material
    material.custom!.companion_to = textbooks
  }
}

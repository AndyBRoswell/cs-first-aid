import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Fundamentals of Applied Electromagnetics',
      author: [ { given: 'Fawwaz T.', family: 'Ulaby' }, { given: 'Umberto', family: 'Ravaioli' } ],
      edition: 8,
      medium: 'Paperback',
      publisher: 'Pearson',
      issued: { 'date-parts': [ [ 2022, 3, 21 ] ] },
      ISBN: '9781292436739',
      'number-of-pages': 'xxii + 503',
      language: 'en',
      URL: 'https://www.pearson.com/en-gb/subject-catalog/p/fundamentals-of-applied-electromagnetics-global-edition/P200000007252/9781292436739',
      accessed: { 'date-parts': [ [ 2026, 9, 29 ] ] },
      custom: {
        edition: 'Global Edition',
        URL: [ { link: 'https://libkoha.alfaisal.edu/cgi-bin/koha/opac-detail.pl?biblionumber=602510', display_text: 'مكتبة جامعة الفيصل' } ],
        free_material: {
          'Technology Briefs': [
            { link: 'https://em8e.eecs.umich.edu/pdf/ulaby_techbriefs.html', display_text: 'Technology Briefs index', 'Content-Type': 'text/html' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb1.pdf', display_text: 'LED Lighting', 'Content-Type': 'application/pdf' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb2.pdf', display_text: 'Solar Cells', 'Content-Type': 'application/pdf' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb3.pdf', display_text: 'Microwave Ovens', 'Content-Type': 'application/pdf' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb4.pdf', display_text: 'EM Cancer Zappers', 'Content-Type': 'application/pdf' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb5.pdf', display_text: 'Global Positioning System', 'Content-Type': 'application/pdf' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb6.pdf', display_text: 'X-Ray Computed Tomography', 'Content-Type': 'application/pdf' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb7.pdf', display_text: 'Resistive Sensors', 'Content-Type': 'application/pdf' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb8.pdf', display_text: 'Supercapacitors as Batteries', 'Content-Type': 'application/pdf' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb9.pdf', display_text: 'Capacitive Sensors', 'Content-Type': 'application/pdf' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb10.pdf', display_text: 'Electromagnets', 'Content-Type': 'application/pdf' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb11.pdf', display_text: 'Inductive Sensors', 'Content-Type': 'application/pdf' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb12.pdf', display_text: 'EMF Sensors', 'Content-Type': 'application/pdf' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb13.pdf', display_text: 'RFID Systems', 'Content-Type': 'application/pdf' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb14.pdf', display_text: 'Liquid Crystal Display (LCD)', 'Content-Type': 'application/pdf' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb15.pdf', display_text: 'Lasers', 'Content-Type': 'application/pdf' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb16.pdf', display_text: 'Bar-Code Readers', 'Content-Type': 'application/pdf' },
            { link: 'https://em8e.eecs.umich.edu/pdf/tb17.pdf', display_text: 'Health Risks of EM Fields', 'Content-Type': 'application/pdf' },
          ],
        },
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]

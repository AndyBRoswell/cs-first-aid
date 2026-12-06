import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

const course_url = 'https://courses.cs.washington.edu/courses/cse371/26sp/'

const lectures = [
  [ '01', 'SystemVerilog Review & Tips', 'Verilog' ],
  [ '02', 'Finite State Machines', 'FSM' ],
  [ '03', 'Memory I', 'Memory-I' ],
  [ '04', 'Memory II', 'Memory-II' ],
  [ '05', 'Algorithmic State Machines', 'ASM' ],
  [ '06', 'Algorithmic State Machines and Datapath I', 'ASMD-I' ],
  [ '07', 'Algorithmic State Machines and Datapath II', 'ASMD-II' ],
  [ '08', 'Algorithmic State Machines and Datapath III', 'ASMD-III' ],
  [ '09', 'Algorithms to Hardware I', 'AlgoHW-I' ],
  [ '10', 'Algorithms to Hardware II', 'AlgoHW-II' ],
  [ '11', 'Static Timing Analysis', 'Timing' ],
  [ '12', 'Pipelining', 'Pipelining' ],
  [ '13', 'Clock Domain Crossing', 'CDC', 'CDC-uninked' ],
  [ '14', 'Communication', 'Communication' ],
  [ '15', 'Advanced Testing I', 'Testing-I' ],
  [ '16', 'Advanced Testing II', 'Testing-II' ],
  [ '17', 'Lab 6 Proposal Workshop', 'Workshop' ],
  [ '18', 'Course Wrap-Up', 'Wrapup' ],
] as const

const lecture_code = [
  [ '01', [ 'DE1_SoC.sv.html', 'DE1_SoC_tb.sv.html', 'clock_divider.sv.html', 'run_threeOnes.do.html', 'threeOnes.sv.html', 'threeOnes_tb.sv.html' ] ],
  [ '02', [ 'extender.sv.html', 'extender_tb.sv.html', 'fsm.sv.html', 'fsm_tb.sv.html', 'my_latch.sv.html' ] ],
  [ '03', [ 'ROM_case.sv.html', 'ROM_file.sv.html', 'ROM_tb.sv.html', 'seg7decode.txt' ] ],
  [ '04', [ 'RAM_single.sv.html', 'RAM_single_tb.sv.html', 'ramdata.txt' ] ],
  [ '06', [ 'controller.sv.html', 'datapath.sv.html', 'top_level.sv.html', 'top_level_tb.sv.html' ] ],
  [ '07', [ 'mult.sv.html', 'mult_control.sv.html', 'mult_datapath.sv.html', 'mult_tb.sv.html' ] ],
  [ '10', [
    'isPrime.sv.html', 'isPrime_control.sv.html', 'isPrime_datapath.sv.html', 'isPrime_live.sv.html',
    'isPrime_live_c.sv.html', 'isPrime_live_d.sv.html', 'isPrime_live_tb.sv.html', 'isPrime_tb.sv.html',
    'isPrime_wave.do.html', 'run_isPrime.do.html',
  ] ],
  [ '15', [ 'MemTrans.php', 'vending.php' ] ],
  [ '16', [ 'assertion_tb.php' ] ],
  [ '17', [ 'MemRead.php' ] ],
] as const

const quiz_numbers = [ 1, 2, 3, 4, 5 ]

export const entries = [
  {
    id: [],
    material: {
      type: 'document',
      title: 'Design of Digital Systems',
      genre: 'Course materials',
      number: 'EE/CSE 371',
      issued: { 'date-parts': [ [ 2026 ] ], season: 1 },
      version: 'Spring 2026',
      language: 'en',
      URL: course_url,
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        institution: 'University of Washington',
        lecturer: [ { given: 'Justin', family: 'Hsia' } ],
        free_material: {
          'Course information': [
            { link: `${course_url}schedule.html`, display_text: 'Course Schedule', 'Content-Type': 'text/html' },
            { link: `${course_url}syllabus.html`, display_text: 'Syllabus', 'Content-Type': 'text/html' },
          ],
          'Lecture slides (Clean)': lectures.map(([ number, title, stem, clean_stem = stem ]) => ({
            link: `${course_url}lectures/${number}/EECSE371-Sp26-${number}-${clean_stem}.pdf`,
            display_text: `L${number} · ${title}`,
            'Content-Type': 'application/pdf',
          })),
          'Lecture slides (Inked)': lectures.map(([ number, title, stem ]) => ({
            link: `${course_url}lectures/${number}/EECSE371-Sp26-${number}-${stem}_ink.pdf`,
            display_text: `L${number} · ${title}`,
            'Content-Type': 'application/pdf',
          })),
          'Lecture code examples': lecture_code.flatMap(([ number, files ]) => files.map(file => ({
            link: `${course_url}lectures/${number}/code/${file}`,
            display_text: `L${number} · ${file.replace(/\.(html|php)$/, '')}`,
            'Content-Type': file.endsWith('.txt') ? 'text/plain' : 'text/html',
          }))),
          'Lab handouts': [
            { link: `${course_url}labs/lab1.html`, display_text: 'Lab 1 · Parking Lot Occupancy Counter', 'Content-Type': 'text/html' },
            { link: `${course_url}labs/lab2.html`, display_text: 'Lab 2 · Memory Blocks', 'Content-Type': 'text/html' },
            { link: `${course_url}labs/lab3.html`, display_text: 'Lab 3 · Digital Signal Processing', 'Content-Type': 'text/html' },
            { link: `${course_url}labs/lab4.html`, display_text: 'Lab 4 · Implementing Algorithms in Hardware', 'Content-Type': 'text/html' },
            { link: `${course_url}labs/lab5.html`, display_text: 'Lab 5 · Display Interface', 'Content-Type': 'text/html' },
            { link: `${course_url}labs/lab6.html#proposal`, display_text: 'Lab 6 · Project Proposal', 'Content-Type': 'text/html' },
            { link: `${course_url}labs/lab6.html`, display_text: 'Lab 6 · Choose Your Own Project!', 'Content-Type': 'text/html' },
          ],
          'Lab guides and examples': [
            { link: `${course_url}labs/Lab_Report_Example.pdf`, display_text: 'Lab Report Example', 'Content-Type': 'application/pdf' },
            { link: `${course_url}labsland/labsland_gpio_guide.html`, display_text: 'LabsLand Breadboard GPIO Guide', 'Content-Type': 'text/html' },
            { link: `${course_url}labsland/labsland_audio_guide.html`, display_text: 'LabsLand Audio Interface Guide', 'Content-Type': 'text/html' },
            { link: `${course_url}labs/3/python_note_gen.html`, display_text: 'Python Note Data Generating Script Tutorial', 'Content-Type': 'text/html' },
            { link: `${course_url}labs/6/python_img_conv.html`, display_text: 'Python Image Conversion Script Tutorial', 'Content-Type': 'text/html' },
            { link: `${course_url}labsland/labsland_joystick.html`, display_text: 'LabsLand Joystick Tutorial', 'Content-Type': 'text/html' },
            { link: `${course_url}labsland/labsland_n8.html`, display_text: 'LabsLand N8 Controller Tutorial', 'Content-Type': 'text/html' },
            { link: `${course_url}labs/6/vga_driver_tutorial.html`, display_text: 'New VGA Driver Tutorial', 'Content-Type': 'text/html' },
          ],
          'Homework': [
            { link: `${course_url}requirements.html`, display_text: 'Assignment Requirements', 'Content-Type': 'text/html' },
            { link: `${course_url}hw/hw1.html`, display_text: 'HW1 · FSM and SystemVerilog Review', 'Content-Type': 'text/html' },
            { link: `${course_url}hw/hw2.html`, display_text: 'HW2 · Memories', 'Content-Type': 'text/html' },
            { link: `${course_url}hw/hw3.html`, display_text: 'HW3 · Buffers and ASM', 'Content-Type': 'text/html' },
            { link: `${course_url}hw/hw4.html`, display_text: 'HW4 · Algorithmic State Machines with Datapath', 'Content-Type': 'text/html' },
            { link: `${course_url}hw/hw5.html`, display_text: 'HW5 · Static Timing Analysis and Pipelining', 'Content-Type': 'text/html' },
            { link: `${course_url}hw/hw6.html`, display_text: 'HW6 · Assertions, Classes, and Randomization', 'Content-Type': 'text/html' },
          ],
          'Quizzes': [
            { link: `${course_url}quizzes.html`, display_text: 'Quiz Topics and Archive', 'Content-Type': 'text/html' },
            ...quiz_numbers.flatMap(number => [
              {
                link: new URL(`../quiz_bank/quiz${number}/EECSE371-Sp26-Quiz${number}.pdf`, course_url).href,
                display_text: `Quiz ${number}`,
                'Content-Type': 'application/pdf',
              },
              {
                link: new URL(`../quiz_bank/quiz${number}/EECSE371-Sp26-Quiz${number}-soln.pdf`, course_url).href,
                display_text: `Quiz ${number} · Solutions`,
                'Content-Type': 'application/pdf',
              },
            ]),
          ],
        },
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]

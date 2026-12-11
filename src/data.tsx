// All the content of the page. To add a brick to the wall, give an entry a
// `brick`; the wall is built from these, never by hand.
import type { ReactNode } from 'react';

export type Kind = 'paper' | 'thesis' | 'software';

export interface Ref { href: string; label: string }
export interface Picture { src: string; still?: string; onWhite?: boolean }
export interface Media { light: Picture; dark: Picture; width: number; height: number; alt: string }
export interface Authors {
  names: string[];
  me: number;          // index of my name, shown in bold
  short?: boolean;     // show "First, …, Me, …" with the full list in a popover
}
export interface Brick {
  kind: Kind;
  date: string;        // YYYY-MM, for order
  short: string;       // label on the brick
  line: string;        // one line for the preview card
}
export interface Entry {
  id: string;
  when: string;
  title: string;
  lang?: string;
  org?: ReactNode;
  desc?: ReactNode;
  authors?: Authors;
  meta?: ReactNode;
  tech?: string[];     // the three technologies used most
  via?: string;        // a paper takes its technologies from this entry
  refs?: Ref[];
  media?: Media;
  brick?: Brick;
}
export interface Section { id: string; heading: string; col: string; entries: Entry[] }

export const LINKEDIN = 'https://www.linkedin.com/in/orlando-mota-0360a5209/';
export const GITHUB = 'https://github.com/orlandomotapires';
export const CV = 'assets/pdf/CV-OrlandoMota.pdf';
export const LATTES = 'https://lattes.cnpq.br/3947473564013190';

export const skills: { label: string; items: string[] }[] = [
  { label: 'Languages', items: ['Portuguese (native)', 'English (C1)', 'German (B2)'] },
  { label: 'Programming', items: ['Python', 'C++', 'CUDA', 'DPC++ / SYCL', 'TypeScript', 'Qiskit', 'PennyLane'] },
  { label: 'Quantum', items: ['QAOA', 'quantum annealing', 'D-Wave', 'QLM'] },
  { label: 'Tools', items: ['Git', 'Docker', 'Linux'] },
];

export const why =
  'I’m passionate about computing, physics and understanding the mysteries of the universe. I hope that one day I’ll contribute my own brick to the monumental wall of knowledge that humanity has been building since ancient times.';

const img = (name: string) => `assets/img/projects/${name}`;

export const featured: Entry[] = [
  {
    id: 'thesis',
    when: '2026',
    title: 'Hybrid Quantum-Classical Graph Partitioning Algorithm for Domain Decomposition',
    org: 'Bachelor’s thesis, Universidade Senai Cimatec. Supervised by MSc. Stefan Schröder and Dr. Anderson Buarque.',
    desc: 'A method and implementation for partitioning simulation domains with a hybrid quantum–classical algorithm, applied to manufacturing simulations at Fraunhofer IPT.',
    tech: ['PennyLane', 'D-Wave Ocean', 'METIS'],
    refs: [
      { href: 'assets/pdf/Hybrid_Quantum_Classical_Graph_Partitioning_Algorithm_for_Domain_Decomposition.pdf', label: 'Thesis (PDF, 4.6 MB)' },
      { href: '#hdd-studio', label: 'The software: HDD Studio' },
    ],
    media: {
      light: { src: img('hdd-reordering.webp'), onWhite: true },
      dark: { src: img('hdd-reordering-dark.webp') },
      width: 1320,
      height: 616,
      alt: 'A sparse matrix before and after reordering: scattered nonzeros become six coloured diagonal blocks, one per part.',
    },
    brick: { kind: 'thesis', date: '2026-08', short: 'Thesis: quantum partitioning', line: 'Partitioning simulation domains with a hybrid quantum–classical algorithm.' },
  },
  {
    id: 'hdd-studio',
    when: '2025 – 2026',
    title: 'HDD Studio',
    org: 'Hybrid domain decomposition, the software behind my thesis',
    desc: 'A desktop app and command-line tool that reorders any square sparse matrix into diagonal blocks, by partitioning its graph with METIS, quantum annealing or QAOA, locally or on D-Wave and QLM quantum hardware.',
    tech: ['Python', 'PySide6 (Qt)', 'NetworkX'],
    refs: [{ href: 'https://github.com/orlandomotapires/hybrid_domain_decomposition', label: 'Code on GitHub' }],
    media: {
      light: { src: img('hdd-studio-demo.webp'), still: img('hdd-studio.webp') },
      dark: { src: img('hdd-studio-demo-dark.webp'), still: img('hdd-studio-dark.webp') },
      width: 1040,
      height: 650,
      alt: 'Recording of HDD Studio: a simulation runs, its log streams in the console, and the reordered matrix and locality curve open; then the coarsening settings are changed and the per-level preview updates.',
    },
    brick: { kind: 'software', date: '2025-10', short: 'HDD Studio', line: 'Reorders sparse matrices into diagonal blocks with METIS, quantum annealing or QAOA.' },
  },
  {
    id: 'ket-lab',
    when: '2026',
    title: 'Ket Lab',
    org: 'A quantum computing course that runs in the browser',
    desc: 'Write Qiskit or PennyLane code and watch the quantum state change line by line. 53 lessons in 7 tracks take you from a single qubit to quantum annealing, with nothing to install.',
    tech: ['React + TypeScript', 'Qiskit', 'PennyLane'],
    refs: [
      { href: 'https://orlandomotapires.github.io/ket-lab/', label: 'Open Ket Lab' },
      { href: 'https://github.com/orlandomotapires/ket-lab', label: 'Code on GitHub' },
    ],
    media: {
      light: { src: img('ketlab-demo-light.webp'), still: img('ketlab-light.webp') },
      dark: { src: img('ketlab-demo-dark.webp'), still: img('ketlab-dark.webp') },
      width: 1200,
      height: 750,
      alt: 'Recording of a Ket Lab lesson: typing qc.h(0) and qc.cx(0, 1) draws the circuit and moves the state to the Bell state; Check confirms it with a fidelity of 100%.',
    },
    brick: { kind: 'software', date: '2026-11', short: 'Ket Lab', line: 'A quantum computing course in the browser: 53 lessons in 7 tracks.' },
  },
];

// Source order is the order on phones; the CSS places the columns on wider screens.
export const sections: Section[] = [
  {
    id: 'education',
    heading: 'Education',
    col: 'col-edu',
    entries: [
      {
        id: 'degree',
        when: '2021 – 2026',
        title: 'Bachelor’s in Computer Engineering',
        org: <>Universidade Senai Cimatec, Salvador. <span className="nowrap">GPA 8.58 / 10</span>.</>,
      },
      { id: 'rwth', when: '2024 – 2026', title: 'Exchange student', org: 'RWTH Aachen University, Germany' },
      {
        id: 'juelich',
        when: '2025',
        title: 'JUNIQ-EPIQ Summer School on Quantum Computing',
        org: 'Jülich Supercomputing Centre, Germany',
        desc: 'Solved max-cut and travelling salesman problems on gate-based quantum devices and quantum annealers.',
        refs: [{ href: 'assets/pdf/Teilnahmebest%C3%A4tigung%20Mota%20Pires.pdf', label: 'Certificate (PDF)' }],
      },
      // Hidden for now: High school diploma, Colégio Cândido Portinari, Salvador, 2014 – 2020.
    ],
  },
  {
    id: 'research',
    heading: 'Research',
    col: 'col-a',
    entries: [
      {
        id: 'fraunhofer',
        when: '2025 – 2026',
        title: 'Student assistant',
        org: 'Fraunhofer Institute for Production Technology IPT, Aachen',
        desc: <>Applied the Quantum Approximate Optimization Algorithm and quantum annealing to graph partitioning, to make high-precision cutting simulations faster and more accurate. This work became my <a href="#thesis">bachelor’s thesis</a> and the <a href="#hdd-studio">HDD Studio</a> software.</>,
      },
      {
        id: 'qii',
        when: '2024',
        title: 'Research assistant',
        org: 'Quantum Industrial Innovation, Senai Cimatec, Salvador',
        desc: <>Built the pipeline for the <a href="#p-fbiot">Facial Biosignals Time-Series Dataset (FBioT)</a>, which tracks facial feature movements for emotion recognition.</>,
      },
      {
        id: 'eeg',
        when: '2024',
        title: 'Research assistant',
        org: 'Senai Cimatec, Salvador',
        desc: 'Modelled EEG time series with Detrended Fluctuation Analysis to identify the pre-ictal (pre-seizure) state in patients with epilepsy.',
        tech: ['Python', 'NumPy + pandas', 'Origin'],
        refs: [
          { href: '#p-enmc', label: 'Paper (ENMC 2025)' },
          { href: 'https://github.com/orlandomotapires/Seizures-analysis', label: 'Code on GitHub' },
        ],
      },
      {
        id: 'hpc-center',
        when: '2022 – 2023',
        title: 'Research assistant',
        org: 'Senai Cimatec HPC Center, Salvador',
        desc: 'Tuned a CPU-based stencil computation with Data Parallel C++ (DPC++) on several devices, and co-wrote introductory Python notebooks on neural networks.',
        tech: ['DPC++ / SYCL', 'C++', 'Intel DevCloud'],
        refs: [
          { href: '#p-jbth-dpcpp', label: 'Paper (JBTH 2023)' },
          { href: 'https://github.com/muriloboratto/AI-university-assignments', label: 'Notebooks on GitHub' },
        ],
      },
      {
        id: 'cuda-hackathon',
        when: '2023',
        title: 'HPC hackathon: Laplacian filter in CUDA',
        org: 'Fundamentals of Parallel Programming course, Senai Cimatec, Salvador',
        desc: 'Wrote the CUDA kernels for one and two GPUs. On a 46340 × 46340 input, the GPU version ran 19.68× faster than the sequential code.',
        tech: ['CUDA', 'NCCL', 'C'],
        refs: [{ href: 'https://github.com/orlandomotapires/hackaton_fpp', label: 'Code on GitHub' }],
      },
    ],
  },
  {
    id: 'publications',
    heading: 'Publications',
    col: 'col-b',
    entries: [
      {
        id: 'p-enmc',
        when: '2025',
        title: 'Modeling Ictal Sentences Characterized by the Occurrence of Seizures in a Setting of Neurological Disorder',
        authors: { names: ['Orlando Mota Pires', 'Adrian Widmer', 'Florêncio Mendes Oliveira Filho'], me: 0 },
        meta: 'XXVIII Encontro Nacional de Modelagem Computacional (ENMC)',
        via: 'eeg',
        refs: [{ href: 'assets/pdf/MISCOSSND.pdf', label: 'PDF' }],
        brick: { kind: 'paper', date: '2025-10', short: 'Seizure phases in EEG', line: 'XXVIII Encontro Nacional de Modelagem Computacional (ENMC)' },
      },
      {
        id: 'p-fbiot',
        when: '2024',
        title: 'Facial Biosignals Time–Series Dataset (FBioT): A Visual–Temporal Facial Expression Recognition (VT-FER) Approach',
        authors: {
          names: ['João Marcelo Silva Souza', 'Caroline da Silva Morais Alves', 'Jés de Jesus Fiais Cerqueira', 'Wagner Luiz Alves de Oliveira', 'Orlando Mota Pires', 'Naiara Silva Bonfim dos Santos', 'Andre Brasil Vieira Wyzykowski', 'Oberdan Rocha Pinheiro', 'Daniel Gomes de Almeida Filho', 'Marcelo Oliveira da Silva', 'Josiane Dantas Viana Barbosa'],
          me: 4,
          short: true,
        },
        meta: 'Electronics 13(24), 4867',
        via: 'qii',
        refs: [{ href: 'https://doi.org/10.3390/electronics13244867', label: 'doi:10.3390/electronics13244867' }],
        brick: { kind: 'paper', date: '2024-12', short: 'FBioT facial biosignals dataset', line: 'Electronics 13(24), 4867' },
      },
      {
        id: 'p-cba',
        when: '2024',
        title: 'Protótipo de Correlação de Eventos de Leitura Labial com Medidas Temporais e Legendas',
        lang: 'pt-BR',
        authors: {
          names: ['Orlando Mota Pires', 'João Marcelo Silva Souza', 'Caroline da Silva M. Alves', 'Jés de Jesus F. Cerqueira', 'Wagner Luiz A. de Oliveira'],
          me: 0,
          short: true,
        },
        meta: 'XXV Congresso Brasileiro de Automática (CBA)',
        brick: { kind: 'paper', date: '2024-10', short: 'Lip-reading event timing', line: 'XXV Congresso Brasileiro de Automática (CBA)' },
      },
      {
        id: 'p-jbth-dpcpp',
        when: '2023',
        title: 'Tuning a CPU-Based Stencil Computation in a DPC++ Multi-Device Environment',
        authors: {
          names: ['Tiago Conceição Oliveira', 'Murilo Boratto', 'Antônio Horácio Rodrigues', 'Orlando Mota Pires', 'Leonardo Rodrigues Soares'],
          me: 3,
          short: true,
        },
        meta: <>Journal of Bioengineering, Technologies and Health 6(Suppl. 1), <span className="nowrap">24–30</span></>,
        via: 'hpc-center',
        refs: [{ href: 'https://doi.org/10.34178/jbth.v6iSuppl1.269', label: 'doi:10.34178/jbth.v6iSuppl1.269' }],
        brick: { kind: 'paper', date: '2023-02', short: 'DPC++ stencil tuning', line: 'Journal of Bioengineering, Technologies and Health' },
      },
      {
        id: 'p-wscad',
        when: '2022',
        title: 'OneAPI: an Approach for Developer-Centered Heterogeneous Computing',
        authors: { names: ['T. Conceição', 'A. H. Rodrigues', 'O. Pires', 'L. Soares'], me: 2, short: true },
        meta: 'WSCAD 2022',
        via: 'hpc-center',
        brick: { kind: 'paper', date: '2022-10', short: 'Developer-centered oneAPI', line: 'WSCAD 2022' },
      },
      {
        id: 'p-jbth-eco',
        when: '2019',
        title: 'Statistical Study of Eco-Efficiency in Compact and Average Cars (Chevrolet, Ford, VW, Fiat, Renault) in Brazil Based on the Metro Table in 2019',
        authors: { names: ['A. Wenceslau', 'A. Widmer', 'G. Dunkel', 'J. Samuel', 'O. Pires', 'A. Nascimento'], me: 4, short: true },
        meta: 'Journal of Bioengineering, Technologies and Health',
        brick: { kind: 'paper', date: '2019-06', short: 'Eco-efficiency of compact cars', line: 'Journal of Bioengineering, Technologies and Health' },
      },
    ],
  },
  {
    id: 'teaching',
    heading: 'Teaching and community',
    col: 'col-c',
    entries: [
      {
        id: 'programming-club',
        when: '2021 – 2024',
        title: 'Co-founder, Programming Club',
        org: 'Senai Cimatec, Salvador',
        desc: 'Taught algorithms and programming logic to engineering students, organised competitive programming marathons such as OBI and SBC, and ran the student initiative.',
      },
      {
        id: 'intel-ambassador',
        when: '2023',
        title: 'Intel Student Ambassador',
        org: 'Senai Cimatec, Salvador',
        desc: 'Ran workshops on Intel oneAPI for students at the university.',
        refs: [{ href: 'https://devmesh.intel.com/users/orlando-mota', label: 'Intel DevMesh profile' }],
      },
      {
        id: 'teaching-assistant',
        when: '2022',
        title: 'Teaching assistant, Algorithms and Computational Thinking',
        org: 'Senai Cimatec, Salvador',
        desc: 'Graded assignments and exams, and taught extra classes.',
      },
    ],
  },
];

export const allEntries: Entry[] = [...featured, ...sections.flatMap((s) => s.entries)];
const byId = new Map(allEntries.map((e) => [e.id, e]));

/** The technologies of an entry, including those of the work a paper came from. */
function techOf(entry: Entry): string[] {
  const own = entry.tech ?? [];
  const inherited = entry.via ? byId.get(entry.via)?.tech ?? [] : [];
  return [...own, ...inherited];
}

/** True if the entry uses the technology: a whole tag, or one side of "A + B". */
export function usesTech(entry: Entry, tech: string): boolean {
  return techOf(entry).some((t) => t === tech || t.split(' + ').includes(tech));
}

export function countUsing(tech: string): number {
  return allEntries.filter((e) => usesTech(e, tech)).length;
}

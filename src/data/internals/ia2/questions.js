export const IA2_METADATA = {
  title: 'INTERNAL ASSESSMENT – II',
  subject: 'BCV755B – Conservation of Natural Resources',
  academicYear: '2026–27 (Odd Semester)',
  yearSemester: 'IV Year / VII Semester',
  date: '04-11-2026',
  dateLabel: '04 November 2026',
  duration: '1 Hour',
  maximumMarks: 25,
  instructions: 'Answer any three full questions.',
  scheme: 'VTU 2022 Scheme',
};

export const IA2_QUESTIONS = [
  { id: 'ia2-q1a', questionNo: 1, subquestion: 'a', module: 3, originalMarks: 5, sourceCoverage: 'SUPPORTED', sourceIds: ['module3'], topicTags: ['ESP', 'cyclone separator', 'baghouse', 'wet scrubber'], text: 'Explain the principle, working mechanism and applications of air-pollution-control equipment.' },
  { id: 'ia2-q2a', questionNo: 2, subquestion: 'a', module: 3, originalMarks: 5, sourceCoverage: 'SUPPORTED', sourceIds: ['module3'], topicTags: ['ozone depletion', 'CFC', 'Montreal Protocol'], text: 'What is ozone depletion? Explain its causes, effects and international measures for controlling ozone depletion.' },
  { id: 'ia2-q3a', questionNo: 3, subquestion: 'a', module: 4, originalMarks: 5, sourceCoverage: 'PARTIAL', sourceIds: ['module4'], topicTags: ['biodiversity', 'genetic diversity', 'species diversity', 'ecosystem diversity'], text: 'Define biodiversity and explain its three levels—genetic diversity, species diversity and ecosystem diversity. Discuss the ecological, economic, genetic, ethical and aesthetic values of biodiversity.' },
  { id: 'ia2-q3b', questionNo: 3, subquestion: 'b', module: 4, originalMarks: 5, sourceCoverage: 'SUPPORTED', sourceIds: ['module4'], topicTags: ['habitat destruction', 'pollution', 'overexploitation', 'invasive species', 'climate change'], text: 'Explain the major threats to biodiversity, including habitat destruction and fragmentation, pollution, overexploitation, invasive species and climate change. Suggest suitable measures for biodiversity conservation.' },
  { id: 'ia2-q4a', questionNo: 4, subquestion: 'a', module: 4, originalMarks: 5, sourceCoverage: 'PARTIAL', sourceIds: ['module4'], topicTags: ['in-situ', 'ex-situ', 'national parks', 'gene banks', 'cryopreservation'], text: 'Differentiate between in-situ and ex-situ conservation of biodiversity. Explain relevant methods and examples, including national parks, wildlife sanctuaries, biosphere reserves, zoos, botanical gardens, gene banks and cryopreservation.' },
  { id: 'ia2-q4b', questionNo: 4, subquestion: 'b', module: 4, originalMarks: 5, sourceCoverage: 'SUPPLEMENTARY', sourceIds: ['module4'], topicTags: ['carbon cycle', 'nitrogen cycle', 'oxygen cycle', 'phosphorus cycle', 'water cycle'], text: 'Explain the carbon, nitrogen, oxygen, phosphorus and water cycles with suitable diagrams. Discuss how biogeochemical cycles help maintain soil fertility, ecosystem productivity and ecological balance.' },
  { id: 'ia2-q5a', questionNo: 5, subquestion: 'a', module: 5, originalMarks: 5, sourceCoverage: 'SUPPORTED', sourceIds: ['module5'], topicTags: ['global warming', 'greenhouse effect', 'greenhouse gases', 'climate indicators'], text: 'Define global warming. Explain the greenhouse effect, major greenhouse gases and indicators of global warming.' },
  { id: 'ia2-q5b', questionNo: 5, subquestion: 'b', module: 5, originalMarks: 5, sourceCoverage: 'PARTIAL', sourceIds: ['module5'], topicTags: ['India', 'heatwaves', 'glaciers', 'sea level', 'monsoon'], text: 'Explain the major effects of global warming, with suitable examples from India.' },
  { id: 'ia2-q6a', questionNo: 6, subquestion: 'a', module: 5, originalMarks: 5, sourceCoverage: 'PARTIAL', sourceIds: ['module5'], topicTags: ['CBD', 'CITES', 'Ramsar', 'Paris Agreement', 'climate action'], text: 'Explain global efforts and international agreements for biodiversity conservation and climate action.' },
  { id: 'ia2-q6b', questionNo: 6, subquestion: 'b', module: 5, originalMarks: 5, sourceCoverage: 'PARTIAL', sourceIds: ['module5'], topicTags: ['EIA', 'screening', 'scoping', 'public consultation', 'appraisal'], text: 'Define Environmental Impact Assessment (EIA). Explain its objectives, need and major steps in India.' },
];

export const IA2_QUESTION_GROUPS = [1, 2, 3, 4, 5, 6].map((questionNo) => ({
  id: `ia2-q${questionNo}`,
  label: `Q${questionNo}`,
  alternativePair: Math.ceil(questionNo / 2),
  items: IA2_QUESTIONS.filter((question) => question.questionNo === questionNo).map((question) => ({
    id: question.id,
    label: `Q${question.questionNo} · ${question.subquestion}`,
    question: question.text,
    module: `Module ${question.module}`,
  })),
}));

export const IA2_OR_PAIRS = [[1, 2], [3, 4], [5, 6]];

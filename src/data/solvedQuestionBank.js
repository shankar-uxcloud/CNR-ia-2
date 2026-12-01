/**
 * BCV755B Studocu question-bank inventory.
 * Each source question is a separate record. Repeated topics are intentionally
 * retained as independent records with their own marks and exam references.
 */
const q = (module, number, question, marks, examRefs, answerKey) => ({
  id: `studocu-m${module}-q${String(number).padStart(2, '0')}`,
  module, number, question, marks, co: `CO${module}`, cognitiveLevel: 'L2',
  examRefs, sourcePages: module === 1 ? [1] : module === 2 ? [1, 2] : module === 3 || module === 4 ? [2] : [3],
  answerKey,
});

export const SOLVED_BANK_MODULES = [
  { id: 1, title: 'Land and Soil Resources', count: 16, accent: 'land' },
  { id: 2, title: 'Water Resources and Management', count: 16, accent: 'water' },
  { id: 3, title: 'Air Pollution and Mineral Resources', count: 13, accent: 'air' },
  { id: 4, title: 'Biodiversity and Ecosystems', count: 12, accent: 'life' },
  { id: 5, title: 'Global Warming and Environmental Impact Assessment', count: 13, accent: 'climate' },
];

export const SOLVED_BANK_QUESTIONS = [
  // MODULE 1 — LAND AND SOIL (16)
  q(1, 1, 'Explain about different types of natural resources with suitable examples. (MQP 2021)', 7, ['MQP 2021'], 'natural-resources'),
  q(1, 2, 'List the different types of land form? Explain in brief. (MQP 2021)', 7, ['MQP 2021'], 'landforms'),
  q(1, 3, 'Discuss the ecological and economic importance of soil as a natural resource. (MQP 2021)', 6, ['MQP 2021'], 'soil-importance'),
  q(1, 4, 'Describe the impact of soil degradation on food security. (MQP 2021)', 7, ['MQP 2021'], 'soil-degradation-food'),
  q(1, 5, 'Write a short note on Soil health. (MQP 2021)', 6, ['MQP 2021'], 'soil-health'),
  q(1, 6, 'List and explain the principles for sustainable land use planning (MQP 2021)', 7, ['MQP 2021'], 'sustainable-land-use'),
  q(1, 7, 'What is soil erosion ? Explain the causes of soil erosion (Aug 2022)', 8, ['Aug 2022'], 'soil-erosion'),
  q(1, 8, 'List the types of landforms. Explain . (Aug 2022)', 6, ['Aug 2022'], 'landforms'),
  q(1, 9, 'Discuss the impact of soil degradation on food security (Aug 2022)', 6, ['Aug 2022'], 'soil-degradation-food'),
  q(1, 10, 'Explain the difference types of land conservations. (Aug 2022)', 8, ['Aug 2022'], 'land-conservation'),
  q(1, 11, 'Explain the factors affecting soil degradation. (Aug 2022)', 8, ['Aug 2022'], 'soil-degradation-factors'),
  q(1, 12, 'Discuss the importance of soil as a resources (Aug 2022)', 4, ['Aug 2022'], 'soil-importance'),
  q(1, 13, 'Discuss the different types of landforms on the terrain. (June 2023)', 10, ['June 2023'], 'landforms'),
  q(1, 14, 'Explain the effects of land use changes on the environment. (Jun 2023)', 10, ['Jun 2023'], 'land-use-change'),
  q(1, 15, 'Write a note on ecological and economic importance of soil.(Jun 2023)', 8, ['Jun 2023'], 'soil-importance'),
  q(1, 16, 'Write a note on i) Soil conservation methods and ii) sustainable land use planning. (June 2023)', 12, ['June 2023'], 'soil-conservation-planning'),

  // MODULE 2 — WATER (16)
  q(2, 1, 'Discuss briefly about water deficit and water surplus basins of India. (MQP 2021)', 7, ['MQP 2021'], 'water-deficit-surplus'),
  q(2, 2, 'Illustrate on conjunctive use of ground water. (MQP 2021)', 7, ['MQP 2021'], 'conjunctive-water-use'),
  q(2, 3, 'Explain briefly about inter basin water transfers (MQP 2021)', 6, ['MQP 2021'], 'inter-basin-transfer'),
  q(2, 4, 'Illustrate on global water resource (MQP 2021)', 6, ['MQP 2021'], 'global-water-distribution'),
  q(2, 5, 'Describe briefly about water resource system planning (MQP 2021)', 6, ['MQP 2021'], 'water-system-planning'),
  q(2, 6, 'Explain briefly about the water usage means in agriculture sector (MQP 2021)', 8, ['MQP 2021'], 'agricultural-water-use'),
  q(2, 7, 'With the help of a diagram explain hydrological cycle (Aug 2022)', 6, ['Aug 2022'], 'hydrological-cycle'),
  q(2, 8, 'What is river linking explain the peninsular component of interlinking of rivers. (Aug 2022)', 6, ['Aug 2022'], 'peninsular-river-linking'),
  q(2, 9, 'Classify the ground water recharge techniques , explain (Aug 2022)', 8, ['Aug 2022'], 'groundwater-recharge'),
  q(2, 10, 'Briefly explain the reasons for degradation of water (Aug 2022)', 4, ['Aug 2022'], 'water-degradation'),
  q(2, 11, 'Discuss the benefits and issues involved in linking of rivers (Aug 2022)', 8, ['Aug 2022'], 'river-linking-benefits-issues'),
  q(2, 12, 'What is sea water ingress explain the measures taken to prevent saline water intrusion (Aug 2022)', 8, ['Aug 2022'], 'seawater-ingress'),
  q(2, 13, 'Describe the factors influencing resources system planning (Jun 2023)', 12, ['Jun 2023'], 'water-system-planning'),
  q(2, 14, 'Comment on global water distribution (Jun 2023)', 8, ['Jun 2023'], 'global-water-distribution'),
  q(2, 15, 'Describe the methods of groundwater recharging with suitable sketch (Jun 2023)', 12, ['Jun 2023'], 'groundwater-recharge'),
  q(2, 16, 'Explain the concept of sea water ingression (Jun 2023)', 8, ['Jun 2023'], 'seawater-ingress'),

  // MODULE 3 — AIR AND MINERAL RESOURCES (13)
  q(3, 1, 'Explain the effect of air pollution on human health. (MQP 2021)', 6, ['MQP 2021'], 'air-health'),
  q(3, 2, 'List and explain the national ambient air quality standards (MQP 2021)', 6, ['MQP 2021'], 'naaqs'),
  q(3, 3, 'Discuss on air quality index and its levels for health concerns. (MQP 2021) (Jun 2023)', 8, ['MQP 2021', 'Jun 2023'], 'aqi'),
  q(3, 4, 'What is ozone depletion and its impact on human health. (MQP 2021)', 7, ['MQP 2021'], 'ozone-depletion'),
  q(3, 5, 'Explain briefly about rock forming minerals such as quartz, mica, Feldspar and amphibole. (MQP 2021)', 7, ['MQP 2021'], 'rock-forming-minerals'),
  q(3, 6, 'Explain briefly about weathering due to physical and biogeochemical processes. (MQP 2021)', 6, ['MQP 2021'], 'weathering'),
  q(3, 7, 'Discuss air pollution. Explain primary and secondary air pollutants (Aug 2022) (Jun 2023)', 6, ['Aug 2022', 'Jun 2023'], 'air-pollution-classification'),
  q(3, 8, 'Explain with figures the methods of controlling air pollution by equipment (Aug 2022)', 8, ['Aug 2022'], 'air-control-equipment'),
  q(3, 9, 'With a neat diagram explain rock cycle (Aug 2022)', 6, ['Aug 2022'], 'rock-cycle'),
  q(3, 10, 'What is ozone depletion discuss the impact of ozone depletion (Aug 2022) (Jun 2023)', 8, ['Aug 2022', 'Jun 2023'], 'ozone-depletion'),
  q(3, 11, 'Discuss the measures to conserve mineral resources (Aug 2022)', 4, ['Aug 2022'], 'mineral-conservation'),
  q(3, 12, 'What is weathering explain the types of weathering (Aug 2022) (Jun 2023)', 8, ['Aug 2022', 'Jun 2023'], 'weathering'),
  q(3, 13, 'Discuss the sources and classification of air pollutants (Jun 2023)', 10, ['Jun 2023'], 'air-pollution-classification'),

  // MODULE 4 — BIODIVERSITY AND ECOSYSTEMS (12)
  q(4, 1, 'Explain the importance of bio-diversity. (MQP) (Aug 2022) (Jun 2023)', 7, ['MQP', 'Aug 2022', 'Jun 2023'], 'biodiversity-importance'),
  q(4, 2, 'Discuss about ecological restoration for conservation of bio-diversity. (MQP)(Aug 2022) (Jun 2023)', 7, ['MQP', 'Aug 2022', 'Jun 2023'], 'ecological-restoration'),
  q(4, 3, 'Figure out the various natural and anthropogenic agents which causes disturbance on climate. (MQP)', 6, ['MQP'], 'climate-disturbance'),
  q(4, 4, 'List and explain the various wild life sanctuaries in India.(MQP)', 7, ['MQP'], 'wildlife-sanctuaries'),
  q(4, 5, 'Illustrate the various drugs derived from biodiversity plants.(MQP)', 7, ['MQP'], 'medicinal-plants-drugs'),
  q(4, 6, 'Describe the zoological garden with respect to biodiversity.(MQP)', 6, ['MQP'], 'zoological-gardens'),
  q(4, 7, 'What is the need for conservation of wildlife explain the methods of conservation (Aug 2022)', 8, ['Aug 2022'], 'wildlife-conservation'),
  q(4, 8, 'Describe different components of ecosystem in brief (Aug 2022)(Jun 2023)', 10, ['Aug 2022', 'Jun 2023'], 'ecosystem-components'),
  q(4, 9, 'Enumerate the need of biodiversity conservation (Jun 2023)', 5, ['Jun 2023'], 'biodiversity-conservation-need'),
  q(4, 10, 'Add a note o threats to biodiversity (Jun 2023)', 5, ['Jun 2023'], 'biodiversity-threats'),
  q(4, 11, 'Discuss the following i) gene banks ii) ecological restoration iii) social forestry iv) lotic and lentic (MQP)(Aug 2022)(Jun 2023)', 10, ['MQP', 'Aug 2022', 'Jun 2023'], 'gene-banks-restoration-social-forestry'),
  q(4, 12, 'Explain oxygen cycle with a neat diagram (Aug 2022)', 6, ['Aug 2022'], 'oxygen-cycle'),

  // MODULE 5 — GLOBAL WARMING AND EIA (13)
  q(5, 1, 'Develop a flowchart of hydropower plant EIA environmental clearance under EIA notifications.(MQP)', 8, ['MQP'], 'hydropower-eia-clearance'),
  q(5, 2, 'Discuss briefly about global climate change-indicators.', 6, ['MQP'], 'climate-change-indicators'),
  q(5, 3, 'Describe the zoological garden with respect to biodiversity.', 6, ['MQP'], 'zoological-gardens'),
  q(5, 4, 'List and explain the various health impacts due to global warming.', 7, ['MQP'], 'global-warming-health'),
  q(5, 5, 'List and explain the projects needing environmental clearance under EIA', 7, ['MQP'], 'eia-project-categories'),
  q(5, 6, 'Explain the importance of EIA in implementing projects like thermal power plants', 6, ['MQP'], 'thermal-plant-eia'),
  q(5, 7, 'Define global warming discuss the effects', 6, ['Aug 2022', 'Jun 2023'], 'global-warming-effects'),
  q(5, 8, 'How does global climate change affect the biodiversity', 6, ['Aug 2022'], 'climate-biodiversity'),
  q(5, 9, 'What is the purpose of EIA explain the stages involved in EIA', 8, ['Aug 2022', 'Jun 2023'], 'eia-stages'),
  q(5, 10, 'Explain the causes of global warming', 4, ['Aug 2022'], 'global-warming-causes'),
  q(5, 11, 'Discuss the EI of any thermal power plant in India', 8, ['Aug 2022'], 'thermal-plant-impact'),
  q(5, 12, 'Explain environmental clearance list the project which require environmental clearance in India', 8, ['Aug 2022', 'Jun 2023'], 'environmental-clearance-projects'),
  q(5, 13, 'Explain the effects of global climatic change on biodiversity', 10, ['Jun 2023'], 'climate-biodiversity'),
];

export const SOLVED_BANK_TOTAL = SOLVED_BANK_QUESTIONS.length;
export const SOLVED_BANK_COUNTS = Object.fromEntries(SOLVED_BANK_MODULES.map((module) => [
  module.id, SOLVED_BANK_QUESTIONS.filter((item) => item.module === module.id).length,
]));

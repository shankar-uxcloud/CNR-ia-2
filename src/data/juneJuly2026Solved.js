/**
 * June/July 2026 BCV755B make-up examination — complete study solution.
 * The original wording and marks are stored once; all three views are rendered
 * from the same verified academic sections so switching modes cannot drop content.
 */
const section = (heading, points) => ({ heading, points });
const answer = (id, question, module, part, marks, wording, intro, sections, flow, source) => ({
  id, question, module, part, marks, wording, intro, sections, flow, source,
});
export const SOLVED_PAPER_META = {
  title: 'June/July 2026 Make-up Examination',
  subject: 'BCV755B — Conservation of Natural Resources',
  university: 'Visvesvaraya Technological University (VTU)',
  semester: 'Seventh Semester B.E./B.Tech.',
  scheme: 'VTU 2022 Scheme',
  duration: '3 Hours',
  marks: 100,
  instruction: 'Answer any FIVE full questions, choosing ONE full question from each module.',
};
export const SOLVED_PAPER_MODULES = [
  { id: 1, title: 'Land and Soil Resources', short: 'Land & Soil', questions: [1,2] },
  { id: 2, title: 'Water Resources', short: 'Water', questions: [3,4] },
  { id: 3, title: 'Air Pollution and Mineral Resources', short: 'Air Pollution', questions: [5,6] },
  { id: 4, title: 'Biodiversity and Ecosystems', short: 'Biodiversity', questions: [7,8] },
  { id: 5, title: 'Global Warming and Environmental Impact Assessment', short: 'Global Warming & EIA', questions: [9,10] },
];
export const SOLVED_PAPER_QUESTIONS = [
  { number: 1, module: 1, alternative: 'A', parts: ['q1a','q1b'] },
  { number: 2, module: 1, alternative: 'B', parts: ['q2a','q2b'] },
  { number: 3, module: 2, alternative: 'A', parts: ['q3a','q3b'] },
  { number: 4, module: 2, alternative: 'B', parts: ['q4a','q4b'] },
  { number: 5, module: 3, alternative: 'A', parts: ['q5a','q5b'] },
  { number: 6, module: 3, alternative: 'B', parts: ['q6a','q6b'] },
  { number: 7, module: 4, alternative: 'A', parts: ['q7a','q7b','q7c'] },
  { number: 8, module: 4, alternative: 'B', parts: ['q8a','q8b','q8c'] },
  { number: 9, module: 5, alternative: 'A', parts: ['q9a','q9b','q9c'] },
  { number: 10, module: 5, alternative: 'B', parts: ['q10a','q10b','q10c'] },
];
export const SOLVED_PAPER_ANSWERS = [
 answer('q1a','Q1(a)',1,'a',10,'Briefly explain the three major land forms and the need for its conservation.',
  'Landforms are the natural physical features of the Earth’s surface. The three major landforms are mountains, plateaus and plains. They are shaped by internal forces such as tectonic uplift and volcanism and external processes such as weathering, erosion and deposition.',
  [
   section('1. Mountains',[
    'Mountains are high-relief landforms rising prominently above surrounding areas, generally with steep slopes, peaks and deep valleys. They are formed by folding, faulting, volcanic activity or uplift.',
    'They influence rainfall, temperature and river-flow patterns; mountain forests and grasslands provide habitats, store carbon and protect watersheds.',
    'Conservation: protect native vegetation, regulate tourism and road construction, prevent slope cutting and quarrying, stabilize landslide-prone slopes and manage grazing.'
   ]),
   section('2. Plateaus',[
    'A plateau is an extensive elevated area with a comparatively level or gently rolling top and steeper margins. Plateaus may form through uplift, lava flows or long-term erosion.',
    'They may contain mineral deposits, grasslands, forests, rivers and agricultural areas; their escarpments and tablelands can be ecologically distinctive.',
    'Conservation: regulate mining, restore mined land, control soil erosion, protect catchment vegetation and plan settlements and transport routes according to terrain.'
   ]),
   section('3. Plains',[
    'Plains are broad areas of relatively low relief. Many are formed by river, wind, marine or glacial deposition; others develop through prolonged erosion.',
    'Fertile alluvial plains support agriculture, transport, industries and dense settlements, while wetlands and floodplains provide flood storage and biodiversity.',
    'Conservation: protect fertile soils from unplanned urbanisation, preserve floodplains and wetlands, maintain riparian buffers, control sand extraction and adopt watershed-based drainage.'
   ]),
   section('Need for landform conservation',[
    'It prevents erosion, landslides, desertification and loss of fertile topsoil; maintains habitats, landscape diversity and ecosystem services.',
    'It protects water infiltration, groundwater recharge, natural drainage and flood regulation; safeguards mineral, agricultural, cultural and recreational resources.',
    'Land capability assessment, zoning, environmental safeguards, vegetation restoration and community participation help match land use to its physical capacity.'
   ])
  ],['Internal and external Earth processes','Mountains: high relief and steep slopes','Plateaus: elevated, relatively level surfaces','Plains: broad areas of low relief','Conserve landforms, soil, water and habitats'],
  'BCV755B CNR module notes: land as a resource, landforms, landform conservation and sustainable land-use planning (existing June/July answer resource, PDF pp. 2–4 and 12–13).'),
 answer('q1b','Q1(b)',1,'b',10,'Discuss the economic and ecological importance of soil as a natural resource.',
  'Soil is a dynamic natural resource consisting of mineral particles, organic matter, water, air and living organisms. It supports terrestrial ecosystems and human economies by performing production, regulation, habitat and material-supply functions.',
  [
   section('Ecological importance',[
    'Plant growth and primary production: soil anchors roots and supplies water, oxygen and essential nutrients. Plant productivity forms the base of many terrestrial food webs.',
    'Nutrient cycling: bacteria, fungi and soil fauna decompose dead organisms and wastes, releasing nutrients such as nitrogen, phosphorus and sulphur for reuse by plants.',
    'Water regulation and purification: soil absorbs rainfall, stores moisture, filters percolating water and supports groundwater recharge. Infiltration and storage can reduce rapid runoff.',
    'Habitat and biodiversity: soil provides living space for microbes, earthworms, insects, nematodes and plant roots. These organisms improve aggregation, decomposition and nutrient availability.',
    'Carbon storage and climate regulation: soil organic matter stores carbon. Maintaining soil carbon helps regulate atmospheric carbon dioxide and supports stable soil structure.',
    'Erosion and environmental buffering: healthy soil cover and aggregates resist erosion and can retain or transform some pollutants before they reach water bodies.'
   ]),
   section('Economic importance',[
    'Agriculture and food security: fertile soil supports cereals, pulses, oilseeds, fruits, vegetables and fodder, forming the basis of crop and livestock production.',
    'Forestry and grazing: soil sustains timber, fuelwood, non-timber forest products, pasture and livestock-based livelihoods.',
    'Construction and raw materials: soil and associated earth materials provide clay, sand and other materials for bricks, tiles, pottery and construction, subject to sustainable extraction.',
    'Infrastructure support: soil properties such as bearing capacity, compressibility and drainage influence the design, stability and cost of roads, buildings, dams and foundations.',
    'Employment and rural livelihoods: farming, horticulture, forestry, fisheries in connected catchments and soil-related industries depend on productive land.',
    'Economic resilience: healthy soil improves water retention and nutrient supply, reducing avoidable input costs and helping farms withstand dry spells and heavy rainfall.'
   ]),
   section('Soil resource conservation',[
    'Maintain organic matter through compost, farmyard manure, crop residues and cover crops; use balanced nutrients based on soil testing.',
    'Prevent erosion and compaction through contour farming, terracing, vegetative barriers and controlled machinery movement.',
    'Manage irrigation and drainage to avoid waterlogging and salt accumulation; prevent industrial and hazardous-waste contamination.'
   ])
  ],['Soil: minerals + organic matter + water + air + organisms','Ecological functions: productivity, cycles, habitat, water and carbon','Economic functions: food, forestry, materials, infrastructure and jobs','Conserve soil health for long-term ecosystem and livelihood security'],
  'BCV755B Full Notes: soil health and ecological/economic importance of soil (PDF pp. 10–12).'),
 answer('q2a','Q2(a)',1,'a',10,'Explain why soil conservation is essential for sustainable development.',
  'Soil conservation is the planned protection and management of soil to prevent erosion, degradation and loss of fertility. It is essential to sustainable development because soil is a slowly renewable resource that supports food production, water regulation, biodiversity, livelihoods and infrastructure.',
  [
   section('Reasons for soil conservation',[
    'Food security: conservation retains fertile topsoil, organic matter and nutrients required for reliable crop production and supports the long-term productive capacity of agricultural land.',
    'Prevention of erosion: vegetation cover, contour cultivation and terracing reduce detachment and transport of soil by water and wind, limiting sedimentation of rivers and reservoirs.',
    'Maintenance of soil fertility: compost, green manure, crop rotation and balanced fertiliser use maintain nutrient availability and soil organic carbon.',
    'Water conservation: good soil structure improves infiltration and water-holding capacity, supports groundwater recharge and reduces runoff, flash flooding and drought stress.',
    'Biodiversity protection: healthy soils provide habitats for microbes, earthworms and other organisms that drive decomposition, nutrient cycling and soil formation.',
    'Climate regulation: soil organic matter stores carbon; avoiding degradation and restoring vegetation can help retain soil carbon and reduce emissions associated with land degradation.',
    'Livelihoods and poverty reduction: farmers, pastoralists and forest-dependent communities rely on productive land. Soil loss raises input costs and reduces income.',
    'Protection of infrastructure: controlling erosion reduces siltation in reservoirs, canals and drainage systems and protects roads, embankments and other structures.',
    'Intergenerational equity: soil forms slowly. Conserving it prevents current use from reducing the productive options available to future generations.',
    'Sustainable land management: matching land use to capability, watershed planning and community participation balance economic, social and environmental objectives.'
   ]),
   section('Major conservation measures',[
    'Agronomic: crop rotation, cover crops, strip cropping, mulching, conservation tillage and residue retention.',
    'Mechanical: contour bunds, terraces, check dams, gully plugs and graded channels designed for local slope and runoff.',
    'Biological: afforestation, agroforestry, grass strips, riparian buffers and controlled grazing.',
    'Management: soil testing, proper irrigation and drainage, land-capability classification, pollution prevention and monitoring.'
   ])
  ],['Soil conservation','Retains topsoil, fertility and organic matter','Improves infiltration and water storage','Protects biodiversity and carbon stocks','Supports food security, livelihoods and resilient development'],
  'BCV755B CNR module notes: need for soil conservation, soil degradation, soil health and sustainable land-use planning.'),
 answer('q2b','Q2(b)',1,'b',10,'Summarize the major effects of deforestation on land and soil.',
  'Deforestation is the large-scale removal of forest cover and conversion of forest land to other uses. Removal of tree canopy, litter and root networks disturbs the soil surface and changes land and water processes.',
  [
   section('Major effects on land and soil',[
    'Accelerated soil erosion: without canopy interception, ground vegetation and roots, raindrops strike bare soil and runoff carries away topsoil. Wind erosion also increases on exposed land.',
    'Loss of soil fertility: erosion removes organic-rich topsoil and nutrients. Reduced litter input and biomass decomposition further lower soil organic matter and nutrient recycling.',
    'Soil compaction and structural damage: logging machinery, repeated traffic and land clearing compress soil, reduce pore spaces and restrict root penetration, aeration and infiltration.',
    'Increased runoff and reduced infiltration: loss of forest litter and root channels reduces water entry and storage, producing faster surface runoff and higher peak flows.',
    'Landslides and slope instability: roots bind soil and vegetation intercepts rainfall. Their removal increases the susceptibility of steep slopes to shallow landslides and mass movement.',
    'Changes in soil moisture and local climate: reduced shade and evapotranspiration alter surface temperature and moisture conditions, affecting soil organisms and vegetation regeneration.',
    'Desertification and land degradation: in dry and fragile regions, continued tree removal, overgrazing and cultivation can expose land to wind erosion and progressive loss of productive capacity.',
    'Sedimentation of water bodies: eroded soil is deposited in streams, reservoirs and irrigation canals, reducing storage capacity and damaging aquatic habitats.',
    'Loss of soil biodiversity: reduced litter, root exudates and habitat complexity affect fungi, bacteria, earthworms and other organisms responsible for decomposition and nutrient cycling.',
    'Carbon release: clearing and burning vegetation releases stored carbon; disturbance can also reduce soil carbon stocks, contributing to greenhouse-gas emissions.'
   ]),
   section('Prevention and restoration',[
    'Avoid unnecessary clearing; protect natural forests and ecologically sensitive slopes and riparian zones.',
    'Use sustainable forestry, selective harvesting, planned extraction routes and prompt restoration of disturbed sites.',
    'Restore native vegetation, agroforestry and ground cover; control grazing and use contour measures on cultivated slopes.'
   ])
  ],['Forest removal','Loss of canopy, litter and root binding','More runoff + erosion + compaction','Topsoil, nutrients and soil organisms decline','Sedimentation, slope instability and land degradation','Prevent clearing and restore native cover'],
  'BCV755B CNR module notes: land degradation, deforestation, soil erosion, soil health and conservation.'),
 answer('q3a','Q3(a)',2,'a',10,'List and explain best management practices to prevent salt water intrusion.',
  'Saltwater intrusion is the movement of saline seawater into freshwater coastal aquifers. Because seawater is denser than freshwater, it commonly underlies the freshwater body. Excessive groundwater withdrawal lowers freshwater hydraulic head and can draw the saline interface landward or upward into wells.',
  [
   section('Best management practices',[
    'Regulate groundwater abstraction: establish sustainable pumping limits, licensing and seasonal controls; avoid concentrated high-capacity pumping close to the shoreline.',
    'Maintain freshwater hydraulic head: distribute wells farther inland where appropriate, reduce pumping during low-recharge periods and maintain a seaward freshwater gradient.',
    'Conjunctive use of surface water and groundwater: use treated surface water or reservoir supplies when available and reduce dependence on coastal aquifers during dry periods.',
    'Artificial groundwater recharge: use recharge ponds, percolation tanks, check dams, recharge shafts or injection wells only after hydrogeological and water-quality assessment.',
    'Rainwater harvesting: capture roof and surface runoff, direct suitable water to recharge structures and reduce local groundwater demand.',
    'Protect recharge zones: prevent paving and contamination of permeable areas; maintain wetlands and natural infiltration corridors where feasible.',
    'Improve irrigation efficiency: adopt drip or sprinkler irrigation, schedule irrigation according to crop demand and grow crops suited to local water availability.',
    'Reuse treated wastewater: use appropriately treated effluent for landscaping, industry or suitable agriculture, following quality requirements, to substitute freshwater demand.',
    'Create monitoring networks: regularly measure groundwater levels and electrical conductivity/chloride in observation wells to detect salinity movement early.',
    'Use subsurface barriers or freshwater injection only where justified: engineered cut-off barriers or managed aquifer recharge may control intrusion but require detailed design, maintenance and assessment of side effects.',
    'Control land-use and pollution: prevent saline wastewater disposal, protect coastal aquifers from chemical contamination and coordinate water management across the full aquifer.'
   ]),
   section('Monitoring and adaptive management',[
    'Prepare a coastal aquifer water budget using recharge, abstraction, groundwater flow and seasonal demand.',
    'Map the freshwater–saltwater interface and identify vulnerable wells; reduce or relocate abstraction when salinity indicators rise.',
    'Coordinate local authorities, water users and industries through enforceable allocation and reporting arrangements.'
   ])
  ],['Sea / saline water','Freshwater lens and seaward hydraulic gradient','Excess pumping lowers freshwater head','Saltwater interface advances inland / upward','Control abstraction + recharge + efficient use + monitoring'],
  'BCV755B CNR notes: seawater ingress, groundwater recharge and water-resource management. Mechanism and management practices are consistent with coastal-aquifer hydrogeology.'),
 answer('q3b','Q3(b)',2,'b',10,'Explain the interlinking of rivers. List out the advantages and issues involved in the interlinking of rivers.',
  'Interlinking of rivers is a proposed water-resource management approach in which selected rivers or river basins are connected through reservoirs, canals, tunnels and pumping systems to transfer water between basins. In India, the National River Linking Project is commonly discussed in terms of Himalayan and Peninsular components. Transfers are feasible only after basin-level hydrological, ecological, legal and social assessment.',
  [
   section('Concept and working',[
    'A river-link project identifies a donor basin with water considered available for transfer and a recipient basin facing seasonal or regional shortages.',
    'Storage reservoirs and diversion structures regulate flows; canals, tunnels or lift systems convey water to another basin or command area.',
    'The Himalayan component concerns links among Himalayan and adjoining river systems; the Peninsular component proposes selected east-flowing river links among Mahanadi, Godavari, Krishna, Pennar and Cauvery systems.',
    'A transfer plan must account for environmental flows, existing uses, drought sequences, sediment movement, downstream and delta requirements, and interstate agreements.'
   ]),
   section('Advantages',[
    'Potential irrigation support: transfers may supplement water supply to selected drought-prone agricultural areas and improve reliability where local alternatives are inadequate.',
    'Drinking and industrial supply: properly planned links may provide an additional source for settlements and industries in water-stressed regions.',
    'Flood and drought management: storage and regulated transfer may moderate some seasonal extremes, although they cannot eliminate floods or droughts.',
    'Hydropower and navigation: some reservoirs and canals may provide opportunities for power generation or inland navigation where technically and environmentally suitable.',
    'Regional development: more reliable water may support rural employment, crop diversification and regional economic activity.',
    'Integrated planning: the concept encourages basin data collection, water budgeting and coordination among states.'
   ]),
   section('Issues and limitations',[
    'Ecological disruption: dams and canals may submerge forests, fragment habitats, alter river flow, sediment transport, wetlands, estuaries and fish migration.',
    'Social displacement: reservoirs and canals can displace communities, affect Indigenous and rural livelihoods and require fair rehabilitation and compensation.',
    'Interstate and international disputes: water rights, donor-basin needs, sharing rules and transboundary obligations may create legal and political conflicts.',
    'Hydrological uncertainty: a basin labelled “surplus” in one period may experience drought in another; climate variability and future demand change availability.',
    'High capital and maintenance costs: land acquisition, construction, pumping energy, evaporation losses and long-term operation require substantial resources.',
    'Water quality and invasive species: transfers can move pollutants or non-native organisms between basins and alter receiving-water ecology.',
    'Cumulative impacts: multiple links can have effects not apparent from assessment of a single project.'
   ]),
   section('Planning safeguards',[
    'Use transparent basin water accounts, environmental-flow assessments, cumulative EIA and independent review before approving links.',
    'Compare river linking with demand-side alternatives such as watershed restoration, local storage, groundwater recharge, leakage reduction and efficient irrigation.',
    'Ensure meaningful public participation, interstate agreements, rehabilitation plans and long-term monitoring.'
   ])
  ],['Donor basin assessment + recipient basin need','Storage / diversion structure','Canal, tunnel or lift transfer','Recipient basin supply','Evaluate benefits against ecological, social, legal and financial costs'],
  'BCV755B CNR notes: water-deficit/surplus basins, inter-basin transfer and river-linking components/issues.'),
 answer('q4a','Q4(a)',2,'a',10,'Analyze the causes and consequences of water scarcity in India.',
  'Water scarcity occurs when available, accessible and usable freshwater is insufficient to meet human and ecosystem needs in a particular place and time. In India, scarcity is shaped by uneven monsoon rainfall, seasonal and regional variation, rising demand, groundwater stress, pollution and limitations in water infrastructure and management.',
  [
   section('Causes of water scarcity',[
    'Uneven rainfall and monsoon dependence: rainfall is concentrated in a limited season and varies widely among regions; delayed, weak or irregular monsoons reduce reservoir and groundwater recharge.',
    'Rapid population growth and urbanisation: growing domestic demand for drinking, sanitation, housing and services places pressure on local sources and distribution systems.',
    'Agricultural demand: irrigation accounts for a major share of freshwater withdrawals. Water-intensive crops, flood irrigation and cultivation in water-stressed areas can increase pressure.',
    'Groundwater over-extraction: widespread pumping for irrigation, domestic use and industry lowers water tables, dries wells and can cause seawater intrusion in coastal aquifers.',
    'Industrialisation and energy production: industries and power plants withdraw water and may compete with domestic and agricultural users, especially during dry periods.',
    'Water pollution: untreated sewage, industrial effluents, agricultural runoff and solid waste make otherwise available water unsafe or costly to treat.',
    'Poor storage and distribution: inadequate local storage, reservoir siltation, leakage, unequal access and limited treatment infrastructure reduce the amount of water reliably delivered.',
    'Degradation of catchments: deforestation, wetland loss, soil erosion and unplanned construction reduce infiltration, natural storage and water quality.',
    'Climate variability and warming: changing rainfall patterns, heat and evapotranspiration can intensify drought risk and increase demand.'
   ]),
   section('Consequences',[
    'Domestic hardship and health risks: unreliable safe water affects drinking, hygiene and sanitation and can increase exposure to water-borne disease.',
    'Agricultural losses: insufficient irrigation reduces crop yields, affects livestock and can increase farmer debt and livelihood insecurity.',
    'Economic disruption: industries, power generation, services and construction may face production interruptions and higher operating costs.',
    'Ecological damage: reduced river flows, wetland shrinkage and groundwater decline harm aquatic habitats, biodiversity and environmental flows.',
    'Social inequality and conflict: poorer households, women and rural communities may spend more time and money obtaining water; competition can arise among sectors and states.',
    'Land degradation: over-pumping, poor irrigation and inadequate drainage can contribute to salinity, soil degradation and coastal aquifer intrusion.'
   ]),
   section('Management measures',[
    'Adopt integrated water-resource management, watershed restoration, rainwater harvesting and protection of lakes and wetlands.',
    'Improve irrigation efficiency, crop planning, leakage control, wastewater treatment and safe reuse.',
    'Regulate groundwater extraction, monitor aquifers and strengthen equitable local water governance.'
   ])
  ],['Drivers: rainfall variability + demand + over-extraction + pollution','Reduced reliable freshwater availability','Domestic, agricultural, industrial and ecosystem impacts','Integrated basin planning + efficiency + recharge + reuse'],
  'BCV755B CNR notes: Indian water resources, water-use sectors, groundwater and water-resource planning.'),
 answer('q4b','Q4(b)',2,'b',10,'Illustrate how industries can adopt suitable practices to reduce water pollution.',
  'Industries reduce water pollution by preventing contaminants at source, segregating wastewater streams, treating effluent to the required standard and reusing or safely discharging treated water. The preferred approach combines cleaner production with end-of-pipe treatment and continuous monitoring.',
  [
   section('Pollution prevention at source',[
    'Cleaner production: modify processes, substitute less hazardous raw materials, improve housekeeping and prevent leaks and spills to reduce pollutant generation.',
    'Water auditing: measure intake and discharge at process level, prepare water balances and identify avoidable losses and high-pollution operations.',
    'Segregation of streams: keep high-strength process effluent, cooling water, stormwater and domestic sewage separate so that clean streams are not unnecessarily contaminated.',
    'Material and chemical management: use correct chemical dosing, closed transfer systems, secondary containment and safe storage to prevent accidental releases.'
   ]),
   section('Treatment practices',[
    'Preliminary and primary treatment: screening, grit removal, oil–water separation, equalisation and sedimentation remove coarse solids, oil and settleable matter.',
    'Physico-chemical treatment: pH adjustment, coagulation, flocculation, precipitation, adsorption or suitable oxidation processes remove dissolved or colloidal pollutants according to wastewater characteristics.',
    'Biological treatment: aerobic or anaerobic processes use microorganisms to reduce biodegradable organic matter; systems include activated sludge, biofilters and anaerobic digesters.',
    'Advanced treatment: filtration, membranes, activated carbon, ion exchange or disinfection may be used where reuse or discharge requirements demand additional removal.'
   ]),
   section('Reuse, recycling and safe discharge',[
    'Recycle cooling water and process water through closed-loop systems where technically feasible; control blowdown and scaling through proper operation.',
    'Reuse treated wastewater for cooling, washing, gardening or suitable process applications after checking quality and health requirements.',
    'Use rainwater harvesting and low-water technologies to reduce freshwater abstraction and wastewater volume.',
    'Where zero liquid discharge is selected, recover water and manage concentrated brine or sludge safely; it is not a substitute for pollution prevention.'
   ]),
   section('Monitoring and compliance',[
    'Monitor flow, pH, temperature, suspended solids, biochemical oxygen demand, chemical oxygen demand and sector-specific pollutants at appropriate intervals.',
    'Maintain treatment plants, calibrate instruments, keep operating records and respond promptly to exceedances or accidental releases.',
    'Dispose of sludge and hazardous residues through authorised routes; never dilute untreated effluent as a substitute for treatment.'
   ])
  ],['Raw material and water audit','Cleaner production + stream segregation','Primary → physico-chemical → biological treatment','Advanced polishing where required','Reuse / recycle → monitor compliant discharge','Safe sludge and residue management'],
  'BCV755B CNR module notes: water pollution and water-resource management; treatment train reflects established industrial wastewater engineering practice.'),
 answer('q5a','Q5(a)',3,'a',10,'Explain the classification of air pollutants based on their sources and effects.',
  'Air pollutants are solid, liquid or gaseous substances present in the atmosphere at concentrations and durations that can harm human health, other organisms, materials or the environment. They may be classified by origin, physical state, formation and effect.',
  [
   section('Classification based on source',[
    'Natural sources: volcanic eruptions release gases and ash; forest fires emit smoke and particles; dust storms, sea spray, pollen and decomposition also contribute pollutants.',
    'Anthropogenic sources: transport, thermal power plants, industries, construction, mining, domestic fuel combustion, waste burning and agricultural activities release pollutants.',
    'Stationary sources: fixed facilities such as factories, boilers, refineries, power stations and generators.',
    'Mobile sources: road vehicles, ships, aircraft and off-road machinery emit exhaust pollutants and resuspended road dust.',
    'Point, area and line sources: a stack is a point source; many small domestic or agricultural emissions form area sources; roads and traffic corridors act as line sources.'
   ]),
   section('Classification based on formation',[
    'Primary pollutants are emitted directly from a source. Examples include carbon monoxide, sulphur dioxide, nitrogen oxides, particulate matter, ammonia and volatile organic compounds.',
    'Secondary pollutants form in the atmosphere through chemical reactions. Examples include ground-level ozone, peroxyacetyl nitrate (PAN), sulphate and nitrate aerosols and some secondary organic particles.',
    'Photochemical smog forms when nitrogen oxides and volatile organic compounds react in sunlight, producing ozone and other oxidants.'
   ]),
   section('Classification by physical state',[
    'Particulate pollutants include dust, smoke, soot, fumes, mist, fly ash and suspended particles such as PM10 and PM2.5.',
    'Gaseous pollutants include SO2, NOx, CO, ozone, ammonia, hydrogen sulphide and volatile organic compounds.'
   ]),
   section('Classification based on effects',[
    'Respiratory and cardiovascular effects: fine particles, ozone, SO2 and NO2 can irritate airways, worsen asthma and contribute to cardiopulmonary illness.',
    'Systemic toxicity: carbon monoxide reduces oxygen delivery by forming carboxyhaemoglobin; some metals and organic compounds can damage nervous, renal or other systems.',
    'Environmental effects: SO2 and NOx contribute to acid deposition; nitrogen compounds can cause eutrophication; ozone damages vegetation; greenhouse gases alter climate.',
    'Material effects: acidic gases corrode metals and damage stone, paint and monuments; particles soil buildings and reduce visibility; ozone degrades rubber and some polymers.'
   ])
  ],['Sources: natural / anthropogenic','Source form: stationary / mobile / point / area / line','Formation: primary emissions / secondary reactions','State: particulate / gaseous','Effects: health / vegetation / ecosystems / materials / climate'],
  'BCV755B CNR notes: air pollution, primary and secondary pollutants, sources and effects.'),
 answer('q5b','Q5(b)',3,'b',10,'Compare the effectiveness of air pollution control devices cyclone separator and electrostatic precipitator.',
  'Cyclone separators and electrostatic precipitators (ESPs) are particulate-control devices, but they remove particles by different physical principles. A cyclone uses centrifugal action, whereas an ESP electrically charges particles and collects them on oppositely charged plates.',
  [
   section('Cyclone separator — principle and operation',[
    'Dust-laden gas enters tangentially into a cylindrical or conical chamber and forms a rotating vortex.',
    'Centrifugal force drives particles with sufficient inertia towards the wall; particles lose momentum and fall into a hopper, while cleaner gas exits through the vortex finder.',
    'A cyclone has no moving internal collection parts and is mechanically simple, compact and relatively inexpensive to install and maintain.',
    'Its collection efficiency is generally higher for coarse particles and falls for very fine particles; performance depends on particle size and density, gas velocity, geometry and pressure drop.',
    'Cyclones are used as pre-cleaners for boilers, cement, woodworking and material-handling systems, often ahead of a finer-control device.'
   ]),
   section('Electrostatic precipitator — principle and operation',[
    'Gas passes between discharge electrodes and collecting plates under a high-voltage electric field.',
    'Corona discharge gives particles an electrical charge; charged particles migrate towards oppositely charged collecting plates and are removed by rapping or washing into hoppers.',
    'ESPs can achieve high collection efficiency for fine particles at large gas-flow rates when correctly designed and operated.',
    'Performance depends on particle resistivity, gas temperature and humidity, electrical conditions, gas distribution and maintenance; very high or very low resistivity can impair collection.',
    'ESPs are widely used in thermal power stations, cement plants, steel and other large industrial processes.'
   ]),
   section('Comparison',[
    'Particle size: cyclones are most suitable for coarse particles; ESPs can collect much finer particles and are commonly used where stringent particulate control is required.',
    'Efficiency: cyclone efficiency is moderate and particle-size dependent; ESP efficiency can be very high under suitable operating conditions.',
    'Energy and pressure drop: cyclones require fan energy to overcome pressure drop; ESPs use electrical power for the high-voltage field and have relatively low gas-side pressure drop.',
    'Cost and complexity: cyclones have lower capital cost and simple operation; ESPs require higher initial investment, electrical equipment, skilled maintenance and space.',
    'Limitations: cyclone performance drops for fine dust and erosive particles can wear surfaces; ESP performance is sensitive to dust resistivity, gas conditions and electrical faults.',
    'Best use: cyclones are effective as robust pre-cleaners or for coarse dust; ESPs are preferred for large gas volumes and fine particulate collection.'
   ])
  ],['Dust-laden gas','Cyclone: vortex → centrifugal separation → hopper','ESP: corona charging → electric migration → collecting plates','Cyclone: simple / coarse dust','ESP: complex / fine particles / high efficiency'],
  'BCV755B CNR notes: air-pollution control equipment; comparison follows standard particulate-control engineering principles.'),
 answer('q6a','Q6(a)',3,'a',10,'Explain briefly the harmful effects of air pollution on human health and materials.',
  'Air pollution affects people through inhalation, ingestion and contact with polluted air, and it damages buildings, metals, monuments, paints and other materials. The severity depends on pollutant type, concentration, exposure duration, particle size and individual susceptibility.',
  [
   section('Effects on human health',[
    'Respiratory irritation: dust, smoke, SO2 and NO2 irritate the nose, throat and airways and can cause coughing, wheezing and breathlessness.',
    'Asthma and reduced lung function: ozone and particulate matter can trigger asthma attacks, airway inflammation and reduced lung function, particularly in children and people with existing respiratory disease.',
    'Cardiovascular effects: fine particles can enter deep into the lungs and contribute to systemic inflammation, increased cardiovascular stress and higher risk of heart and vascular events.',
    'Carbon monoxide poisoning: CO binds strongly with haemoglobin to form carboxyhaemoglobin, reducing the blood’s oxygen-carrying capacity; severe exposure can cause headache, dizziness, unconsciousness and death.',
    'Toxic and carcinogenic effects: certain metals and organic pollutants can damage the nervous system, kidneys or other organs; long-term exposure to some pollutants increases cancer risk.',
    'Eye and skin irritation: ozone, smoke and photochemical oxidants can cause eye irritation and aggravate skin or mucous-membrane discomfort.',
    'Vulnerable groups: children, older adults, pregnant people, outdoor workers and people with heart or lung disease may experience greater effects.'
   ]),
   section('Effects on materials and structures',[
    'Corrosion of metals: SO2 and other acidic pollutants, in the presence of moisture, accelerate corrosion of iron, steel, copper and other metals.',
    'Damage to buildings and monuments: acid deposition reacts with carbonate stone such as limestone and marble, causing surface dissolution, loss of detail and deterioration.',
    'Paint and surface deterioration: oxidants and acidic gases fade, chalk or damage coatings and painted surfaces, increasing maintenance costs.',
    'Rubber and polymer degradation: ground-level ozone attacks susceptible elastomers, causing cracking and loss of flexibility; other pollutants can age plastics and textiles.',
    'Soiling and reduced visibility: soot, dust and particulate deposition darken buildings, fabrics and surfaces and increase cleaning requirements.',
    'Economic and cultural loss: corrosion, cleaning, repair and restoration impose costs and air pollution can damage heritage structures and public infrastructure.'
   ]),
   section('Control and protection',[
    'Reduce emissions through cleaner fuels, efficient combustion, industrial particulate and gas controls, vehicle maintenance and dust suppression.',
    'Monitor ambient air quality, enforce emission standards and reduce exposure during high-pollution episodes, especially for vulnerable groups.'
   ])
  ],['Air pollutants enter body by inhalation / contact','Respiratory + cardiovascular + systemic effects','Pollutants react with moisture and surfaces','Corrosion + stone erosion + paint / rubber damage','Emission control and exposure reduction'],
  'BCV755B CNR notes: air pollution effects on human health and environment; standard toxicological and materials effects.'),
 answer('q6b','Q6(b)',3,'b',10,'Examine the causes of consequences of ozone layer depletion.',
  'Ozone layer depletion is the reduction in the concentration of stratospheric ozone, which normally absorbs much of the Sun’s harmful ultraviolet-B (UV-B) radiation. It is distinct from global warming: ozone depletion concerns stratospheric ozone loss, whereas global warming is the increase in Earth’s average temperature due mainly to enhanced greenhouse gases.',
  [
   section('Causes and mechanism',[
    'Chlorofluorocarbons (CFCs): formerly used in refrigeration, air conditioning, aerosol propellants and foam manufacture; stable CFC molecules can reach the stratosphere.',
    'Halons and related halogenated compounds: compounds used in some fire-suppression and industrial applications release bromine, which is highly effective at destroying ozone.',
    'Other ozone-depleting substances: carbon tetrachloride, methyl chloroform and methyl bromide can release chlorine or bromine in the stratosphere.',
    'UV photolysis: ultraviolet radiation breaks these compounds and releases reactive chlorine or bromine atoms.',
    'Catalytic destruction: halogen radicals react with ozone and are regenerated in reaction cycles, allowing one radical to destroy many ozone molecules.',
    'Polar stratospheric clouds: in very cold polar conditions, reactions on cloud particles convert reservoir chlorine compounds into reactive forms; sunlight returning in spring triggers rapid ozone loss and the Antarctic ozone hole.'
   ]),
   section('Consequences',[
    'Human health: increased UV-B exposure raises the risk of sunburn, skin cancers and cataracts and can suppress aspects of immune function.',
    'Plants and agriculture: excess UV-B can damage plant tissues, affect photosynthesis and growth, and reduce productivity in sensitive crops and forest species.',
    'Aquatic ecosystems: phytoplankton and early life stages of fish, amphibians and other organisms may be harmed, affecting food webs and aquatic productivity.',
    'Materials: UV-B accelerates degradation of plastics, rubber, paints, wood coatings and fabrics, shortening service life.',
    'Ecosystem effects: changes in primary producers and species interactions can alter food webs and ecosystem processes.'
   ]),
   section('Prevention and international response',[
    'The Montreal Protocol (1987) established international controls and phase-out schedules for major ozone-depleting substances; its amendments strengthened controls over time.',
    'Prevent leakage, recover and safely manage refrigerants, use ozone-friendly alternatives with appropriate climate and safety assessment, and avoid illegal production or trade.',
    'Continue atmospheric monitoring and comply with national rules for production, import, servicing and disposal of controlled substances.'
   ])
  ],['CFCs / halons / other ODS reach stratosphere','UV breaks molecules → chlorine / bromine radicals','Catalytic reactions destroy O3','More UV-B reaches Earth','Health + plant + aquatic + material impacts','Montreal Protocol controls ODS'],
  'BCV755B CNR notes: ozone depletion and its effects; Montreal Protocol and ozone chemistry are established scientific context.'),
 answer('q7a','Q7(a)',4,'a',6,'Explain the role of gene banks and pollen culture in biodiversity conservation.',
  'Gene banks and pollen culture are ex-situ conservation approaches that preserve plant genetic diversity outside the natural habitat. They complement in-situ conservation by safeguarding genetic material for research, breeding, restoration and future use.',
  [
   section('Gene banks',[
    'A gene bank stores genetic resources such as seeds, pollen, plant tissues, embryos, DNA or living germplasm under controlled conditions.',
    'Seed banks dry and store orthodox seeds at low temperature and suitable moisture to slow deterioration; periodic viability testing and regeneration are necessary.',
    'Field gene banks maintain living plants for species whose seeds are recalcitrant, sterile or difficult to store; they require land, labour and protection from pests and disasters.',
    'Cryopreservation stores suitable tissues or reproductive material at ultra-low temperatures for long-term conservation, where validated protocols exist.',
    'Gene banks preserve rare alleles and crop wild relatives, support plant breeding and provide material for restoring populations after local loss.'
   ]),
   section('Pollen culture',[
    'Pollen culture is the in-vitro culture of isolated pollen grains or immature anthers on a sterile nutrient medium to induce haploid or doubled-haploid plant production.',
    'It can rapidly produce homozygous lines for plant breeding and preserve or utilise valuable genetic variation from selected parent plants.',
    'It is a specialised tissue-culture technique, not a substitute for conserving whole ecosystems or maintaining viable wild populations; success depends on species and culture conditions.'
   ]),
   section('Conservation safeguards',[
    'Collect germplasm with proper permits, provenance records and benefit-sharing arrangements; maintain duplicate collections and accurate accession data.',
    'Combine ex-situ storage with habitat protection, population monitoring and restoration so that genetic resources remain linked to functioning ecosystems.'
   ])
  ],['Identify and document genetic material','Collect seeds / pollen / tissues','Store in seed, field or cryo gene bank','Test viability and regenerate when required','Use pollen culture for haploid / doubled-haploid lines','Support breeding and restoration'],
  'BCV755B CNR syllabus topics: gene banks and biodiversity conservation; pollen culture explained as an ex-situ plant biotechnology method.'),
 answer('q7b','Q7(b)',4,'b',8,'Apply the concept of ecological restoration to rehabilitate a degraded ecosystem.',
  'Ecological restoration is the process of assisting the recovery of an ecosystem that has been degraded, damaged or destroyed. It aims to recover native biodiversity, ecological processes, resilience and ecosystem services rather than merely planting trees or creating green cover.',
  [
   section('Stages of restoration',[
    '1. Assessment and diagnosis: survey soil, hydrology, vegetation, fauna, invasive species, pollution and disturbance history; identify reference ecosystems and causes of degradation.',
    '2. Define objectives and reference conditions: set measurable goals for native species composition, soil stability, water regime, habitat connectivity and ecosystem functions.',
    '3. Remove or reduce stressors: control pollution, overgrazing, repeated fire, excessive extraction, drainage alteration or invasive species before replanting.',
    '4. Restore physical conditions: stabilise eroding slopes, rebuild soil organic matter, restore natural drainage and stream flow, and rehabilitate wetlands where appropriate.',
    '5. Re-establish native vegetation: encourage natural regeneration where possible; use locally appropriate native seeds, seedlings and genetic sources where active planting is needed.',
    '6. Reconnect habitats and ecological processes: create riparian buffers, wildlife corridors and habitat patches; restore pollination, decomposition and natural regeneration processes.',
    '7. Community participation: involve local communities in planning, nursery work, protection, sustainable livelihood options and long-term stewardship.',
    '8. Monitoring and adaptive management: track survival, native recruitment, invasive species, soil and water indicators and fauna return; revise methods when targets are not met.'
   ]),
   section('Example application',[
    'For a degraded watershed, first control grazing and erosion, close active gullies with suitable structures, and restore native grasses and trees along slopes and streams.',
    'Protect springs and riparian zones, improve infiltration and reconnect habitat patches; use native species suited to local soil and rainfall.',
    'Compare monitoring results with the reference condition over several seasons and maintain protection until the ecosystem can regenerate with reduced intervention.'
   ])
  ],['Assess degradation and reference ecosystem','Remove stressors','Restore soil, water and landform processes','Re-establish native species and habitat links','Community stewardship','Monitor → adapt → maintain'],
  'BCV755B CNR notes: ecological restoration for biodiversity conservation; restoration framework follows established ecosystem-restoration practice.'),
 answer('q7c','Q7(c)',4,'c',6,'Examine how human activities accelerate biodiversity loss.',
  'Biodiversity loss is the decline in genetic, species and ecosystem diversity. Human activities accelerate this loss by altering habitats, overusing organisms, introducing invasive species, polluting ecosystems and changing climate.',
  [
   section('Major human pressures',[
    'Habitat loss and fragmentation: deforestation, agriculture, mining, dams, roads and urban expansion convert natural habitats and isolate populations, reducing breeding and migration opportunities.',
    'Overexploitation: excessive hunting, fishing, logging and collection of plants reduce populations faster than they can recover and may cause local extinction.',
    'Invasive alien species: introduced organisms can compete with, prey on or spread disease to native species and may change habitat structure and ecosystem processes.',
    'Pollution: pesticides, fertilisers, industrial effluents, plastics, oil and untreated sewage poison organisms, cause eutrophication and degrade breeding habitats.',
    'Climate change: rising temperature, altered rainfall, ocean warming and acidification shift species ranges and seasonal events and increase stress on sensitive ecosystems.',
    'Unsustainable land and water use: monoculture, overgrazing, wetland drainage and excessive groundwater withdrawal simplify habitats and disrupt ecological processes.'
   ]),
   section('Consequences and response',[
    'Population decline and extinction reduce genetic variation, ecosystem stability, pollination, soil fertility, water purification and other ecosystem services.',
    'Prevent habitat conversion, establish connected protected areas, restore degraded habitats, control invasive species and regulate harvesting.',
    'Promote sustainable agriculture and fisheries, pollution control, community conservation and climate mitigation.'
   ])
  ],['Land-use change + overuse + invasives + pollution + climate change','Habitat quality and population size decline','Genetic erosion and disrupted food webs','Local extinction and loss of ecosystem services','Protect, restore and use resources sustainably'],
  'BCV755B CNR notes: biodiversity threats, conservation and ecosystem disturbance.'),
 answer('q8a','Q8(a)',4,'a',6,'Describe how biodiversity contributes to biogeochemical cycling.',
  'Biogeochemical cycles are pathways through which elements such as carbon, nitrogen, phosphorus, sulphur and water move between living organisms and the atmosphere, hydrosphere and lithosphere. Biodiversity supports these cycles through the different functions performed by plants, animals and microorganisms.',
  [
   section('Contribution of organisms',[
    'Producers: plants, algae and cyanobacteria absorb carbon dioxide during photosynthesis, incorporate carbon into biomass and release oxygen; plant roots also take up mineral nutrients.',
    'Decomposers: bacteria and fungi break down dead organisms and wastes, returning carbon and mineral nutrients to soil and water.',
    'Nitrogen-fixing organisms: selected bacteria convert atmospheric nitrogen into biologically usable forms; other microbes carry out nitrification, denitrification and ammonification.',
    'Soil fauna: earthworms, termites and other detritivores fragment litter, mix soil and improve aeration and nutrient release.',
    'Consumers: animals transfer elements through food webs, redistribute nutrients through movement and return nutrients through respiration, excretion and decomposition.',
    'Aquatic biodiversity: plankton, microbes, aquatic plants and benthic organisms influence carbon uptake, nutrient transformations and sediment cycling.'
   ]),
   section('Why biodiversity matters',[
    'Different species perform complementary and sometimes overlapping functions, making ecosystem processes more stable under environmental change.',
    'Loss of functional groups can slow decomposition, reduce nutrient availability, alter carbon storage and disrupt water and nutrient cycles.',
    'Protecting species, habitats, soil organisms, wetlands and forests maintains the biological processes that sustain element cycling.'
   ])
  ],['Plants and algae fix carbon and take up nutrients','Consumers transfer elements through food webs','Detritivores fragment organic matter','Microbes decompose and transform C / N / P / S','Nutrients return to soil, water and atmosphere'],
  'BCV755B CNR syllabus: biodiversity, ecosystem functions and biogeochemical cycles.'),
 answer('q8b','Q8(b)',4,'b',8,'Explain the conservation and management strategies of biodiversity.',
  'Biodiversity conservation is the protection, sustainable management and restoration of genetic diversity, species and ecosystems. Effective management combines in-situ conservation in natural habitats with ex-situ conservation outside them, supported by law, research and community participation.',
  [
   section('In-situ conservation',[
    'Protected areas: national parks, wildlife sanctuaries, conservation reserves and community reserves protect species in their natural habitats.',
    'Biosphere reserves and landscape approaches: core, buffer and transition areas can combine strict protection with compatible research and sustainable use.',
    'Habitat management: restore forests, grasslands, wetlands, rivers and coastal habitats; maintain ecological flows and wildlife corridors.',
    'Species recovery: protect breeding sites, nesting grounds and migration routes; control poaching and manage threatened populations.',
    'Community and sacred-site conservation: involve local and Indigenous communities, recognise customary stewardship and support sustainable resource use.'
   ]),
   section('Ex-situ conservation',[
    'Zoos, aquaria and botanical gardens maintain living collections for education, research and carefully managed breeding or propagation.',
    'Seed banks, gene banks, tissue culture and cryopreservation conserve genetic material for future breeding and restoration.',
    'Captive breeding and reintroduction may support selected threatened species when habitat threats are addressed and genetic management is sound.'
   ]),
   section('Policy, research and management',[
    'Enforce wildlife and biodiversity laws, regulate trade and harvesting, and assess development projects for impacts on habitats and species.',
    'Conduct biodiversity inventories, long-term monitoring, ecological research and invasive-species surveillance.',
    'Use environmental education, public participation, benefit-sharing and sustainable livelihood programmes to build local support.',
    'Apply adaptive management: set measurable conservation targets, evaluate outcomes and revise actions as evidence changes.'
   ])
  ],['Identify biodiversity values and threats','In-situ: protected areas + habitat corridors + restoration','Ex-situ: zoos + botanical gardens + gene banks','Law + research + community participation','Monitor populations and adapt management'],
  'BCV755B CNR notes: biodiversity conservation, wildlife protection, gene banks, zoological gardens and ecological restoration.'),
 answer('q8c','Q8(c)',4,'c',6,'Illustrate how social forestry can contribute to biodiversity conservation.',
  'Social forestry is the development and management of trees and forests with the participation of local people, often on community, farm, institutional or other non-forest lands. It can reduce pressure on natural forests while providing ecological and livelihood benefits when native species and local needs guide planting.',
  [
   section('Forms and implementation',[
    'Community forestry: local communities protect and manage village woodlots, common lands and degraded areas for shared benefits.',
    'Farm forestry and agroforestry: farmers grow trees on field boundaries, farms and mixed crop–tree systems, producing fuelwood, fodder, fruit and timber.',
    'Extension and roadside/institutional planting: trees are established along suitable roads, canals, school grounds and public lands with attention to ecological suitability.',
    'Participatory planning: communities select species and sites, establish nurseries, protect seedlings and agree on harvesting and benefit-sharing rules.'
   ]),
   section('Biodiversity benefits',[
    'Native mixed-species planting provides food, nesting and shelter for birds, insects, small mammals and other organisms.',
    'Tree cover connects habitat patches and creates stepping-stone corridors, improving movement and gene flow where landscape design is appropriate.',
    'Roots stabilise soil, leaf litter supports decomposers and shade moderates microclimate; trees also improve infiltration and reduce erosion.',
    'Agroforestry diversity can support pollinators and natural pest enemies and diversify farm habitats compared with treeless monocultures.',
    'Community woodlots and farm trees supply fuel, fodder and small timber, potentially reducing extraction pressure on natural forests.'
   ]),
   section('Conditions for success',[
    'Prefer locally native and site-suitable species; avoid invasive monocultures and protect existing natural regeneration.',
    'Ensure equitable access, secure community participation, maintain planted areas and monitor survival and biodiversity outcomes.'
   ])
  ],['Community identifies needs and suitable sites','Raise native mixed-species seedlings','Plant woodlots / farm trees / corridors','Provide habitat, soil and water benefits','Share products and reduce pressure on natural forests','Monitor and maintain'],
  'BCV755B CNR notes: social forestry and biodiversity conservation.'),
 answer('q9a','Q9(a)',5,'a',6,'Explain the concept and causes of global warming.',
  'Global warming is the long-term rise in Earth’s average surface temperature, primarily due to the increase in heat-trapping greenhouse gases from human activities. Climate change is the broader set of long-term changes in temperature, rainfall, extreme events, oceans and ecosystems; global warming is a major driver of contemporary climate change.',
  [
   section('Greenhouse effect and concept',[
    'Incoming short-wave solar radiation passes through the atmosphere and warms the land and oceans.',
    'The warmed Earth emits long-wave infrared radiation. Greenhouse gases absorb and re-emit part of this outgoing energy, reducing the rate at which heat escapes to space.',
    'The natural greenhouse effect makes Earth habitable; an enhanced greenhouse effect occurs when human activities increase greenhouse-gas concentrations and cause additional warming.'
   ]),
   section('Major causes',[
    'Fossil-fuel combustion: burning coal, oil and natural gas for electricity, heat, transport and industry releases carbon dioxide (CO2).',
    'Deforestation and land-use change: clearing and burning forests releases stored carbon and reduces the capacity of vegetation to absorb CO2.',
    'Agriculture: livestock digestion and manure management emit methane (CH4); flooded rice cultivation can also produce methane; fertilised soils emit nitrous oxide (N2O).',
    'Industrial processes: cement manufacture releases CO2 during limestone calcination; some industrial gases have high heat-trapping potential.',
    'Waste management: decomposition of organic waste in landfills and wastewater treatment can release methane and nitrous oxide.',
    'Black carbon and other short-lived climate forcers: incomplete combustion emits soot that absorbs sunlight and can darken snow or ice, contributing to warming.'
   ]),
   section('Response',[
    'Reduce greenhouse-gas emissions through energy efficiency, renewable energy, cleaner transport, methane control and low-carbon industrial processes.',
    'Protect and restore forests, wetlands and soils; combine mitigation with adaptation to unavoidable climate impacts.'
   ])
  ],['Solar energy enters atmosphere','Earth absorbs energy and emits infrared radiation','Greenhouse gases absorb and re-emit infrared','Higher greenhouse-gas concentrations enhance heat retention','Global mean temperature rises'],
  'BCV755B CNR module notes: global warming, greenhouse effect and human causes.'),
 answer('q9b','Q9(b)',5,'b',6,'Explain the significance of EIA regulations in India.',
  'Environmental Impact Assessment (EIA) is a systematic process for identifying, predicting and evaluating the likely environmental effects of a proposed project before key decisions are made. In India, the EIA Notification, 2006, issued under the Environment (Protection) Act, 1986, provides the framework for prior environmental clearance of specified projects and activities, subject to its Schedule and subsequent amendments.',
  [
   section('Significance of EIA regulations',[
    'Preventive decision-making: EIA identifies likely impacts before construction or operation, allowing alternatives and mitigation to be considered early.',
    'Legal screening for prior clearance: projects listed in the Schedule, and specified expansions, modernisations or product-mix changes, must follow the applicable prior-EC process before undertaking regulated work.',
    'Project categorisation: Category A proposals are appraised at the central level and Category B proposals at the state level, with screening applying to Category B as specified in the notification.',
    'Scientific appraisal: baseline environmental information, impact prediction, risk assessment and an Environmental Management Plan support evidence-based decisions.',
    'Public participation: public consultation, where required, enables affected people and other stakeholders to raise concerns that should be considered in project planning.',
    'Mitigation and accountability: clearance conditions can specify pollution controls, resource safeguards, monitoring, reporting and compliance responsibilities.',
    'Sustainable development: EIA helps balance infrastructure and industrial development with protection of air, water, land, biodiversity and community health.'
   ]),
   section('Regulatory stages and caution',[
    'The EIA Notification describes up to four stages for new projects: screening (only for Category B), scoping, public consultation and appraisal; not every stage applies identically to every project.',
    'Exemptions, thresholds, forms and procedural details depend on the current Schedule and amendments. A project proponent must check the applicable consolidated notification and official PARIVESH requirements for the project category and location.'
   ])
  ],['Project / activity screened against EIA Schedule','Category A: central appraisal; Category B: state process','Screening (B only) → Scoping → Public consultation (where applicable) → Appraisal','Regulatory decision and enforceable conditions','Compliance monitoring and reporting'],
  'Government of India, EIA Notification 2006 and amendments: MoEFCC official notification index; PIB/MoEFCC summary of prior EC and stages.'),
 answer('q9c','Q9(c)',5,'c',8,'Describe the process involved in obtaining environmental clearance for major industrial projects.',
  'Environmental clearance (EC) is a prior regulatory approval required for projects or activities covered by the Schedule to India’s EIA Notification, 2006, as amended. The competent authority and exact procedure depend on the project category, sector, capacity, location and applicable exemptions or special provisions.',
  [
   section('Environmental clearance process',[
    '1. Project screening and applicability check: identify the project type, capacity, site and associated activities; compare them with the current EIA Schedule and amendments to determine whether prior EC is required and whether it is Category A or B.',
    '2. Application and project information: submit the prescribed application through the official PARIVESH system with required project details, location maps, land details, pre-feasibility information and other documents specified for the sector.',
    '3. Screening (Category B only): the State Expert Appraisal Committee (SEAC) determines the applicable sub-category and whether detailed EIA studies are required, in accordance with current provisions.',
    '4. Scoping and Terms of Reference: the EAC or SEAC determines the scope of studies and Terms of Reference (ToR), including site-specific environmental issues, baseline parameters and impact studies.',
    '5. Baseline studies and draft EIA/EMP: collect seasonal data on air, water, soil, noise, ecology and socio-economic conditions as required; predict impacts and prepare mitigation measures and an Environmental Management Plan.',
    '6. Public consultation where applicable: the draft EIA is made available and the prescribed consultation process is conducted, generally involving the State Pollution Control Board; public concerns are documented and addressed in the final EIA/EMP. Applicable exemptions must be checked.',
    '7. Appraisal: the EAC or SEAC scrutinises the application, EIA/EMP, public consultation record where applicable and additional information; the proponent may be asked to clarify issues.',
    '8. Regulatory decision: the competent regulatory authority considers the appraisal recommendation and issues a reasoned decision to grant or reject prior EC. If granted, project-specific conditions and safeguards apply.',
    '9. Post-clearance compliance: implement the EMP and clearance conditions, conduct monitoring, submit prescribed compliance reports and permit inspections or audits by competent authorities.'
   ]),
   section('Important safeguards',[
    'Do not commence activities requiring prior EC before obtaining it; separate permissions such as pollution-control consents, forest or wildlife clearances may also be required where applicable.',
    'The process is not a blanket guarantee of approval. Category, thresholds, public-consultation applicability, timelines and documents must be verified against the current consolidated notification and official portal.'
   ])
  ],['Project concept + site identification','Check current Schedule / Category A or B','Application through PARIVESH','Screening for Category B only','Scoping + ToR + baseline EIA / EMP','Public consultation where required','EAC / SEAC appraisal','Regulatory authority decision','Implement conditions + monitor compliance'],
  'MoEFCC official EIA notification index; EIA Notification 2006; Government of India explanation of the four-stage process and Category A/B responsibilities.'),
 answer('q10a','Q10(a)',5,'a',8,'Explain the concept of EIA to assess environmental impacts of a thermal power plant.',
  'Environmental Impact Assessment (EIA) for a thermal power plant is a systematic study of the plant’s likely effects on air, water, land, biodiversity and people before project approval. It compares project alternatives, predicts impacts through construction and operation, and defines mitigation, an Environmental Management Plan (EMP) and monitoring. The applicable EC category and procedure must be checked against the current EIA Notification Schedule and amendments.',
  [
   section('1. Project description and alternatives',[
    'Describe generating capacity, fuel type and quality, combustion technology, boiler and turbine systems, cooling system, water source, ash handling, fuel transport and associated facilities.',
    'Compare alternative sites, technologies, fuels, cooling systems and the no-project option, considering environmental sensitivity, resource use and feasibility.'
   ]),
   section('2. Baseline environmental studies',[
    'Air: measure ambient particulate matter and relevant gases at representative locations and seasons; record meteorology and existing emission sources.',
    'Water: assess surface water and groundwater quality, availability, seasonal flow, competing uses and aquatic ecology.',
    'Land and soil: document land use, soil properties, drainage, geology, erosion risk and ash-disposal suitability.',
    'Noise and ecology: measure background noise and identify forests, wetlands, wildlife habitats, aquatic species and sensitive receptors.',
    'Socio-economic setting: document settlements, livelihoods, public health, infrastructure, cultural resources and vulnerable communities.'
   ]),
   section('3. Impact prediction and evaluation',[
    'Air emissions: predict stack emissions and ground-level concentrations from particulate matter, sulphur dioxide, nitrogen oxides and other fuel-related pollutants using appropriate modelling and assumptions.',
    'Water impacts: estimate intake, consumptive use, cooling-water discharge, thermal loading, wastewater generation and risks to receiving water bodies.',
    'Ash and land impacts: quantify fly ash and bottom ash generation, transport, storage and beneficial-use options; assess fugitive dust, leachate and land requirements.',
    'Other impacts: evaluate noise, traffic, habitat loss, ecological disturbance, greenhouse-gas emissions and cumulative impacts with nearby industries.'
   ]),
   section('4. Mitigation and Environmental Management Plan',[
    'Install suitable particulate-control systems such as ESP or bag filters and use appropriate flue-gas desulphurisation and NOx-control measures as required by applicable standards and plant design.',
    'Provide efficient cooling, wastewater treatment, water recycling and monitoring; prevent untreated discharge and manage stormwater separately.',
    'Use covered ash conveying, lined/engineered ash facilities where required, dust suppression and authorised beneficial use of ash consistent with applicable rules.',
    'Provide greenbelt and habitat protection using suitable native species; implement noise control, occupational safety, emergency response and community-health measures.'
   ]),
   section('5. Public consultation, appraisal and monitoring',[
    'Undertake public consultation where required by the applicable EIA procedure and address material concerns in the final EIA/EMP.',
    'Submit the EIA and EMP for appraisal by the competent EAC/SEAC and regulatory authority; comply with EC conditions and other applicable permissions.',
    'Monitor stack emissions, ambient air, effluent, groundwater, ash management, noise and ecological indicators; maintain records and submit compliance reports.'
   ])
  ],['Project description + alternatives','Baseline air / water / land / ecology / social data','Predict construction and operation impacts','Mitigation + EMP + emergency plan','Public consultation where applicable + appraisal','Clearance conditions + monitoring and reporting'],
  'EIA Notification 2006 and amendments; MoEFCC thermal-power sector environmental clearance framework; BCV755B CNR notes on EIA.'),
 answer('q10b','Q10(b)',5,'b',6,'Demonstrate the role of afforestation and renewable energy in mitigation global warming.',
  'Climate-change mitigation means reducing greenhouse-gas emissions or increasing their removal from the atmosphere. Afforestation and renewable energy contribute through complementary pathways: forests remove and store carbon, while renewable energy can displace fossil-fuel combustion.',
  [
   section('Role of afforestation',[
    'Carbon sequestration: growing trees absorb atmospheric CO2 through photosynthesis and store carbon in trunks, branches, roots and soil organic matter.',
    'Long-term carbon storage: protecting forests and maintaining healthy soils help keep stored carbon from returning rapidly to the atmosphere.',
    'Ecosystem co-benefits: native forests protect watersheds, reduce erosion, provide habitat, moderate local temperatures and support biodiversity.',
    'Restoration priorities: use ecologically suitable native species, restore degraded land and avoid replacing natural grasslands or wetlands with inappropriate plantations.',
    'Permanence and management: fire, drought, pests, logging and land-use conversion can release stored carbon; restoration requires protection, monitoring and community participation.'
   ]),
   section('Role of renewable energy',[
    'Solar and wind power generate electricity without direct fossil-fuel combustion during operation, reducing power-sector CO2 emissions when they displace coal or gas generation.',
    'Hydropower, geothermal and sustainably managed bioenergy may contribute in suitable settings, but their full life-cycle and ecological impacts must be assessed.',
    'Renewable electricity can support electrification of transport, heating and some industrial processes when paired with efficient grids and storage.',
    'Energy efficiency, demand management and grid flexibility increase the amount of fossil energy avoided and improve system reliability.'
   ]),
   section('Integrated mitigation',[
    'Combine forest protection and restoration with renewable energy, efficient energy use, cleaner transport and methane reduction.',
    'Measure outcomes using credible carbon accounting and protect biodiversity, water and community rights while implementing mitigation.'
   ])
  ],['Afforestation: photosynthesis removes CO2','Carbon stored in biomass and soil','Renewable energy replaces fossil-fuel electricity','Lower net greenhouse-gas emissions','Protect ecosystems + ensure permanence and life-cycle safeguards'],
  'BCV755B CNR notes: global warming mitigation, afforestation and renewable energy.'),
 answer('q10c','Q10(c)',5,'c',6,'Discuss how global warming impacts biodiversity and ecosystems.',
  'Global warming raises average temperatures and changes the frequency or intensity of some climate extremes. Species respond through changes in range, seasonal timing, physiology and interactions; ecosystems may change in composition, structure and function. The magnitude of impact depends on exposure, sensitivity and adaptive capacity.',
  [
   section('Impacts on species and populations',[
    'Range shifts: species may move towards cooler latitudes, higher elevations or deeper waters; species unable to move may lose suitable habitat.',
    'Phenological changes: warming can alter flowering, breeding, migration and insect emergence. If interacting species shift at different rates, pollination and food availability may become mismatched.',
    'Heat stress and mortality: temperatures beyond physiological limits can reduce growth, reproduction and survival, particularly in species with narrow thermal tolerances.',
    'Coral bleaching: warmer seawater can stress corals and cause loss of symbiotic algae, weakening reef ecosystems and the many species they support.',
    'Sea-level rise and coastal change: salt marshes, mangroves, beaches and nesting habitats may be inundated or squeezed between rising seas and development.',
    'Ocean acidification: increased absorption of atmospheric CO2 lowers seawater pH and affects organisms that build calcium-carbonate shells or skeletons; it often compounds warming stress.'
   ]),
   section('Impacts on ecosystems and ecosystem services',[
    'Forest and grassland change: heat, drought, altered fire regimes and pests can shift species composition, reduce productivity and increase tree mortality.',
    'Freshwater ecosystems: changes in rainfall, snowmelt, stream temperature and drought affect water availability, dissolved oxygen, fish and aquatic food webs.',
    'Food-web disruption: changes in abundance and timing of producers, herbivores, predators and decomposers can alter trophic interactions and ecosystem stability.',
    'Loss of ecosystem services: biodiversity decline can weaken pollination, fisheries, carbon storage, soil formation, water purification and protection from coastal hazards.',
    'Increased extinction risk: small, isolated, endemic and specialist populations are particularly vulnerable when climate change combines with habitat loss, pollution and overexploitation.'
   ]),
   section('Adaptation and conservation',[
    'Protect connected habitat networks and climate refugia; restore native ecosystems and maintain environmental flows.',
    'Reduce non-climate pressures, control invasive species, monitor vulnerable populations and incorporate climate risk into protected-area planning.',
    'Mitigate greenhouse-gas emissions to limit future warming and improve ecosystem resilience.'
   ])
  ],['Greenhouse-gas-driven warming','Heat / rainfall / ocean / sea-level changes','Species range + timing + survival change','Food webs and habitats reorganise','Ecosystem services and extinction risk affected','Connectivity + restoration + emission cuts'],
  'BCV755B CNR notes: climate change, biodiversity and ecosystem effects; established climate-ecology concepts.')
];
export const SOLVED_PAPER_ANSWER_BY_ID = Object.fromEntries(SOLVED_PAPER_ANSWERS.map((item) => [item.id, item]));
export const SOLVED_PAPER_AUDIT = {
  modules: [1,2,3,4,5].map((module) => ({ module, count: SOLVED_PAPER_ANSWERS.filter((item) => item.module === module).length })),
  questionCount: SOLVED_PAPER_QUESTIONS.length,
  subquestionCount: SOLVED_PAPER_ANSWERS.length,
  marksTotal: SOLVED_PAPER_ANSWERS.reduce((sum, item) => sum + item.marks, 0),
};

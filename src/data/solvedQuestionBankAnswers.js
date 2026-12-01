/**
 * Expanded answer outlines for topics not already represented by the verified
 * five-mark answer records. The three page modes render this same complete
 * academic coverage in narrative, structured and diagram-led forms.
 *
 * Supplementary entries are explicitly identified where the supplied notes
 * do not fully cover the topic.
 */
const a = (intro, sections, flow, status = 'source-aligned') => ({ intro, sections, flow, status });
const s = (title, points) => ({ title, points });

export const SOLVED_BANK_SUPPLEMENTARY_ANSWERS = {
  'natural-resources': a(
    'Natural resources are materials, organisms and environmental features obtained from nature and used to support life and human activities. Their classification helps plan conservation and sustainable use.',
    [
      s('Classification by origin', ['Biotic resources come from living organisms, such as forests, wildlife, fisheries and fossil fuels formed from ancient organic matter.', 'Abiotic resources are non-living, such as air, water, soil, sunlight and minerals.']),
      s('Classification by renewability', ['Renewable resources are replenished naturally on a human timescale when managed properly, for example solar energy, wind, forests and flowing water.', 'Non-renewable resources occur in finite stocks or form over geological time, for example coal, petroleum, natural gas and metallic minerals.']),
      s('Classification by distribution and development', ['Ubiquitous resources occur widely, such as sunlight and air; localised resources occur only in particular places, such as petroleum and selected mineral deposits.', 'Potential resources are known but not yet fully used; developed resources have been surveyed, quantified and are in use; stock resources are known but may not yet be technically or economically usable.']),
      s('Conservation principles', ['Use resources efficiently, prevent waste and pollution, restore renewable stocks, recycle materials and substitute lower-impact resources where feasible.', 'Resource planning should consider ecological limits, social equity, economic feasibility and the needs of future generations.']),
    ],
    ['Natural resource inventory', 'Classify by origin and renewability', 'Assess availability and demand', 'Use efficiently and prevent pollution', 'Monitor, restore and conserve']
  ),
  'landforms': a(
    'Landforms are natural physical features of the Earth’s surface created and modified by internal geological forces and external processes such as weathering, erosion, transport and deposition.',
    [
      s('Major landform groups', ['Mountains are elevated areas with steep slopes and high local relief; they influence climate, drainage and biodiversity.', 'Plateaus are elevated, relatively level surfaces, often bounded by slopes or escarpments.', 'Plains are broad areas of low relief formed by deposition or long-term erosion and are commonly important for agriculture and settlement.', 'Hills, valleys, basins, dunes, coastal features and river terraces are additional landforms shaped by tectonic, fluvial, aeolian, glacial and marine processes.']),
      s('Formation processes', ['Endogenic processes include folding, faulting, uplift and volcanism, which build major relief features.', 'Exogenic processes include physical and chemical weathering, mass movement, river erosion, wind action, glaciation and wave action.', 'Deposition creates features such as floodplains, deltas, alluvial fans, beaches and dunes.']),
      s('Importance and conservation', ['Landforms control drainage, soil development, groundwater occurrence, microclimate, habitats and human land-use suitability.', 'Conservation requires land-capability mapping, slope-sensitive construction, watershed treatment, erosion control, vegetation protection and regulation of quarrying or unplanned excavation.']),
    ],
    ['Tectonic uplift / volcanism', 'Weathering and mass movement', 'Erosion and sediment transport', 'Deposition and landscape evolution', 'Land capability assessment and conservation']
  ),
  'soil-health': a(
    'Soil health is the continued capacity of soil to function as a living ecosystem that sustains plants, animals and people. It is assessed through physical, chemical and biological indicators.',
    [
      s('Physical indicators', ['Soil texture, structure, aggregate stability, bulk density, porosity, infiltration, water-holding capacity and resistance to erosion indicate the physical condition of soil.', 'Good structure allows roots to penetrate, air to circulate and water to infiltrate without excessive runoff or waterlogging.']),
      s('Chemical indicators', ['Soil pH, electrical conductivity, organic carbon, nutrient availability, cation-exchange capacity and salinity indicate chemical fertility and possible constraints.', 'Balanced nutrients and suitable pH support plant growth; excessive salts, acidity or contaminants reduce productivity.']),
      s('Biological indicators', ['Microbial biomass, earthworms, soil fauna, enzyme activity, root activity and decomposition rate indicate biological functioning.', 'Diverse soil organisms decompose residues, cycle nutrients, improve aggregation and suppress some soil-borne pests.']),
      s('Improvement measures', ['Add compost, farmyard manure, green manure and crop residues; practise crop rotation, cover cropping and balanced nutrient management.', 'Reduce unnecessary tillage, prevent compaction, maintain ground cover, manage irrigation and correct site-specific acidity or salinity based on testing.']),
    ],
    ['Soil sampling', 'Measure physical + chemical + biological indicators', 'Identify constraints', 'Apply organic matter and balanced nutrients', 'Protect cover and monitor soil function']
  ),
  'soil-erosion': a(
    'Soil erosion is the detachment and transport of topsoil by water, wind, ice or gravity. It removes the nutrient-rich surface layer and reduces the productive capacity of land.',
    [
      s('Water erosion', ['Splash erosion occurs when raindrops detach soil particles; sheet erosion removes a thin, fairly uniform layer.', 'Rill erosion forms small channels, while gully erosion creates larger channels that are difficult to remove by ordinary tillage.', 'Stream-bank erosion occurs when flowing water undercuts and removes bank material.']),
      s('Wind erosion', ['Wind detaches and transports dry, loose and exposed particles by suspension, saltation and surface creep.', 'It is severe in arid and semi-arid areas where vegetation cover is sparse and soil is disturbed.']),
      s('Causes and consequences', ['Intense rainfall, steep slopes, erodible soil, deforestation, overgrazing, faulty tillage, construction and poor drainage accelerate erosion.', 'Erosion removes organic matter and nutrients, reduces water storage, damages crops and deposits sediment in reservoirs, rivers and irrigation channels.']),
      s('Control measures', ['Maintain vegetation through cover crops, grass strips, afforestation and controlled grazing.', 'Use contour farming, strip cropping, terracing, bunds, check dams, gully plugs and appropriate drainage.', 'Adopt conservation tillage and watershed-based planning; stabilise exposed slopes and construction sites.']),
    ],
    ['Rain / wind acts on bare soil', 'Soil particles detach', 'Runoff or wind transports particles', 'Topsoil and nutrients are lost', 'Vegetative + engineering + farm-practice controls']
  ),
  'land-conservation': a(
    'Land conservation is the planned protection and management of land to prevent degradation and maintain its ecological and productive functions.',
    [
      s('Agronomic measures', ['Crop rotation, mixed cropping, cover crops, mulching, conservation tillage and balanced fertiliser use maintain soil cover and fertility.', 'Contour cultivation and strip cropping slow runoff on sloping agricultural land.']),
      s('Mechanical and engineering measures', ['Contour bunds, graded bunds, terraces, check dams, gully plugs, retaining structures and drainage works control runoff and erosion.', 'Structures must be designed for local slope, soil, rainfall and catchment conditions and maintained regularly.']),
      s('Biological measures', ['Afforestation, agroforestry, shelter belts, grassed waterways, riparian buffers and controlled grazing protect the soil surface.', 'Restoration of degraded land should use locally suitable species and address the original cause of degradation.']),
      s('Planning and governance', ['Classify land by capability and match land use to slope, soil depth, drainage and ecological sensitivity.', 'Protect wetlands, forests and fragile slopes; regulate mining, quarrying and construction; involve communities in monitoring.']),
    ],
    ['Survey land capability', 'Identify degradation risk', 'Select agronomic / engineering / biological measures', 'Implement with community participation', 'Monitor soil and vegetation recovery']
  ),
  'soil-degradation-factors': a(
    'Soil degradation is the decline in soil quality and productive capacity caused by physical, chemical or biological deterioration.',
    [
      s('Physical factors', ['Water and wind erosion remove topsoil; compaction reduces pore space and root growth.', 'Waterlogging, crusting, sealing and loss of soil structure reduce infiltration and aeration.']),
      s('Chemical factors', ['Salinisation and sodification can arise from poor irrigation and drainage; acidification may result from leaching, acid-forming fertilisers or other site processes.', 'Nutrient depletion, contamination by industrial wastes, pesticides and heavy metals, and changes in soil pH impair soil functions.']),
      s('Biological and land-use factors', ['Loss of soil organic matter and microbial diversity weakens nutrient cycling and aggregation.', 'Deforestation, overgrazing, repeated intensive tillage, monoculture and removal of crop residues expose soil and reduce resilience.']),
      s('Prevention', ['Maintain vegetation and organic matter, use balanced nutrients, practise crop rotation, manage irrigation and drainage, limit compaction and prevent contamination.', 'Use soil testing and land-capability planning to choose suitable land uses and target restoration.']),
    ],
    ['Unsuitable land use / climate pressure', 'Physical + chemical + biological degradation', 'Reduced soil function and productivity', 'Conservation practices and restoration', 'Monitor soil indicators']
  ),
  'land-use-change': a(
    'Land-use change is the conversion or modification of land from one use to another, such as forest to agriculture, wetland to built-up land or rural land to industry.',
    [
      s('Major drivers', ['Population growth, urbanisation, infrastructure development, agricultural expansion, mining, industrialisation and changing markets drive land conversion.', 'Roads and other linear infrastructure can fragment habitats and encourage further development.']),
      s('Environmental effects', ['Deforestation and habitat conversion reduce biodiversity and carbon storage.', 'Impervious surfaces increase runoff, flood peaks and urban heat; soil sealing removes productive land.', 'Poorly planned cultivation and grazing can increase erosion, salinity and nutrient loss.', 'Wetland loss reduces water purification, flood buffering and habitat functions.']),
      s('Social and economic effects', ['Land conversion can create housing, transport and employment opportunities but may displace communities or reduce access to common resources.', 'Long-term costs include loss of ecosystem services, agricultural productivity and climate resilience.']),
      s('Sustainable planning', ['Use land-use mapping and environmental assessment before major conversion.', 'Prioritise compact development, brownfield reuse, protection of high-value ecosystems, green corridors and community participation.']),
    ],
    ['Land demand and development pressure', 'Conversion of land cover / use', 'Changes to soil, water, carbon and habitat', 'Assess trade-offs and affected communities', 'Plan compactly and protect ecological assets']
  ),
  'soil-conservation-planning': a(
    'Soil conservation and sustainable land-use planning combine field-level practices with land-capability assessment so that land is used without exhausting its soil and ecological functions.',
    [
      s('Soil conservation methods', ['Agronomic: crop rotation, cover crops, mulching, contour farming, strip cropping and conservation tillage.', 'Mechanical: bunding, terracing, check dams, gully plugs, graded channels and slope stabilisation.', 'Biological: afforestation, agroforestry, grass strips, shelter belts and controlled grazing.']),
      s('Principles of sustainable planning', ['Match land use to land capability, soil depth, slope, drainage, climate and ecological sensitivity.', 'Maintain soil cover, organic matter, nutrient balance and water-use efficiency.', 'Protect forests, wetlands, riparian zones and fragile slopes; prevent fragmentation and avoid high-risk development.', 'Include local communities, tenure rights, economic feasibility, monitoring and adaptive management.']),
      s('Implementation cycle', ['Prepare resource inventory and soil/terrain maps; identify degradation and competing demands.', 'Compare land-use alternatives, select conservation measures, implement and monitor measurable indicators.', 'Revise the plan when monitoring shows erosion, declining organic carbon, salinity or other adverse trends.']),
    ],
    ['Land and soil inventory', 'Capability and risk assessment', 'Choose sustainable land use', 'Apply agronomic + engineering + biological measures', 'Monitor and adapt']
  ),
  'water-deficit-surplus': a(
    'A water-surplus basin has water availability exceeding assessed requirements over a defined period, whereas a water-deficit basin cannot meet its demands from dependable local supplies.',
    [
      s('Reasons for basin imbalance', ['Monsoon rainfall is uneven in space and time; river flows vary seasonally and between years.', 'Basin size, topography, storage, groundwater availability and runoff differ.', 'Population, irrigation, industry and urban demand create different levels of pressure.']),
      s('Indian examples', ['The Godavari and Mahanadi systems are commonly identified in planning studies as having substantial monsoon flows in selected reaches.', 'The Krishna, Pennar, Cauvery and Vaigai systems experience significant seasonal or regional water stress; basin status depends on the assessment period, dependable flow and ecological requirements.']),
      s('Planning implications', ['A surplus estimate is not the same as water that can be transferred: environmental flows, existing rights, seasonal timing, storage losses and downstream needs must be considered.', 'Demand management, irrigation efficiency, local storage, groundwater recharge and reuse should be compared with inter-basin transfer options.']),
    ],
    ['Estimate dependable basin supply', 'Assess domestic + irrigation + industrial + ecological demand', 'Classify surplus / deficit for a defined period', 'Evaluate local options and transfer impacts', 'Plan equitable allocation']
  ),
  'conjunctive-water-use': a(
    'Conjunctive use is the coordinated management of surface water and groundwater so that the two sources complement one another and the total water resource is used reliably and sustainably.',
    [
      s('How it works', ['Use canal or river water when it is available and pump groundwater during dry periods or when surface supply is inadequate.', 'During wet periods, excess surface water can be stored in suitable aquifers through managed recharge.', 'In waterlogged areas, controlled groundwater pumping can lower the water table and improve soil aeration.']),
      s('Advantages', ['Improves reliability of irrigation and reduces dependence on a single source.', 'Can reduce waterlogging and salinity in canal-command areas when pumping and drainage are properly managed.', 'Aquifers provide distributed storage and can reduce evaporation losses compared with some surface reservoirs.']),
      s('Requirements and safeguards', ['Monitor groundwater levels, quality, recharge and abstraction; maintain a basin water balance.', 'Prevent over-pumping, seawater intrusion and contamination; coordinate canal releases, pumping schedules and crop demand.', 'Protect environmental flows and ensure equitable access for small farmers and domestic users.']),
    ],
    ['Monsoon / canal water available', 'Use surface water and recharge aquifer', 'Dry season / deficit', 'Pump groundwater in a controlled manner', 'Monitor water levels and quality']
  ),
  'inter-basin-transfer': a(
    'Inter-basin water transfer is the planned movement of water from one river basin to another to address regional or seasonal imbalances, subject to hydrological, ecological, social and economic assessment.',
    [
      s('Objectives', ['Improve water availability for drinking, irrigation and selected industrial uses in water-stressed areas.', 'Use storage and conveyance infrastructure to redistribute water across seasons or regions.', 'Support drought management and, where justified, hydropower or flood moderation.']),
      s('Typical components', ['Reservoirs or diversion structures, canals, tunnels, pumping stations, balancing storages and distribution networks.', 'Feasibility studies estimate dependable flows, costs, energy requirements, land acquisition and operation needs.']),
      s('Benefits and concerns', ['Potential benefits include improved supply reliability and irrigation, but transfers can alter downstream flows and sediment movement.', 'Concerns include displacement, forest and habitat loss, inter-state disputes, water quality changes, invasive species, high costs and climate uncertainty.', 'A transfer is justified only after demand management, local storage, reuse and ecological-flow requirements are considered.']),
    ],
    ['Assess source-basin surplus', 'Assess recipient-basin deficit', 'Study alternatives and impacts', 'Design storage + conveyance', 'Allocate, operate and monitor']
  ),
  'water-system-planning': a(
    'Water-resource system planning is an integrated process for assessing water availability, demand, infrastructure, environmental requirements and allocation over a river basin or region.',
    [
      s('Resource assessment', ['Map rainfall, runoff, rivers, reservoirs, aquifers, water quality and seasonal variability.', 'Use dependable yield and drought/flood records rather than relying only on average annual rainfall.']),
      s('Demand assessment', ['Estimate domestic, agricultural, industrial, energy and ecosystem water requirements.', 'Account for population growth, cropping patterns, efficiency, return flows and future climate uncertainty.']),
      s('Planning factors', ['Technical: topography, geology, storage, conveyance, treatment and energy requirements.', 'Economic: capital and operating costs, benefits, affordability and lifecycle maintenance.', 'Environmental: ecological flows, wetlands, water quality, sediment, biodiversity and cumulative impacts.', 'Social and institutional: equity, rights, displacement, inter-state coordination, participation and governance.']),
      s('Implementation and review', ['Compare supply augmentation with demand management, reuse, recharge and conservation.', 'Set measurable targets, monitor water quantity and quality and revise allocation as conditions change.']),
    ],
    ['Inventory water resources', 'Forecast sector-wise demand', 'Evaluate alternatives and constraints', 'Select integrated basin plan', 'Implement + monitor + revise']
  ),
  'agricultural-water-use': a(
    'Agriculture is a major water-using sector. Efficient agricultural water management aims to deliver the required water to crops while reducing conveyance, application and operational losses.',
    [
      s('Irrigation methods', ['Surface irrigation distributes water over the soil by gravity through basins, borders or furrows; it is relatively simple but can lose water through runoff and deep percolation if poorly managed.', 'Sprinkler irrigation applies water under pressure as droplets and is suitable for many soils and uneven fields, but wind and evaporation can reduce efficiency.', 'Drip or micro-irrigation delivers water near the root zone through emitters and can reduce evaporation and runoff when designed and maintained properly.']),
      s('Other water practices', ['Rainwater harvesting, farm ponds, check dams and recharge structures store or infiltrate seasonal runoff.', 'Mulching, conservation tillage, laser land levelling, soil-moisture scheduling and drought-tolerant crops reduce demand.']),
      s('Good management', ['Schedule irrigation according to crop stage, soil moisture and weather rather than fixed habits.', 'Maintain canals and pipes, prevent leakage, monitor salinity and drainage and avoid over-irrigation.', 'Use crop planning and water budgeting at farm and basin levels.']),
    ],
    ['Assess crop water need', 'Choose suitable irrigation method', 'Schedule by soil moisture and crop stage', 'Reduce conveyance and field losses', 'Measure water productivity']
  ),
  'hydrological-cycle': a(
    'The hydrological cycle is the continuous circulation of water between the atmosphere, land and oceans, driven mainly by solar energy and gravity.',
    [
      s('Main processes', ['Evaporation transfers water from oceans, rivers, lakes and soil to the atmosphere; transpiration releases water vapour from plants.', 'Condensation forms cloud droplets as moist air cools; precipitation returns water as rain, snow or hail.', 'Interception stores rainfall temporarily on vegetation; infiltration allows water to enter the soil and percolation moves it deeper.', 'Surface runoff flows to streams and rivers; groundwater flow returns water to springs, rivers and oceans.']),
      s('Importance', ['Maintains freshwater renewal, soil moisture, river flow and groundwater recharge.', 'Redistributes heat and influences weather, climate, ecosystems and human water supply.', 'Land cover, urbanisation, dams, groundwater pumping and climate change can alter local components of the cycle.']),
    ],
    ['Evaporation + transpiration', 'Condensation and cloud formation', 'Precipitation', 'Infiltration + percolation / runoff', 'Groundwater and river flow to oceans']
  ),
  'peninsular-river-linking': a(
    'The Peninsular component of India’s river-linking concept proposes selected links among rivers of the southern and central peninsula to transfer water from assessed surplus reaches to deficit regions.',
    [
      s('Broad concept', ['The component is planned around major east-flowing and west-flowing river systems and possible links between selected basins.', 'Proposals have included links involving Mahanadi, Godavari, Krishna, Pennar, Cauvery and Vaigai systems, with exact alignments and status depending on project appraisal.']),
      s('Intended benefits', ['Supplement irrigation and drinking-water supply in selected deficit areas.', 'Improve drought resilience and potentially provide hydropower or flood-management benefits where site conditions permit.']),
      s('Issues', ['Inter-state agreements, dependable surplus assessment, environmental flows, ecological impacts, displacement, forest loss, cost, energy for pumping and climate variability.', 'A link must not transfer water that is already required for downstream communities, wetlands, estuaries or river health.']),
    ],
    ['Identify source and recipient basins', 'Estimate dependable flows and ecological needs', 'Assess alternatives and impacts', 'Plan selected storage and link canals', 'Obtain agreements and monitor operation']
  ),
  'groundwater-recharge': a(
    'Groundwater recharge is the process by which water moves from the land surface into an aquifer. Artificial or managed recharge increases infiltration or directs water into suitable underground formations.',
    [
      s('Surface spreading methods', ['Percolation tanks, recharge ponds, spreading basins and check dams hold runoff long enough for infiltration.', 'Contour bunds and nala bunds slow runoff and improve soil-water infiltration in suitable catchments.']),
      s('Subsurface methods', ['Recharge shafts and pits convey filtered runoff through less-permeable surface layers to permeable strata.', 'Recharge wells or injection wells introduce treated water directly into suitable aquifers after hydrogeological assessment.']),
      s('Rooftop and local systems', ['Roof runoff can be directed through a first-flush arrangement and filter into a recharge pit, trench or well.', 'Abandoned or suitably modified wells may be used only after water-quality and safety checks.']),
      s('Planning and maintenance', ['Assess aquifer geology, water quality, recharge capacity and groundwater direction before construction.', 'Remove silt, maintain filters and monitor water levels and quality; avoid recharge of contaminated runoff.']),
    ],
    ['Capture rainfall / runoff', 'Remove debris and silt', 'Filter and direct water', 'Infiltrate through pit / pond / shaft / well', 'Monitor aquifer level and quality']
  ),
  'water-degradation': a(
    'Water-resource degradation is the decline in water quantity, quality or ecological condition, reducing its suitability for human use and ecosystem functioning.',
    [
      s('Pollution sources', ['Domestic sewage adds pathogens and organic matter when untreated.', 'Industrial effluents may contain toxic chemicals, metals, acids, oils and heat.', 'Agricultural runoff carries fertilisers, pesticides, sediment and animal waste.', 'Solid waste dumping, mining, construction and urban stormwater add contaminants and sediment.']),
      s('Overuse and physical changes', ['Excessive surface-water diversion and groundwater pumping reduce flows, lower water tables and may cause land subsidence or saline intrusion.', 'Dams, channel modification and encroachment can alter sediment transport, floodplains and aquatic habitats.']),
      s('Effects and controls', ['Eutrophication, oxygen depletion, disease, biodiversity loss and higher treatment costs can result.', 'Treat sewage and industrial effluent, reduce farm runoff, protect catchments, enforce discharge standards, reuse water and monitor water quality.']),
    ],
    ['Pollution / over-abstraction / habitat alteration', 'Change in water quality and flow', 'Human and ecosystem impacts', 'Prevent at source and treat effluent', 'Monitor basin condition']
  ),
  'river-linking-benefits-issues': a(
    'River linking is the transfer of water between river systems through engineered links. Its potential benefits must be balanced against basin ecology, social impacts and long-term water availability.',
    [
      s('Potential benefits', ['Can supplement irrigation and drinking-water supply in selected water-deficit areas.', 'May improve drought resilience and provide storage or hydropower opportunities.', 'Could moderate some flood peaks if reservoirs and operating rules are appropriately designed.']),
      s('Technical and economic issues', ['Large canals, tunnels, dams and pumping stations require high capital, energy and maintenance costs.', 'Water availability varies with monsoon conditions and climate change; projected surplus may not occur every year.']),
      s('Environmental and social issues', ['Submergence, forest loss, habitat fragmentation, altered sediment and fish migration, and changed downstream flows.', 'Displacement, livelihood loss, inter-state disputes, water rights and impacts on delta and estuary systems.', 'A fair appraisal compares river linking with local watershed management, demand reduction, reuse and groundwater recharge.']),
    ],
    ['Basin water imbalance', 'Proposal for transfer', 'Hydrological + ecological + social appraisal', 'Compare alternatives and costs', 'Decision, safeguards and monitoring']
  ),
  'naaqs': a(
    'National Ambient Air Quality Standards (NAAQS) specify permissible concentrations of selected pollutants in outdoor air over defined averaging periods to protect human health and the environment.',
    [
      s('Indian standards framework', ['India’s revised NAAQS were notified by the Central Pollution Control Board on 18 November 2009 and cover 12 pollutants: SO₂, NO₂, PM₁₀, PM₂.₅, O₃, lead, CO, NH₃, benzene, benzo(a)pyrene, arsenic and nickel.', 'For industrial, residential, rural and other areas: SO₂ annual 50 and 24-hour 80 µg/m³; NO₂ annual 40 and 24-hour 80 µg/m³; PM₁₀ annual 60 and 24-hour 100 µg/m³; PM₂.₅ annual 40 and 24-hour 60 µg/m³.', 'Other short-term limits: O₃ 100 µg/m³ over 8 hours and 180 µg/m³ over 1 hour; CO 2 mg/m³ over 8 hours and 4 mg/m³ over 1 hour; lead 0.50 µg/m³ annual and 1.0 µg/m³ over 24 hours; NH₃ 100 µg/m³ annual and 400 µg/m³ over 24 hours.', 'Annual limits: benzene 5 µg/m³; benzo(a)pyrene 1 ng/m³; arsenic 6 ng/m³; nickel 20 ng/m³. For ecologically sensitive areas, the annual SO₂ limit is 20 µg/m³ and annual NO₂ is 30 µg/m³; other listed limits are the same as the general area values.']),
      s('Importance and use', ['Standards provide a basis for monitoring, comparing locations, identifying non-attainment areas and planning pollution-control measures.', 'They support public-health protection, regulatory assessment and evaluation of air-quality trends.']),
      s('Compliance and exam presentation', ['Annual arithmetic means require at least 104 measurements in a year at a site, taken twice a week at uniform intervals. Applicable 24-hour, 8-hour or 1-hour values are to comply 98% of the time; the permitted 2% exceedance must not occur on two consecutive monitoring days.', 'Always write the pollutant, unit and averaging period together. Source: CPCB Revised National Ambient Air Quality Standards notification dated 18 November 2009.']),
    ],
    ['CPCB notifies 12-pollutant standards', 'Monitor with prescribed methods and averaging periods', 'Compare annual and short-term concentrations', 'Check annual completeness and 98% compliance rule', 'Investigate exceedances and plan emission controls'],
    'supplementary'
  ),
  'aqi': a(
    'The Air Quality Index (AQI) converts measured concentrations of major air pollutants into a single category that communicates the likely health concern to the public.',
    [
      s('Pollutants and calculation', ['India’s national AQI considers PM₁₀, PM₂.₅, nitrogen dioxide, sulphur dioxide, carbon monoxide, ozone, ammonia and lead, subject to data availability and prescribed averaging periods.', 'A sub-index is calculated for each pollutant with valid data; the overall AQI is generally determined by the highest pollutant sub-index.']),
      s('Indian AQI categories', ['Good: 0–50; Satisfactory: 51–100; Moderately Polluted: 101–200.', 'Poor: 201–300; Very Poor: 301–400; Severe: 401–500.']),
      s('Health communication', ['As AQI increases, health risk and the likelihood of symptoms increase, especially for children, older adults and people with heart or lung disease.', 'Public advisories recommend reducing prolonged or strenuous outdoor activity at higher categories and following official health guidance.']),
    ],
    ['Measure ambient pollutants', 'Calculate pollutant sub-indices', 'Select highest valid sub-index', 'Assign AQI category', 'Communicate health advice']
  ),
  'rock-forming-minerals': a(
    'Rock-forming minerals are naturally occurring crystalline substances that make up rocks. Quartz, mica, feldspar and amphibole are common silicate minerals.',
    [
      s('Quartz', ['Quartz is silicon dioxide (SiO₂), commonly hard, resistant to weathering and found in igneous, metamorphic and sedimentary rocks.', 'It occurs in granite, sandstone and many veins; its hardness and chemical resistance make it persistent in sediments.']),
      s('Feldspar', ['Feldspars are a major group of aluminosilicate minerals containing potassium, sodium or calcium.', 'They are abundant in igneous rocks such as granite and weather to form clay minerals.']),
      s('Mica', ['Micas are sheet silicates with perfect basal cleavage, splitting into thin flexible sheets.', 'Muscovite is commonly light-coloured and biotite is dark; both occur in many granites and metamorphic rocks.']),
      s('Amphibole', ['Amphiboles are double-chain silicate minerals, commonly dark and elongated or prismatic.', 'Hornblende is a common amphibole in intermediate and metamorphic rocks; amphiboles contain hydroxyl groups and complex calcium, sodium, iron and magnesium compositions.']),
    ],
    ['Magma / metamorphic processes', 'Crystallisation of silicate minerals', 'Quartz + feldspar + mica + amphibole assemble into rocks', 'Weathering releases mineral grains', 'Sediment and soil formation'],
    'supplementary'
  ),
  'weathering': a(
    'Weathering is the breakdown and alteration of rocks and minerals at or near Earth’s surface without necessarily transporting the resulting material.',
    [
      s('Physical or mechanical weathering', ['Temperature changes cause expansion and contraction; repeated stress may produce granular disintegration or exfoliation.', 'Freeze–thaw action expands water in cracks and can widen fractures.', 'Salt crystallisation, unloading, abrasion by wind or water and root wedging can also fragment rock.']),
      s('Chemical and biogeochemical weathering', ['Water, oxygen, carbon dioxide and organic acids react with minerals through dissolution, hydrolysis, oxidation, hydration and carbonation.', 'Plants, microbes and soil organisms release organic acids and carbon dioxide, alter pH and promote mineral transformation.', 'Feldspar may hydrolyse to clay minerals; iron-bearing minerals may oxidise; soluble minerals may dissolve and be carried away.']),
      s('Factors and significance', ['Climate, temperature, rainfall, rock composition, fractures, slope, vegetation and time control weathering rates.', 'Weathering forms regolith and soil, releases nutrients, changes landscape form and influences groundwater and sediment supply.']),
    ],
    ['Exposed rock', 'Physical fragmentation', 'Water + gases + organic acids react with minerals', 'Altered minerals and regolith form', 'Soil development and sediment transport'],
    'supplementary'
  ),
  'rock-cycle': a(
    'The rock cycle describes the continuous transformation among igneous, sedimentary and metamorphic rocks through melting, cooling, weathering, erosion, deposition, burial, heat and pressure.',
    [
      s('Igneous rocks', ['Magma or lava cools and crystallises to form intrusive or extrusive igneous rocks.', 'Examples include granite (intrusive) and basalt (extrusive).']),
      s('Sedimentary rocks', ['Weathering produces sediment; erosion and transport move it; deposition, compaction and cementation form sedimentary rocks.', 'Examples include sandstone, shale and limestone.']),
      s('Metamorphic rocks', ['Existing rocks change mineralogy and texture under heat, pressure and chemically active fluids without complete melting.', 'Examples include slate, marble and gneiss.']),
      s('Cycle pathways', ['Any rock type may be uplifted and weathered, buried and metamorphosed, or melted to form magma.', 'The cycle has multiple pathways and does not proceed in one fixed sequence.']),
    ],
    ['Magma', 'Cooling and crystallisation → igneous rock', 'Weathering + erosion + deposition + lithification → sedimentary rock', 'Heat + pressure → metamorphic rock', 'Melting → magma'],
    'supplementary'
  ),
  'mineral-conservation': a(
    'Mineral conservation means using mineral resources efficiently, reducing extraction losses and ensuring that finite deposits are managed responsibly.',
    [
      s('Efficient extraction and processing', ['Use improved exploration, mine planning and beneficiation to reduce waste rock and improve recovery.', 'Adopt safer, energy-efficient processes and prevent contamination of soil and water.']),
      s('Reuse and recycling', ['Recover metals from scrap, electronic waste, vehicles and industrial residues.', 'Design products for durability, repair, disassembly and material recovery; promote substitution where suitable.']),
      s('Mine-site management', ['Control overburden, tailings, dust, drainage and hazardous residues.', 'Progressively rehabilitate mined land, restore vegetation and monitor water quality after closure.']),
      s('Governance and planning', ['Use transparent resource accounting, environmental clearance, community consultation and enforcement of mine-safety and environmental rules.', 'Balance present needs with intergenerational equity and ecological limits.']),
    ],
    ['Explore and plan responsibly', 'Extract with high recovery and low waste', 'Reuse and recycle minerals', 'Rehabilitate mine sites', 'Monitor and regulate']
  ),
  'climate-disturbance': a(
    'Climate is influenced by natural processes and human activities. Disturbances alter the Earth’s energy balance, atmospheric composition, ocean circulation or land surface.',
    [
      s('Natural agents', ['Variations in solar output influence the energy received by Earth.', 'Volcanic eruptions inject aerosols and gases into the atmosphere and can cause short-term cooling or other effects.', 'Orbital variations alter the distribution of solar energy over long timescales.', 'Ocean–atmosphere circulation patterns such as El Niño and La Niña influence regional temperature and rainfall.']),
      s('Anthropogenic agents', ['Burning fossil fuels increases greenhouse gases and contributes to warming.', 'Deforestation and land-use change alter carbon storage, albedo and evapotranspiration.', 'Agriculture releases methane and nitrous oxide; industrial processes and waste add greenhouse gases and aerosols.', 'Urbanisation changes surface reflectivity, heat storage and local drainage.']),
      s('Climate and biodiversity link', ['Changes in temperature, rainfall and extreme events shift habitats, species ranges, breeding seasons and ecosystem processes.', 'Reducing emissions and protecting resilient ecosystems can limit risks.']),
    ],
    ['Natural variability + human forcing', 'Changes in greenhouse gases / aerosols / land cover', 'Energy balance and circulation change', 'Temperature and rainfall patterns shift', 'Ecosystem and human impacts']
  ),
  'wildlife-sanctuaries': a(
    'A wildlife sanctuary is a legally protected area established to conserve wild animals, their habitats and associated ecological processes. Human activities are regulated to protect wildlife.',
    [
      s('Examples in India', ['Vedanthangal Bird Sanctuary in Tamil Nadu protects important waterbird habitat.', 'Ranganathittu Bird Sanctuary in Karnataka protects river-island and wetland habitats.', 'Wayanad Wildlife Sanctuary in Kerala forms part of a larger Western Ghats landscape.', 'Bhadra Wildlife Sanctuary in Karnataka protects forest and wildlife habitats; sanctuary boundaries and permitted activities are governed by law.']),
      s('Conservation functions', ['Protect breeding, feeding and migration habitats and reduce hunting and disturbance.', 'Support habitat restoration, fire management, invasive-species control, research and wildlife monitoring.', 'Provide opportunities for regulated education and nature interpretation.']),
      s('Management requirements', ['Management plans should address local threats, habitat connectivity, human–wildlife conflict, community livelihoods and law enforcement.', 'Avoid presenting a sanctuary as a zoo: sanctuaries conserve wildlife in natural habitats.']),
    ],
    ['Identify important habitat', 'Notify protected area and boundaries', 'Regulate harmful activities', 'Restore habitat and monitor wildlife', 'Engage local communities'],
    'supplementary'
  ),
  'medicinal-plants-drugs': a(
    'Biodiversity provides plants and other organisms that contain bioactive compounds used in traditional and modern medicines. Conservation protects potential sources of future drugs.',
    [
      s('Examples of plant-derived drugs', ['Quinine from Cinchona bark has been used as an antimalarial.', 'Artemisinin from Artemisia annua is an important antimalarial compound.', 'Taxol (paclitaxel), first isolated from Pacific yew, is used in cancer treatment.', 'Reserpine from Rauvolfia serpentina has been used in treating hypertension and other conditions.', 'Morphine from opium poppy is a potent analgesic; its use is medically controlled.']),
      s('Value of biodiversity', ['Plants provide lead compounds for drug discovery, pharmaceutical research and traditional healthcare.', 'Genetic diversity allows selection and improvement of medicinal species and supports resilience to pests and climate stress.']),
      s('Sustainable use', ['Protect natural habitats, cultivate medicinal plants, prevent illegal harvesting and ensure benefit-sharing with local and indigenous communities.', 'Scientific validation, quality control and conservation are essential; traditional use alone does not establish safety or effectiveness.']),
    ],
    ['Biodiverse habitat', 'Medicinal species and bioactive compounds', 'Research and validation', 'Responsible cultivation and regulated use', 'Conservation and benefit-sharing'],
    'supplementary'
  ),
  'zoological-gardens': a(
    'A zoological garden is a managed ex-situ conservation facility where wild animals are maintained under human care for conservation breeding, education, research and public awareness.',
    [
      s('Conservation roles', ['Participate in coordinated breeding programmes for threatened species and maintain assurance populations.', 'Support veterinary care, nutrition, behavioural enrichment and scientific research.', 'Provide education about biodiversity, habitat loss, illegal wildlife trade and conservation.']),
      s('Good management', ['Provide species-appropriate enclosures, social groupings, shelter, enrichment, hygiene and veterinary monitoring.', 'Maintain accurate animal records, genetic management and emergency plans.', 'Prioritise animal welfare and conservation outcomes rather than entertainment alone.']),
      s('Limitations and relationship to in-situ conservation', ['Zoos cannot replace functioning natural ecosystems or protect all ecological interactions.', 'Reintroduction is possible only when habitat threats are addressed and animals are suitable for release.', 'Ex-situ programmes complement protected areas, habitat restoration and community-based conservation.']),
    ],
    ['Threatened species identified', 'Coordinated ex-situ care and breeding', 'Education + research + genetic management', 'Reintroduction only when suitable', 'Complement in-situ habitat protection'],
    'supplementary'
  ),
  'wildlife-conservation': a(
    'Wildlife conservation is the protection and sustainable management of wild species and their habitats so that populations, ecological roles and genetic diversity persist.',
    [
      s('Need for conservation', ['Wildlife maintains food webs, pollination, seed dispersal, pest control and ecosystem stability.', 'Species provide cultural, scientific, economic and ethical value.', 'Habitat loss, poaching, pollution, invasive species and climate change threaten populations.']),
      s('In-situ methods', ['National parks, wildlife sanctuaries, conservation reserves and community reserves protect species in natural habitats.', 'Habitat corridors, restoration, anti-poaching patrols, fire management and control of invasive species improve survival.']),
      s('Ex-situ and community methods', ['Zoos, rescue centres, captive breeding, gene banks and seed banks support selected threatened species.', 'Community participation, sustainable livelihoods, conflict mitigation and awareness improve long-term conservation.']),
      s('Monitoring', ['Use population surveys, camera traps, habitat mapping, genetic tools and threat monitoring to evaluate outcomes.', 'Conservation plans should be adaptive and include local communities and scientific review.']),
    ],
    ['Identify threatened species and causes', 'Protect natural habitat (in-situ)', 'Use ex-situ support where necessary', 'Engage communities and reduce conflict', 'Monitor populations and adapt management']
  ),
  'ecosystem-components': a(
    'An ecosystem is a functional unit in which living organisms interact with each other and with the non-living environment through energy flow and nutrient cycling.',
    [
      s('Abiotic components', ['Climatic factors include sunlight, temperature, rainfall, humidity and wind.', 'Edaphic and inorganic factors include soil, water, air, minerals, pH and dissolved nutrients.', 'Organic substances include carbohydrates, proteins, lipids and humic materials.']),
      s('Biotic components', ['Producers, such as green plants and algae, convert solar energy into chemical energy.', 'Consumers obtain energy by feeding on producers or other consumers; they may be herbivores, carnivores or omnivores.', 'Decomposers and detritivores break down dead organic matter and recycle nutrients.']),
      s('Ecosystem functions', ['Energy flows through trophic levels and is lost as heat at each transfer.', 'Nutrients cycle between organisms and the physical environment through decomposition and biogeochemical cycles.', 'Food chains, food webs and ecological pyramids describe feeding relationships and trophic structure.']),
    ],
    ['Sunlight + abiotic environment', 'Producers', 'Primary / secondary consumers', 'Decomposers act on dead matter', 'Nutrients return to soil and water']
  ),
  'biodiversity-conservation-need': a(
    'Biodiversity conservation is necessary to maintain ecological processes, ecosystem services, genetic resources and the benefits that people derive from living organisms.',
    [
      s('Ecological need', ['Biodiversity supports food webs, nutrient cycling, soil formation, pollination, water purification and climate regulation.', 'Genetic variation increases the capacity of populations to adapt to disease and environmental change.']),
      s('Economic and social need', ['Biodiversity provides food, medicines, fibres, timber, fisheries, livelihoods and genetic material for crop and livestock improvement.', 'It supports cultural identity, recreation, education, tourism and scientific discovery.']),
      s('Ethical and intergenerational need', ['Species and ecosystems have intrinsic value; conservation prevents avoidable extinctions.', 'Maintaining biodiversity preserves options and resources for future generations.']),
      s('Approaches', ['Protect habitats, restore degraded ecosystems, reduce overexploitation and pollution, control invasive species and integrate conservation into land-use planning.']),
    ],
    ['Biodiversity', 'Ecosystem functions and services', 'Human well-being and resilience', 'Reduce threats and conserve habitats', 'Benefits retained for future generations']
  ),
  'biodiversity-threats': a(
    'Biodiversity threats are pressures that reduce species abundance, genetic diversity, habitat quality or ecosystem integrity.',
    [
      s('Habitat loss and fragmentation', ['Conversion of forests, wetlands, grasslands and coastal habitats for agriculture, roads, mining and urbanisation removes living space.', 'Fragmentation isolates populations, restricts movement and reduces gene flow.']),
      s('Overexploitation and illegal trade', ['Unsustainable hunting, fishing, logging and collection reduce populations faster than they can recover.', 'Wildlife trafficking threatens species and can spread disease.']),
      s('Pollution and invasive species', ['Pesticides, plastics, sewage, industrial chemicals and nutrient runoff damage organisms and habitats.', 'Invasive species may outcompete, prey upon or introduce disease to native species.']),
      s('Climate change and disturbance', ['Warming, altered rainfall, ocean acidification, extreme events and sea-level rise shift or destroy habitats.', 'Fires, storms and droughts may be natural, but human land use can intensify their impacts.']),
      s('Control measures', ['Protect and reconnect habitats, enforce wildlife laws, restore ecosystems, control invasive species and reduce pollution.', 'Promote sustainable production, community participation, monitoring and climate-resilient conservation.']),
    ],
    ['Habitat conversion + overuse + pollution + invasives + climate stress', 'Population decline and fragmentation', 'Loss of genetic and ecosystem diversity', 'Protection + restoration + sustainable use']
  ),
  'gene-banks-restoration-social-forestry': a(
    'Gene banks, ecological restoration, social forestry and the study of lotic and lentic ecosystems are complementary approaches and concepts used in biodiversity conservation.',
    [
      s('Gene banks', ['Gene banks conserve genetic material such as seeds, pollen, tissues, DNA, sperm or ova under controlled conditions.', 'They preserve genetic diversity for research, breeding, restoration and future use; viability and genetic integrity must be monitored.']),
      s('Ecological restoration', ['Restoration assists the recovery of degraded, damaged or destroyed ecosystems.', 'Actions include removing stressors, restoring hydrology, controlling invasive species, re-establishing native vegetation and monitoring ecosystem functions.']),
      s('Social forestry', ['Social forestry involves tree planting and management with local communities on village commons, farm boundaries, roadsides and degraded lands.', 'It can supply fuelwood, fodder and small timber, reduce pressure on natural forests and improve soil and microclimate when species and tenure are appropriate.']),
      s('Lotic and lentic ecosystems', ['Lotic ecosystems contain flowing water, such as rivers and streams; current, oxygen and substrate influence organisms.', 'Lentic ecosystems contain standing or slow-moving water, such as lakes and ponds; light, depth, temperature and nutrient status shape communities.']),
    ],
    ['Conserve genes ex-situ', 'Restore damaged habitats', 'Community tree management', 'Protect flowing (lotic) and standing (lentic) waters', 'Monitor biodiversity outcomes']
  ),
  'oxygen-cycle': a(
    'The oxygen cycle is the movement of oxygen among the atmosphere, biosphere, hydrosphere and lithosphere through photosynthesis, respiration, decomposition, combustion and chemical reactions.',
    [
      s('Photosynthesis', ['Green plants, algae and cyanobacteria release molecular oxygen while using light energy to convert carbon dioxide and water into organic matter.', 'Photosynthesis is the major biological source of atmospheric oxygen.']),
      s('Respiration and decomposition', ['Organisms use oxygen during aerobic respiration to release energy from organic compounds.', 'Decomposers consume oxygen while breaking down organic matter; oxygen demand can become high in polluted water.']),
      s('Combustion and oxidation', ['Burning biomass and fossil fuels consumes oxygen and produces carbon dioxide and water vapour.', 'Oxidation of minerals and other chemical processes also exchange oxygen with rocks, soil and water.']),
      s('Importance', ['The cycle maintains oxygen availability for aerobic life and is linked closely with the carbon cycle.', 'Deforestation, pollution and changes in aquatic productivity can alter local oxygen balance.']),
    ],
    ['Photosynthesis releases O₂', 'Respiration consumes O₂', 'Decomposition consumes O₂', 'Combustion and oxidation consume O₂', 'Oxygen exchanges among air, water and land']
  ),
  'hydropower-eia-clearance': a(
    'Environmental Impact Assessment for a hydropower project identifies likely environmental and social effects before decisions are made and informs the environmental clearance process under the applicable Indian framework.',
    [
      s('Project screening and applicability', ['Identify project location, capacity, river basin, components and applicable EIA Notification schedule entry and amendments.', 'Determine the competent appraisal authority and whether prior environmental clearance, forest clearance, wildlife approvals or other permissions apply.']),
      s('Scoping and baseline study', ['Obtain Terms of Reference where required and study hydrology, sediment, geology, seismicity, forests, biodiversity, water quality, land use and affected communities.', 'Consider cumulative impacts of other projects in the same basin and climate-related risks.']),
      s('Impact assessment and consultation', ['Assess submergence, displacement, downstream flow changes, fish migration, erosion, landslides, construction impacts and associated roads/transmission lines.', 'Prepare alternatives and mitigation measures; undertake public consultation where required by the applicable rules.']),
      s('Appraisal, decision and compliance', ['Submit the EIA/EMP and supporting documents for expert appraisal; the authority may seek clarification or additional studies.', 'If clearance is granted, comply with conditions, environmental-flow requirements, rehabilitation measures, monitoring and periodic reporting.']),
    ],
    ['Project proposal', 'Screening and category / authority check', 'Scoping and baseline studies', 'EIA + alternatives + EMP', 'Public consultation where applicable', 'Expert appraisal and decision', 'Compliance monitoring'],
    'supplementary'
  ),
  'climate-change-indicators': a(
    'Climate-change indicators are measurable observations that show long-term changes in the climate system and its impacts on land, oceans, ice and living systems.',
    [
      s('Atmospheric and temperature indicators', ['Rising global mean surface temperature and increasing frequency or intensity of many heat extremes.', 'Increasing atmospheric greenhouse-gas concentrations and changes in the Earth’s energy balance.']),
      s('Cryosphere and ocean indicators', ['Retreating glaciers, declining ice sheets, reduced snow cover and shrinking Arctic sea ice.', 'Sea-level rise due to ocean thermal expansion and addition of water from melting land ice.', 'Ocean warming, marine heatwaves and ocean acidification.']),
      s('Hydrological and ecological indicators', ['Changes in precipitation patterns, drought conditions, heavy rainfall and river flow.', 'Shifts in species ranges, flowering and migration timing, coral bleaching and ecosystem stress.']),
      s('Use of indicators', ['Long-term datasets and multiple indicators are needed to distinguish climate trends from short-term natural variability.', 'Indicators support adaptation planning, risk assessment and evaluation of mitigation policies.']),
    ],
    ['Measure atmosphere + temperature', 'Observe ice and sea level', 'Track rainfall and extremes', 'Monitor ecosystems', 'Compare long-term trends']
  ),
  'global-warming-health': a(
    'Global warming affects health directly through heat and extreme events and indirectly through air quality, infectious disease, food and water security and disruption of health services.',
    [
      s('Direct impacts', ['Heatwaves can cause dehydration, heat exhaustion, heatstroke and worsening of cardiovascular or kidney conditions.', 'Floods, storms, droughts and wildfires cause injuries, deaths, displacement and disruption of essential services.']),
      s('Indirect impacts', ['Warmer conditions and changing rainfall can alter the distribution and seasonality of vector-borne diseases such as malaria and dengue.', 'Drought and crop stress can affect food availability and nutrition; floods can contaminate drinking-water sources.', 'Wildfire smoke, dust and high temperatures can worsen respiratory and cardiovascular health.']),
      s('Vulnerable groups and responses', ['Outdoor workers, older adults, infants, people with chronic illness and low-income communities may face higher exposure or lower adaptive capacity.', 'Heat-health action plans, early warnings, resilient healthcare, safe water, urban shade, clean energy and disease surveillance reduce risk.']),
    ],
    ['Rising temperature and extremes', 'Heat stress + disasters', 'Disease / food / water / air-quality pathways', 'Unequal impacts on vulnerable groups', 'Adaptation and public-health preparedness']
  ),
  'eia-project-categories': a(
    'India’s EIA Notification, 2006, as amended, requires prior environmental clearance for specified categories of projects and activities listed in its Schedule, subject to thresholds, conditions and competent authorities.',
    [
      s('Major project groups', ['Mining of minerals, extraction of natural resources and certain offshore or onshore projects.', 'River valley, hydropower, irrigation and other specified water-resource projects.', 'Thermal power plants, nuclear power projects and other specified power-sector activities.', 'Metallurgical, cement, chemical, petrochemical, petroleum, fertiliser and other listed industrial projects.', 'Ports, harbours, airports, highways and other specified infrastructure projects.', 'Building, construction and area-development or township projects meeting applicable thresholds.', 'Specified waste-management facilities and other activities included in the current Schedule.']),
      s('Category and authority', ['Category A projects are appraised at the central level by MoEFCC with the relevant Expert Appraisal Committee.', 'Category B projects are generally appraised at state level through SEIAA and SEAC, with applicable sub-categorisation and conditions.']),
      s('Important qualification', ['The exact project entry, capacity threshold, location criteria, general conditions and amendments determine applicability.', 'Do not treat a broad sector name as an automatic clearance rule; consult the current official Schedule and amendments for a real project.']),
    ],
    ['Identify project and capacity', 'Check current EIA Schedule and amendments', 'Determine category and competent authority', 'Complete required studies and consultation', 'Appraisal and prior clearance decision'],
    'supplementary'
  ),
  'thermal-plant-eia': a(
    'EIA is important for a thermal power plant because construction and operation can affect air, water, land, ecology and nearby communities. Assessment allows impacts to be predicted and managed before approval.',
    [
      s('Potential impacts', ['Stack emissions may include particulate matter, sulphur dioxide and nitrogen oxides; greenhouse-gas emissions contribute to climate change.', 'Fly ash and bottom ash require safe collection, utilisation and disposal.', 'Cooling-water withdrawal and discharge can affect water availability and aquatic ecosystems.', 'Coal handling, transport, land clearing, noise and traffic can affect nearby communities and habitats.']),
      s('Assessment and mitigation', ['Study baseline air, water, soil, noise, ecology, land use and socio-economic conditions.', 'Select cleaner fuels and efficient technology where feasible; install suitable particulate and gas-emission controls.', 'Provide closed-loop or efficient cooling where appropriate, wastewater treatment, ash management and greenbelt development.', 'Prepare an environmental management plan with monitoring, emergency response and community engagement.']),
      s('Decision and monitoring', ['EIA informs site selection, design alternatives, environmental clearance conditions and post-clearance compliance.', 'Continuous monitoring and transparent reporting help verify that emission, discharge and waste controls work as intended.']),
    ],
    ['Project proposal and baseline study', 'Predict air / water / land / social impacts', 'Compare alternatives', 'Install emission + water + ash controls', 'Clearance conditions and monitoring'],
    'supplementary'
  ),
  'global-warming-effects': a(
    'Global warming is the long-term increase in Earth’s average surface temperature, mainly caused by the enhanced greenhouse effect from human activities.',
    [
      s('Physical effects', ['More frequent or intense heat extremes in many regions and changes in rainfall patterns.', 'Melting glaciers and ice sheets contribute to sea-level rise; ocean warming also expands seawater.', 'Some regions experience increased drought risk while others face heavier precipitation and flooding.']),
      s('Environmental effects', ['Species ranges and seasonal behaviour change; coral reefs and other sensitive ecosystems face heat stress.', 'Agriculture, forests, freshwater resources and coastal systems are affected by changing temperature and rainfall.', 'Extreme events can damage infrastructure and reduce ecosystem resilience.']),
      s('Responses', ['Mitigation reduces greenhouse-gas emissions through clean energy, efficiency, forest protection and lower-emission transport.', 'Adaptation includes heat action plans, resilient infrastructure, water conservation, climate-smart agriculture and ecosystem restoration.']),
    ],
    ['Greenhouse-gas increase', 'Enhanced heat trapping', 'Temperature and climate patterns change', 'Ecosystem + water + food + health impacts', 'Mitigation and adaptation']
  ),
  'climate-biodiversity': a(
    'Climate change affects biodiversity by altering temperature, rainfall, seasonality, ocean conditions and the frequency of extreme events, thereby changing habitats and species interactions.',
    [
      s('Species and habitat responses', ['Species may shift their ranges towards higher latitudes or elevations as suitable climate zones move.', 'Species unable to disperse or adapt may experience reduced survival, population decline or local extinction.', 'Sea-level rise and changing rainfall can reduce wetlands, coastal habitats and freshwater ecosystems.']),
      s('Ecological timing and interactions', ['Flowering, breeding, migration and emergence may shift in time, creating mismatches between interacting species.', 'Changes in predator–prey, pollinator–plant and host–pathogen relationships can disrupt food webs.']),
      s('Marine and terrestrial impacts', ['Ocean warming and marine heatwaves cause coral bleaching; ocean acidification affects organisms that build calcium-carbonate shells or skeletons.', 'Drought, heat and wildfire alter forests and grasslands; invasive species and pests may expand into new areas.']),
      s('Conservation responses', ['Protect connected habitat networks, restore degraded ecosystems and reduce non-climate pressures such as pollution and overexploitation.', 'Monitor vulnerable species and integrate climate projections into protected-area and restoration plans.']),
    ],
    ['Climate variables shift', 'Habitat and seasonal timing change', 'Species ranges and interactions respond', 'Population and ecosystem risks increase', 'Climate-smart conservation']
  ),
  'eia-stages': a(
    'Environmental Impact Assessment is a systematic process to identify, predict and evaluate likely environmental and social impacts of a proposed project before a decision is made.',
    [
      s('Main stages', ['Screening determines whether an EIA is required and identifies the applicable category and authority.', 'Scoping identifies key issues and establishes the Terms of Reference for the assessment.', 'Baseline study documents existing air, water, soil, noise, ecology, land use and socio-economic conditions.', 'Impact prediction evaluates direct, indirect and cumulative effects during construction, operation and closure.', 'Alternatives and mitigation identify ways to avoid, minimise, restore or compensate for adverse effects.']),
      s('Decision stages', ['Public consultation obtains concerns and suggestions from affected people and other stakeholders where required.', 'Appraisal reviews the EIA report, EMP and responses; the authority decides whether clearance should be granted and under what conditions.']),
      s('Post-clearance', ['Monitoring and compliance reporting check whether conditions and mitigation measures are implemented.', 'Adaptive management responds to observed impacts and changes in project operation or environmental conditions.']),
    ],
    ['Screening', 'Scoping / Terms of Reference', 'Baseline data', 'Impact prediction + alternatives + EMP', 'Public consultation where required', 'Appraisal and decision', 'Monitoring and compliance']
  ),
  'global-warming-causes': a(
    'Global warming is driven primarily by the increase in heat-trapping greenhouse gases in the atmosphere due to human activities.',
    [
      s('Major greenhouse gases and sources', ['Carbon dioxide is released mainly by burning coal, oil and natural gas and by land-use change and deforestation.', 'Methane is emitted by livestock, rice cultivation, landfills, fossil-fuel extraction and transport.', 'Nitrous oxide is released from agricultural soils, fertiliser use and some industrial processes.', 'Fluorinated gases are used in refrigeration, air conditioning and industrial applications and can have high warming potentials.']),
      s('Land-use and energy drivers', ['Deforestation reduces carbon uptake and can release carbon stored in biomass and soils.', 'Energy-intensive industry, transport, buildings and electricity generation increase fossil-fuel demand.', 'Waste management and agricultural practices can add methane and nitrous oxide.']),
      s('Natural influences and distinction', ['Volcanic eruptions and solar variability influence climate, but the observed long-term warming trend is primarily attributable to human greenhouse-gas emissions.', 'Global warming refers to rising average temperature; climate change includes wider shifts in rainfall, extremes, oceans and ecosystems.']),
    ],
    ['Fossil-fuel use + land-use change + agriculture + industry', 'Greenhouse gases accumulate', 'Outgoing heat is absorbed and re-emitted', 'Global mean temperature rises', 'Reduce emissions and protect carbon sinks']
  ),
  'thermal-plant-impact': a(
    'A thermal power plant generates electricity by converting heat from fuel combustion into steam or another working fluid that drives a turbine-generator. Its environmental impact depends on fuel, technology, controls, location and operating practices.',
    [
      s('Air and climate impacts', ['Coal combustion emits particulate matter, sulphur dioxide, nitrogen oxides and carbon dioxide; uncontrolled emissions can affect respiratory health and regional air quality.', 'Cooling towers and combustion processes also produce heat and water vapour; greenhouse-gas emissions contribute to global warming.']),
      s('Water, land and waste impacts', ['Large water withdrawals for cooling can compete with other uses; warm discharge can cause thermal stress in receiving waters.', 'Fly ash and bottom ash require engineered storage and beneficial utilisation with dust and leachate controls.', 'Coal storage, ash ponds, pipelines and plant infrastructure occupy land and may disturb habitats.']),
      s('Mitigation and management', ['Use efficient combustion and suitable particulate, sulphur and nitrogen-oxide controls.', 'Treat wastewater, optimise cooling-water use, manage ash safely and develop greenbelts.', 'Carry out EIA, public consultation where applicable, environmental monitoring and emergency planning.']),
    ],
    ['Fuel extraction and transport', 'Combustion and power generation', 'Air emissions + water demand + ash + land impacts', 'Pollution-control and resource-efficiency measures', 'Monitoring and rehabilitation'],
    'supplementary'
  ),
  'environmental-clearance-projects': a(
    'Environmental clearance is a prior regulatory decision for specified projects under the applicable environmental assessment framework. The exact requirement depends on the current EIA Notification Schedule and its amendments.',
    [
      s('Sectors commonly covered', ['Mining and extraction of minerals and certain natural resources.', 'River valley, hydropower, irrigation and other specified water-resource projects.', 'Thermal power, nuclear power and other listed energy projects.', 'Metallurgical, cement, chemical, petrochemical, petroleum, fertiliser and other specified industries.', 'Ports, harbours, airports, highways and listed infrastructure projects.', 'Building, construction, area-development and township projects that meet notified thresholds.', 'Specified waste-management facilities and other activities listed in the Schedule.']),
      s('How applicability is decided', ['Check the project description, capacity, location, thresholds, general conditions and latest amendments.', 'Determine Category A or B and the relevant appraisal authority; some categories or conditions may alter the normal pathway.', 'Complete the required screening, scoping, EIA/EMP, consultation and appraisal steps before the project proceeds where prior clearance is required.']),
      s('Compliance', ['Clearance conditions may specify emission and discharge limits, environmental flows, waste handling, greenbelt, rehabilitation, monitoring and reporting.', 'The project proponent remains responsible for compliance through construction, operation and closure.']),
    ],
    ['Identify project details', 'Match against current EIA Schedule', 'Check thresholds, location and category', 'Prepare EIA / EMP and consultation', 'Appraisal and prior clearance', 'Implement conditions and report compliance'],
    'supplementary'
  ),
};

export function getSolvedBankSupplementaryAnswer(key) {
  return SOLVED_BANK_SUPPLEMENTARY_ANSWERS[key] || null;
}

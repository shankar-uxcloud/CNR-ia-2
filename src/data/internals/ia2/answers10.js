const S = (id, title, blocks) => ({ id, title, blocks });
const p = (text) => ({ type: 'p', text });
const l = (items, ordered = true) => ({ type: 'list', ordered, items });
const t = (head, rows) => ({ type: 'table', head, rows });
const d = (id, caption) => ({ type: 'diagram', id, caption });
const n = (text, kind = 'added') => ({ type: 'note', kind, text });
const a = (sections) => ({ sections });

export const IA2_ANSWERS_10 = {
  'ia2-q1a': a([
    S('intro', 'Introduction', [p('Air-pollution-control equipment is installed in industrial processes to remove particulate matter and selected gaseous pollutants from exhaust streams before release. Different devices use electrical, mechanical, filtration or liquid-contact principles. The four commonly studied devices are electrostatic precipitators, cyclone separators, baghouses and wet scrubbers.')]),
    S('esp', '1. Electrostatic precipitator (ESP)', [
      p('**Principle:** electrostatic attraction. **Working:** polluted gas passes through a high-voltage electric field; a discharge electrode charges suspended particles; the particles migrate towards oppositely charged collecting plates; accumulated dust is periodically dislodged and falls into a hopper. The cleaned gas exits the unit. **Applications:** fly-ash control in thermal power plants and particulate control in cement, steel and other large industrial exhaust systems.'),
      d('esp', 'Existing ESP study diagram from the project.'),
    ]),
    S('cyclone', '2. Cyclone separator', [
      p('**Principle:** centrifugal force. **Working:** dust-laden gas enters tangentially into a cylindrical or conical chamber and forms a vortex. The rotating flow drives particles towards the outer wall. Particles lose momentum, move downwards and collect in a hopper; cleaned gas leaves through the central outlet. **Applications:** pre-cleaning of exhaust gas and dust separation in grain processing, woodworking and industrial operations.'),
      d('cyclone', 'Existing cyclone separator study diagram.'),
    ]),
    S('bag', '3. Baghouse / fabric filter', [
      p('**Principle:** fabric filtration. **Working:** dust-laden gas passes through fabric bags. The fabric and dust cake retain particles while cleaner gas passes through. As dust accumulates, the bags are cleaned by shaking, reverse-air flow or pulse-jet action. Released dust falls into a hopper for collection. **Applications:** cement, metalworking, woodworking, pharmaceutical and other dust-generating industries.'),
      d('baghouse', 'Existing baghouse study diagram.'),
    ]),
    S('wet', '4. Wet scrubber', [
      p('**Principle:** contact between polluted gas and a liquid. **Working:** gas is brought into contact with sprayed liquid or droplets. Particles collide with and are captured by droplets; soluble gases may dissolve or react in the liquid. A mist eliminator separates entrained droplets before the treated gas leaves. The resulting liquid/slurry requires treatment or safe disposal. **Applications:** selected particulate and soluble-gas control in chemical and process industries.'),
      d('scrubber', 'Existing wet-scrubber study diagram.'),
    ]),
    S('comparison', 'Comparison and selection', [
      t(['Equipment', 'Main principle', 'Typical application'], [
        ['ESP', 'Electrostatic force', 'Fine particulate / fly ash in large exhaust streams.'],
        ['Cyclone', 'Centrifugal force', 'Coarser dust and pre-cleaning.'],
        ['Baghouse', 'Fabric filtration', 'Dust collection in industrial process exhaust.'],
        ['Wet scrubber', 'Liquid contact, impaction and absorption', 'Particles and selected soluble gaseous pollutants.'],
      ]),
      p('Selection depends on pollutant type, particle size and loading, gas temperature and moisture, process conditions, maintenance needs and residue management. Equipment must be operated and maintained correctly; collected dust and scrubber liquid must not become secondary pollution sources.'),
    ]),
    S('conclusion', 'Conclusion', [p('ESP, cyclone separators, baghouses and wet scrubbers remove pollutants through different physical mechanisms. Combining suitable equipment with proper operation and waste handling helps control industrial emissions.')]),
  ]),
  'ia2-q2a': a([
    S('definition', 'Ozone layer and ozone depletion', [p('The stratospheric ozone layer absorbs much of the Sun’s harmful ultraviolet-B radiation and protects living organisms. Ozone depletion is the reduction in the concentration or total amount of ozone in this layer. It is associated mainly with human-made ozone-depleting substances containing chlorine or bromine, including CFCs and halons.')]),
    S('causes', 'Causes and catalytic mechanism', [
      l(['CFCs are chemically stable in the lower atmosphere and can persist long enough to reach the stratosphere.', 'Ultraviolet radiation breaks down CFC molecules and releases chlorine radicals.', 'A chlorine radical reacts with ozone to form chlorine monoxide and oxygen.', 'Chlorine monoxide reacts with atomic oxygen, regenerating the chlorine radical. The regenerated radical can destroy additional ozone molecules.']),
      { type: 'eq', title: 'Representative catalytic cycle', lines: ['Cl + O₃ → ClO + O₂', 'ClO + O → Cl + O₂', 'Net reaction: O₃ + O → 2O₂'] },
      d('ozone', 'Existing project ozone-depletion diagram; the chlorine radical is regenerated in the catalytic cycle.'),
    ]),
    S('effects', 'Effects on human health and environment', [
      l(['**Human health:** increased UV-B exposure raises the risk of sunburn, skin cancers, cataracts and possible suppression of immune responses.', '**Plants and crops:** excessive UV-B can damage plant tissues and affect growth and productivity.', '**Aquatic ecosystems:** phytoplankton and early life stages of fish and amphibians can be sensitive to increased UV-B, affecting aquatic food webs.', '**Materials:** greater UV exposure can accelerate degradation of some plastics, paints and other materials.', '**Ecosystem effects:** impacts on primary producers can influence wider ecological interactions.']),
    ]),
    S('control', 'International measures and control', [
      l(['The **Vienna Convention (1985)** established a framework for international cooperation, research and monitoring of ozone-layer protection.', 'The **Montreal Protocol (1987)** controls production and consumption of ozone-depleting substances through agreed phase-out schedules.', 'Later adjustments and amendments strengthened controls and expanded the list of controlled substances.', 'Use ozone-friendlier alternatives that also have acceptable climate and safety characteristics.', 'Prevent leakage from refrigeration and air-conditioning systems; recover, recycle and safely destroy controlled refrigerants.', 'Enforce import, export, servicing and disposal controls and build public awareness.']),
      n('The BCV755B source audit identifies ozone chemistry and health/ecological effects on viewer pages 30–31. Treaty dates and legal control schedules should be verified against official treaty records before policy use.', 'added'),
    ]),
    S('conclusion', 'Conclusion', [p('Ozone depletion occurs when halogen radicals catalytically destroy stratospheric ozone. International agreements, safer alternatives and responsible refrigerant management are essential to protect the ozone layer and reduce harmful UV exposure.')]),
  ]),
  'ia2-q3a': a([
    S('intro', 'Definition and scope', [p('Biodiversity means the variety and variability of living organisms and the ecological systems of which they form part. It includes diversity within species, between species and among ecosystems. Biodiversity supports ecosystem functions, human livelihoods, resilience and cultural values.')]),
    S('levels', 'Three levels of biodiversity', [
      t(['Level', 'Explanation', 'Examples / importance'], [
        ['Genetic diversity', 'Variation in genes within a species or population.', 'Different varieties of rice, wheat and mango; provides traits for adaptation, disease resistance and crop improvement.'],
        ['Species diversity', 'Variety of species and their relative abundance in a habitat or region.', 'Different plants, animals, fungi and microorganisms in a forest or wetland.'],
        ['Ecosystem diversity', 'Variety of habitats, communities and ecological processes.', 'Forests, grasslands, deserts, wetlands, rivers, estuaries and oceans.'],
      ]),
      p('The three levels are interdependent: genetic variation exists within species, species interact within communities, and these communities form part of wider ecosystems.'),
    ]),
    S('values', 'Values of biodiversity', [
      S('ecological', '1. Ecological value', [p('Biodiversity maintains food chains and food webs and supports pollination, seed dispersal, decomposition, nutrient cycling, soil formation, water regulation and ecosystem stability. Different organisms perform complementary ecological roles. Loss of one group can disturb ecosystem processes.')]),
      S('economic', '2. Economic value', [p('Biodiversity provides direct products such as food, timber, fuel, fibres, fisheries, medicines and raw materials. It also supports livelihoods, agriculture, forestry, tourism and ecosystem services that benefit the economy.')]),
      S('genetic', '3. Genetic value', [p('Wild relatives and traditional varieties provide genes for improving crop yield, quality, pest resistance, disease tolerance and adaptation to environmental stress. Genetic resources are valuable for future breeding and scientific research.')]),
      S('ethical', '4. Ethical value', [p('Species have intrinsic worth and should not be driven to extinction unnecessarily. Humans have a moral responsibility to conserve life and pass natural heritage to future generations. This value category is included as supplementary explanation where the supplied source coverage is not explicit.')]),
      S('aesthetic', '5. Aesthetic value', [p('Wildlife, forests, mountains, wetlands and other natural landscapes provide beauty, recreation, inspiration, cultural identity and opportunities for education and ecotourism. This value category is included as supplementary explanation where the supplied source coverage is not explicit.')]),
    ]),
    S('conclusion', 'Conclusion', [p('Biodiversity exists at genetic, species and ecosystem levels and provides ecological, economic, genetic, ethical and aesthetic benefits. Conserving it protects ecosystem functions and human well-being.')]),
  ]),
  'ia2-q3b': a([
    S('intro', 'Introduction', [p('Biodiversity is threatened by changes that reduce species populations, damage habitats and disrupt ecological interactions. Several pressures act together and can accelerate local or global biodiversity loss.')]),
    S('threats', 'Major threats to biodiversity', [
      l(['**Habitat destruction:** conversion of forests, wetlands and grasslands for agriculture, settlements, roads, mining, dams and industries removes feeding and breeding areas.', '**Habitat fragmentation:** roads and land-use change divide continuous habitats into isolated patches. Small populations become vulnerable to inbreeding, local extinction and reduced movement.', '**Pollution:** pesticides, fertilisers, industrial effluents, sewage, plastics and air pollutants contaminate habitats and harm organisms.', '**Overexploitation:** excessive hunting, fishing, logging and collection remove organisms faster than populations can recover.', '**Invasive alien species:** introduced species may outcompete native species, prey on them, hybridise with them or introduce diseases.', '**Climate change:** changing temperature, rainfall, sea level and extreme events alter habitats, migration, breeding and species ranges.']),
    ]),
    S('conservation', 'Measures for biodiversity conservation', [
      l(['**In-situ protection:** establish and manage national parks, wildlife sanctuaries and biosphere reserves to conserve species in natural habitats.', '**Habitat restoration:** restore degraded forests, wetlands, rivers and grasslands with locally suitable native species.', '**Habitat connectivity:** create and protect corridors to connect fragmented habitats and support gene flow and migration.', '**Pollution prevention:** treat effluents, reduce pesticides and plastics, control emissions and improve waste management.', '**Sustainable use:** regulate hunting, fishing, logging and harvesting; prevent illegal wildlife trade.', '**Invasive-species management:** prevent introduction, detect new invasions early and control established populations using appropriate methods.', '**Climate-responsive conservation:** protect climate refugia, maintain landscape connectivity and include future climate risks in protected-area planning.', '**Community participation:** involve local communities and indigenous knowledge, provide awareness and support conservation-linked livelihoods.', '**Research and enforcement:** monitor species and habitats, maintain biodiversity records and enforce conservation laws.']),
      d('conservation', 'Existing project conservation classification diagram.'),
    ]),
    S('conclusion', 'Conclusion', [p('Biodiversity conservation requires action on the causes of loss, not only protection of individual species. Habitat protection, restoration, sustainable use, pollution control and community participation must work together.')]),
  ]),
  'ia2-q4a': a([
    S('intro', 'Meaning of biodiversity conservation', [p('Biodiversity conservation means protecting species, their genetic variation and the ecosystems in which they live. Two complementary strategies are in-situ conservation within natural habitats and ex-situ conservation outside those habitats.')]),
    S('comparison', 'In-situ and ex-situ conservation', [
      t(['Basis', 'In-situ conservation', 'Ex-situ conservation'], [
        ['Location', 'Within natural habitats and ecosystems.', 'Outside natural habitats in managed facilities.'],
        ['Main objective', 'Protect species, habitats, ecological processes and natural interactions.', 'Safeguard selected species, populations or genetic material under controlled conditions.'],
        ['Methods', 'National parks, wildlife sanctuaries and biosphere reserves.', 'Zoos, botanical gardens, gene banks, seed banks, tissue culture and cryopreservation.'],
        ['Strength', 'Conserves many species together and maintains natural evolution and interactions.', 'Useful for critically threatened species, breeding programmes and long-term genetic storage.'],
        ['Limitation', 'Requires large, well-managed habitats and control of threats outside protected boundaries.', 'Can be costly and cannot fully replace natural habitats or ecological relationships.'],
      ]),
      d('conservation', 'Existing project in-situ and ex-situ conservation diagram.'),
    ]),
    S('insitu', 'Methods of in-situ conservation', [
      p('**National parks** protect important natural areas and their wildlife and ecosystems. **Wildlife sanctuaries** provide refuge for wild animals and protect their habitats. **Biosphere reserves** are large areas with core, buffer and transition zones; they combine conservation with research and sustainable use.'),
      p('Examples used in the project’s existing conservation schematic include Bandipur National Park, Dandeli Wildlife Sanctuary and biosphere-reserve zoning. Examples should be checked against the official protected-area records before formal citation.'),
    ]),
    S('exsitu', 'Methods of ex-situ conservation', [
      p('**Zoos** maintain selected animals under managed care and may support captive breeding, research and education. **Botanical gardens** maintain living collections of plants for conservation and research. **Gene banks and seed banks** store seeds, tissues, pollen or DNA for future use. **Cryopreservation** stores cells, embryos, seeds or other biological material at very low temperatures to slow biological activity and preserve material for later recovery. Tissue culture can multiply and conserve plant material.'),
      n('The supplied notes cover protected areas and general ex-situ conservation but do not clearly develop botanical gardens and cryopreservation in detail. Those descriptions are supplementary and require approved-reference verification.', 'added'),
    ]),
    S('conclusion', 'Conclusion', [p('In-situ conservation protects biodiversity as part of functioning ecosystems, while ex-situ conservation safeguards selected organisms and genetic resources. Effective conservation uses both approaches according to the needs of each species and habitat.')]),
  ]),
  'ia2-q4b': a([
    S('intro', 'Biogeochemical cycles and source status', [
      p('Biogeochemical cycles describe the movement and recycling of chemical elements and water between organisms and the atmosphere, hydrosphere and lithosphere. The five detailed cycles below are supplementary study explanations because the supplied BCV755B notes do not sufficiently develop each one. The diagrams are original study schematics prepared for this answer, not copied PDF figures.'),
      t(['Cycle', 'Major reservoirs / processes'], [
        ['Carbon', 'Atmosphere, organisms, soil, oceans and rocks; photosynthesis, feeding, respiration, decomposition and combustion.'],
        ['Nitrogen', 'Atmosphere, soil and organisms; fixation, nitrification, assimilation, ammonification and denitrification.'],
        ['Oxygen', 'Atmosphere, water and organisms; photosynthesis, respiration, decomposition and combustion.'],
        ['Phosphorus', 'Rocks, soil, water and organisms; weathering, uptake, food-chain transfer and sedimentation.'],
        ['Water', 'Oceans, atmosphere, land, ice and groundwater; evaporation, transpiration, condensation, precipitation, runoff and infiltration.'],
      ]),
    ]),
    S('carbon', '1. Carbon cycle', [
      p('Atmospheric carbon dioxide is absorbed by green plants and algae during photosynthesis and converted into organic matter. Carbon passes to herbivores and other consumers through food chains. Plants, animals and microorganisms release CO₂ through respiration. Decomposers break down dead organisms and wastes, returning carbon to soil and atmosphere. Combustion of fossil fuels, wood and biomass releases stored carbon. Oceans absorb and release CO₂ and store carbon in dissolved forms and sediments.'),
      d('carbon', 'Original study schematic — carbon cycle.'),
    ]),
    S('nitrogen', '2. Nitrogen cycle', [
      p('Most atmospheric nitrogen is N₂, which most organisms cannot use directly. Nitrogen fixation converts N₂ into ammonia or related usable forms through nitrogen-fixing microorganisms and other natural processes. Nitrifying bacteria convert ammonium into nitrite and then nitrate. Plants absorb ammonium or nitrate and incorporate nitrogen into proteins and nucleic acids. Animals obtain nitrogen by feeding. Decomposition and ammonification return organic nitrogen to ammonium. Denitrifying microorganisms convert nitrate back to nitrogen gas, returning it to the atmosphere.'),
      d('nitrogen', 'Original study schematic — nitrogen cycle.'),
    ]),
    S('oxygen', '3. Oxygen cycle', [
      p('Green plants and algae release molecular oxygen during photosynthesis. Oxygen in the atmosphere and dissolved in water is used by animals, plants, microbes and decomposers during aerobic respiration. Combustion and oxidation reactions also consume oxygen. Oxygen continuously exchanges between the atmosphere and water bodies. Photosynthesis and respiration therefore connect oxygen cycling with the carbon cycle and ecosystem productivity.'),
      d('oxygen', 'Original study schematic — oxygen cycle.'),
    ]),
    S('phosphorus', '4. Phosphorus cycle', [
      p('Phosphorus is stored mainly in rocks and sediments and has no major gaseous phase in its usual cycle. Weathering releases phosphate ions into soil and water. Plants absorb phosphate through their roots and animals obtain it by feeding. Excretion and decomposition return phosphorus to soil and water. Some phosphate is carried into rivers and oceans, settles as sediment and may form phosphate-containing rocks over geological time. Geological uplift and weathering make it available again.'),
      d('phosphorus', 'Original study schematic — phosphorus cycle.'),
    ]),
    S('water', '5. Water cycle', [
      p('Solar energy drives evaporation from oceans, lakes and rivers. Plants release water vapour through transpiration. Water vapour rises, cools and condenses into clouds. Precipitation returns water as rain or snow. Some water flows over the land as surface runoff into rivers and oceans; some infiltrates the soil, replenishes groundwater and later flows into springs, rivers and the sea. Snow and ice store water temporarily.'),
      d('water', 'Original study schematic — water cycle.'),
    ]),
    S('importance', 'Importance in soil fertility and ecological balance', [
      l(['**Soil fertility:** decomposition and nutrient cycling return nitrogen, phosphorus and carbon compounds to soil and help maintain nutrient availability.', '**Ecosystem productivity:** plants require water and mineral nutrients to photosynthesise and produce biomass; recycling prevents essential materials from being permanently locked in dead matter.', '**Food webs:** nutrients move from producers to consumers and decomposers, connecting organisms through feeding and decomposition.', '**Atmospheric balance:** carbon and oxygen cycles influence atmospheric gases and are linked through photosynthesis and respiration.', '**Water availability:** the water cycle supports soil moisture, groundwater recharge, river flow and aquatic habitats.', '**Ecological stability:** balanced cycling supports ecosystem functions, resilience and long-term continuity of life.']),
    ]),
    S('conclusion', 'Conclusion', [p('Carbon, nitrogen, oxygen, phosphorus and water cycles recycle matter through the biosphere and its physical environment. They sustain soil fertility, ecosystem productivity and ecological balance. The five diagrams are original study schematics and the cycle details should be checked against an approved academic source.')]),
  ]),
  'ia2-q5a': a([
    S('definition', 'Definition and greenhouse effect', [
      p('Global warming is the long-term increase in Earth’s average surface temperature. The main modern driver is the enhanced greenhouse effect caused by increasing concentrations of greenhouse gases from human activities.'),
      l(['Incoming short-wave solar radiation passes through the atmosphere and is absorbed by Earth’s surface.', 'The warmed surface emits energy as long-wave infrared radiation.', 'Greenhouse gases absorb and re-emit some outgoing infrared radiation, including back towards the surface and lower atmosphere.', 'The natural greenhouse effect maintains temperatures suitable for life.', 'Increasing greenhouse-gas concentrations strengthen this effect and cause additional warming.']),
      d('greenhouse', 'Existing project greenhouse-effect diagram.'),
    ]),
    S('gases', 'Major greenhouse gases and sources', [
      t(['Gas', 'Important sources', 'Role'], [
        ['Carbon dioxide (CO₂)', 'Coal, oil and gas combustion, cement manufacture and deforestation / land-use change.', 'Major long-lived greenhouse gas from human activity.'],
        ['Methane (CH₄)', 'Livestock, rice cultivation, landfills, fossil-fuel extraction and transport.', 'Powerful heat-trapping gas with a shorter atmospheric lifetime than CO₂.'],
        ['Nitrous oxide (N₂O)', 'Nitrogen fertilisers, agricultural soils, combustion and industrial processes.', 'Long-lived greenhouse gas.'],
        ['Fluorinated gases', 'Refrigeration, air conditioning, foams and industrial applications.', 'Many have high warming potential per unit mass.'],
      ]),
    ]),
    S('indicators', 'Indicators of global warming', [
      l(['Rising global mean surface temperature and increasing frequency of unusually warm conditions.', 'Retreat of mountain glaciers, loss of ice mass and reduction in snow and sea-ice extent.', 'Sea-level rise from thermal expansion of seawater and melting land ice.', 'Increasing ocean heat content and changes in ocean temperature and chemistry.', 'Changes in precipitation patterns, drought risk and heavy precipitation in many regions.', 'Changes in seasonal events, species distributions and ecosystem processes.', 'Changes in the frequency or intensity of some climate extremes, interpreted using long-term records.']),
    ]),
    S('conclusion', 'Conclusion', [p('Global warming is a long-term climate trend associated with the enhanced greenhouse effect. Greenhouse gases and multiple climate indicators together provide evidence of a warming climate.')]),
  ]),
  'ia2-q5b': a([
    S('intro', 'Introduction', [p('Global warming affects natural systems and human activities through higher temperatures, changes in rainfall, melting ice, sea-level rise and ocean warming. India is exposed because of its varied climate, long coastline, Himalayan region, agricultural dependence and dense settlements.')]),
    S('impacts', 'Major impacts with Indian contexts', [
      l(['**Heatwaves and health:** higher temperatures increase heat stress and can affect outdoor workers, elderly people, children and people with limited access to cooling. Urban heat islands can add to exposure.', '**Monsoon and rainfall variability:** changes in rainfall timing and distribution can affect sowing, irrigation, reservoirs and drinking-water supply. Intense rainfall can overwhelm urban drainage and trigger floods or landslides.', '**Himalayan glaciers and snow:** warming contributes to glacier retreat and changes in snow conditions. This can influence seasonal river flows, mountain ecosystems and glacial-lake hazard management.', '**Coastal vulnerability:** sea-level rise, coastal erosion and storm surges threaten low-lying settlements, infrastructure, wetlands and saline-sensitive agriculture.', '**Agriculture and food security:** heat stress, water availability changes and altered pest and disease patterns can affect crop productivity and farm livelihoods.', '**Biodiversity and ecosystems:** species may shift their ranges or seasonal behaviour; coral reefs, forests, wetlands and alpine habitats face climate-related stress.', '**Water resources:** altered evaporation, rainfall and snowmelt patterns affect groundwater recharge, river flows and water demand.', '**Health and livelihoods:** heat, flooding, water stress and changing disease suitability can affect health services, housing, employment and vulnerable communities.']),
    ]),
    S('examples', 'Illustrative examples from India', [
      l(['Heat-action planning in cities such as Ahmedabad demonstrates adaptation to dangerous hot conditions; the example illustrates response planning rather than proof that a single event was caused by global warming.', 'Himalayan states need glacier, snow and glacial-lake monitoring alongside resilient mountain infrastructure.', 'Coastal districts in Odisha, West Bengal, Gujarat, Tamil Nadu and island territories need integrated coastal-zone planning and early-warning systems.', 'Rainfall extremes and urban flooding in Indian cities show the importance of drainage, wetland protection and catchment-level planning.']),
      n('These are supplementary India-context examples. No India-specific numerical trend or event attribution is claimed to come from the BCV755B notes. Verify detailed examples and statistics using official IMD, Ministry of Earth Sciences, CWC, NDMA and peer-reviewed assessment sources.', 'added'),
    ]),
    S('responses', 'Mitigation and adaptation', [
      l(['Expand renewable energy, energy efficiency and low-emission transport.', 'Protect forests, mangroves, wetlands and other carbon-rich ecosystems.', 'Use climate-resilient crops, efficient irrigation and improved soil and water conservation.', 'Strengthen heat-action plans, health surveillance and early-warning systems.', 'Improve flood management, urban drainage, coastal protection and disaster preparedness.']),
    ]),
    S('conclusion', 'Conclusion', [p('Global warming has linked effects on heat, water, agriculture, coasts, mountains, biodiversity and health in India. Adaptation reduces present risks, while mitigation limits future climate change.')]),
  ]),
  'ia2-q6a': a([
    S('intro', 'Global cooperation', [p('Biodiversity loss and climate change cross national boundaries. International agreements establish common goals, encourage cooperation, provide reporting frameworks and support national action. Biodiversity treaties and climate treaties have related but distinct objectives.')]),
    S('biodiversity', 'International agreements for biodiversity conservation', [
      l(['**Convention on Biological Diversity (CBD, 1992):** its objectives are conservation of biological diversity, sustainable use of its components and fair and equitable sharing of benefits arising from genetic resources. The Kunming–Montreal Global Biodiversity Framework provides a contemporary global framework of goals and targets under the CBD.', '**CITES (1973):** controls international trade in listed wild animals and plants through a permit system so that trade does not threaten their survival.', '**Ramsar Convention (1971):** promotes conservation and wise use of wetlands and international cooperation for wetland protection.', '**Convention on Migratory Species (CMS):** supports international cooperation for migratory animals and their habitats.', '**World Heritage Convention (1972):** identifies and protects natural and cultural heritage of outstanding universal value.', '**International Treaty on Plant Genetic Resources for Food and Agriculture:** supports conservation and sustainable use of plant genetic resources for food and agriculture and benefit-sharing.']),
      n('The BCV755B source audit directly identifies CBD, CITES and Ramsar coverage. Other convention descriptions are supplementary context and should be checked against official treaty texts.', 'added'),
    ]),
    S('climate', 'International agreements for climate action', [
      l(['**UN Framework Convention on Climate Change (UNFCCC, 1992):** establishes the global framework for addressing climate change and stabilising greenhouse-gas concentrations.', '**Kyoto Protocol (1997):** set quantified emission-limitation and reduction commitments for participating developed countries during specified commitment periods.', '**Paris Agreement (2015):** aims to hold the increase in global average temperature to well below 2°C above pre-industrial levels and pursue efforts to limit it to 1.5°C. Parties communicate nationally determined contributions and are expected to strengthen action over time.']),
      n('The supplied BCV755B notes do not develop a complete climate-agreement set. This section is supplementary academic context; verify dates, obligations and current status against UNFCCC official records.', 'added'),
    ]),
    S('implementation', 'Global efforts and implementation', [
      l(['Set national biodiversity strategies and climate action plans aligned with international commitments.', 'Protect and restore forests, wetlands, grasslands, marine and coastal ecosystems.', 'Reduce greenhouse-gas emissions through clean energy, efficiency, sustainable transport and low-emission industry.', 'Promote climate adaptation, disaster-risk reduction and nature-based solutions.', 'Support finance, technology transfer, scientific monitoring and capacity building.', 'Involve local communities, indigenous peoples, research institutions, businesses and civil society.', 'Report progress and review commitments through agreed international processes.']),
    ]),
    S('conclusion', 'Conclusion', [p('International agreements provide shared frameworks for biodiversity conservation and climate action. Effective results depend on strong national implementation, adequate resources, scientific monitoring and cooperation across sectors and countries.')]),
  ]),
  'ia2-q6b': a([
    S('definition', 'Definition and objectives of EIA', [
      p('Environmental Impact Assessment (EIA) is a systematic process for identifying, predicting and evaluating the likely environmental and related social effects of a proposed project before a decision is made. It helps integrate environmental considerations into planning and approval.'),
      l(['Identify likely impacts on air, water, land, noise, biodiversity, health and local communities.', 'Examine alternatives, including site, technology and the no-project option where applicable.', 'Avoid, minimise, mitigate or compensate adverse impacts.', 'Provide reliable information for transparent decision-making and public participation.', 'Prepare environmental management and monitoring measures.', 'Support sustainable development and regulatory compliance.']),
    ]),
    S('need', 'Need and importance of EIA', [
      l(['Prevents environmental damage from being considered only after construction begins.', 'Helps protect natural resources, ecosystems and public health.', 'Identifies risks and costs early, allowing better project design and alternatives.', 'Improves transparency by documenting impacts and considering stakeholder concerns.', 'Provides a basis for environmental management plans, conditions and post-approval monitoring.']),
    ]),
    S('steps', 'Major steps in the EIA process', [
      l(['**1. Screening:** decide whether the proposed project requires an EIA and identify the applicable assessment category or process.', '**2. Scoping:** identify important issues, study boundaries, alternatives and terms of reference.', '**3. Baseline environmental studies:** describe existing air, water, soil, noise, biological and socio-economic conditions.', '**4. Impact identification and prediction:** estimate likely direct, indirect, cumulative and project-phase impacts.', '**5. Evaluation of alternatives:** compare locations, technologies, designs and the no-project option where relevant.', '**6. Mitigation and Environmental Management Plan:** specify measures to avoid, minimise, restore or compensate impacts and assign responsibilities.', '**7. EIA report preparation:** compile baseline information, predicted impacts, alternatives, mitigation and monitoring proposals.', '**8. Public consultation:** obtain and consider comments from affected people and other stakeholders where the applicable process requires it.', '**9. Appraisal:** the competent expert authority evaluates the report and responses and makes a recommendation.', '**10. Decision and environmental clearance:** the competent regulatory authority makes a decision under the applicable notification and may impose conditions.', '**11. Post-clearance monitoring and compliance:** monitor performance, submit compliance information and implement corrective action.']),
      d('eia', 'Existing project EIA process diagram. The diagram is a general study sequence and does not replace the current statutory process.'),
    ]),
    S('india', 'EIA in India — regulatory context', [
      p('In India, the EIA framework operates under the Environment (Protection) Act, 1986 and the applicable EIA notification and amendments. Project categories, competent authorities, public consultation requirements and appraisal procedures depend on the notification in force and the type, location and characteristics of the project. The course notes discuss project sectors, public consultation, categories and a hydropower case study.'),
      n('The repository source audit notes that the supplied material does not reproduce every current Schedule entry, threshold or amendment. This answer deliberately avoids stating numerical thresholds or presenting a static category list as current law. Verify the applicable official notification and amendments before using this as legal guidance.', 'added'),
    ]),
    S('conclusion', 'Conclusion', [p('EIA is a preventive planning and regulatory tool. It supports better decisions by identifying impacts, comparing alternatives, involving stakeholders, prescribing mitigation and checking environmental performance after approval.')]),
  ]),
};

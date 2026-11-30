const S = (id, title, blocks) => ({ id, title, blocks });
const p = (text) => ({ type: 'p', text });
const l = (items, ordered = true) => ({ type: 'list', ordered, items });
const t = (head, rows) => ({ type: 'table', head, rows });
const d = (id, caption) => ({ type: 'diagram', id, caption });
const n = (text, kind = 'added') => ({ type: 'note', kind, text });
const a = (sections) => ({ sections });

export const IA2_ANSWERS_5 = {
  'ia2-q1a': a([
    S('principle', 'Principle and working of air-pollution-control equipment', [
      p('Air-pollution-control equipment separates particulate matter or removes selected gaseous pollutants from industrial exhaust before discharge. The operating principle depends on the physical property used for separation.'),
      t(['Equipment', 'Principle', 'Working mechanism', 'Applications'], [
        ['Electrostatic precipitator (ESP)', 'Electrostatic force', 'A high-voltage field charges suspended particles. The charged particles migrate to collecting plates, are dislodged and fall into a hopper.', 'Thermal power stations, cement and steel plants; fly-ash and fine-particle control.'],
        ['Cyclone separator', 'Centrifugal force', 'Gas enters tangentially and forms a rotating flow. Particles move towards the wall, lose momentum and fall into a dust hopper; gas exits through the central outlet.', 'Pre-cleaning of industrial exhaust, grain and woodworking operations.'],
        ['Baghouse / bag filter', 'Fabric filtration', 'Dust-laden gas passes through fabric bags. Dust is retained on the fabric and periodically removed by shaking, reverse air or pulse-jet cleaning.', 'Cement, metalworking, woodworking and pharmaceutical processes.'],
        ['Wet scrubber', 'Liquid contact / impaction and absorption', 'Polluted gas contacts sprayed liquid. Particles are captured in droplets and soluble gases may transfer into the liquid; droplets are separated before gas leaves.', 'Dust and selected soluble-gas control in chemical and process industries.'],
      ]),
      d('esp', 'Existing project ESP diagram: charging, collection plates and dust hopper.'),
      d('cyclone', 'Existing project cyclone separator diagram.'),
      d('baghouse', 'Existing project baghouse filter diagram.'),
      d('scrubber', 'Existing project wet scrubber diagram.'),
    ]),
    S('selection', 'Selection and handling', [
      l(['ESP is suitable where electrostatic collection of fine particles from large exhaust streams is required.', 'Cyclones are often used as pre-cleaners for relatively coarse particles.', 'Bag filters retain dust on fabric and require periodic cleaning and suitable fabric selection.', 'Wet scrubbers can capture particles and selected gases, but produce a liquid stream that must be treated.']),
      p('The equipment is selected according to pollutant type, particle characteristics, gas temperature and moisture, required outlet quality, maintenance and waste-handling needs.'),
    ]),
    S('conclusion', 'Conclusion', [p('ESP, cyclone separators, baghouses and wet scrubbers use different separation principles. Correct selection and proper collection and disposal of residues are essential for effective air-pollution control.')]),
  ]),
  'ia2-q2a': a([
    S('meaning', 'Meaning and causes of ozone depletion', [
      p('The ozone layer in the stratosphere absorbs much of the Sun’s harmful ultraviolet radiation. Ozone depletion is a reduction in the amount of stratospheric ozone. Important ozone-depleting substances include chlorofluorocarbons (CFCs) and related halogen compounds used historically in refrigeration, aerosols and industrial applications.'),
      l(['Stable CFC molecules can reach the stratosphere, where ultraviolet radiation breaks them down and releases chlorine radicals.', 'A chlorine radical reacts with ozone to form chlorine monoxide and oxygen.', 'Chlorine monoxide reacts with atomic oxygen and regenerates chlorine, allowing the radical to destroy more ozone.']),
      { type: 'eq', title: 'Catalytic ozone-destruction steps', lines: ['Cl + O₃ → ClO + O₂', 'ClO + O → Cl + O₂', 'Net: O₃ + O → 2O₂'] },
      d('ozone', 'Existing project ozone-depletion mechanism diagram.'),
    ]),
    S('effects', 'Effects of ozone depletion', [
      l(['More UV-B radiation reaches the Earth’s surface.', 'Human health risks include sunburn, skin cancer, cataracts and effects on the immune system.', 'Plants and crops may experience damage that affects growth and productivity.', 'Phytoplankton and aquatic food webs can be harmed, affecting ecosystem balance.']),
    ]),
    S('international', 'International measures', [
      l(['The Vienna Convention for the Protection of the Ozone Layer established international cooperation for ozone research and protection.', 'The 1987 Montreal Protocol controls the production and consumption of ozone-depleting substances through agreed phase-out schedules.', 'Subsequent adjustments and amendments strengthened controls and added substances.', 'Recovery is supported by replacing controlled substances with safer alternatives, preventing leakage, recovering refrigerants and enforcing regulations.']),
      n('The supplied source notes explain the ozone mechanism and impacts. The international treaty framework is consistent with the topic, but treaty dates, amendments and current control schedules should be checked against an official ozone-secretariat source before legal or policy use.', 'added'),
    ]),
    S('conclusion', 'Conclusion', [p('Ozone depletion is mainly driven by human-made halogen compounds that release catalytic radicals in the stratosphere. International controls, safer substitutes and responsible refrigerant management protect the ozone layer.')]),
  ]),
  'ia2-q3a': a([
    S('definition', 'Definition and three levels of biodiversity', [
      p('Biodiversity is the variety and variability of living organisms and the ecological systems of which they are part. It is commonly described at three connected levels.'),
      t(['Level', 'Meaning', 'Example'], [
        ['Genetic diversity', 'Variation in genes within a species or population.', 'Different varieties of rice, wheat and mango.'],
        ['Species diversity', 'Variety of species and their relative abundance in a habitat or region.', 'Different plants, birds, insects and mammals in a forest.'],
        ['Ecosystem diversity', 'Variety of habitats, communities and ecological processes.', 'Forests, grasslands, deserts, wetlands, rivers and oceans.'],
      ]),
    ]),
    S('values', 'Five important values of biodiversity', [
      l(['**Ecological value:** supports food chains, pollination, decomposition, nutrient cycling, soil formation, water regulation and ecosystem stability.', '**Economic value:** provides food, timber, fuel, fibres, fisheries, medicines, tourism and raw materials.', '**Genetic value:** provides genetic resources for crop improvement, disease resistance and adaptation to environmental change.', '**Ethical value:** every species has a value and humans have a responsibility to avoid unnecessary extinction and protect life for future generations.', '**Aesthetic value:** natural landscapes and wildlife provide beauty, recreation, cultural inspiration and educational opportunities.']),
      n('The notes directly cover ecological and economic importance and examples of genetic resources. Ethical and aesthetic values are included as supplementary value categories because their full treatment is not clearly documented in the supplied audit.', 'added'),
    ]),
    S('conclusion', 'Conclusion', [p('The three levels describe diversity within genes, among species and across ecosystems. Biodiversity has ecological, economic, genetic, ethical and aesthetic importance, so its conservation supports both nature and society.')]),
  ]),
  'ia2-q3b': a([
    S('threats', 'Major threats to biodiversity', [
      l(['**Habitat destruction:** forests, wetlands and grasslands are cleared or converted for agriculture, settlements, roads, mining and industries.', '**Habitat fragmentation:** large continuous habitats are divided into small isolated patches, restricting movement, breeding and gene flow.', '**Pollution:** air, water and soil contamination, pesticides, plastics and industrial wastes damage organisms and habitats.', '**Overexploitation:** excessive hunting, fishing, logging and collection reduce populations faster than they can recover.', '**Invasive alien species:** introduced organisms may compete with native species, prey on them or spread disease.', '**Climate change:** shifts in temperature, rainfall, sea level and extreme events alter habitats and species distributions.']),
    ]),
    S('conservation', 'Measures for biodiversity conservation', [
      l(['Establish and effectively manage national parks, wildlife sanctuaries and biosphere reserves.', 'Protect critical habitats and connect fragmented patches through ecological corridors.', 'Restore degraded forests, wetlands and grasslands using suitable native species.', 'Control pollution, regulate pesticides and treat industrial and municipal wastes.', 'Prevent illegal wildlife trade and apply sustainable harvesting and fishing practices.', 'Monitor and manage invasive species using prevention, early detection and control.', 'Include climate risks in conservation plans and protect climate refugia.', 'Involve local and indigenous communities in planning, stewardship and benefit-sharing.', 'Support research, environmental education and enforcement of conservation laws.']),
      d('conservation', 'Existing project conservation diagram showing habitat-based and off-site approaches.'),
    ]),
    S('conclusion', 'Conclusion', [p('Biodiversity loss is caused by interacting human pressures. Long-term conservation requires habitat protection, restoration, sustainable use, pollution control, invasive-species management and community participation.')]),
  ]),
  'ia2-q4a': a([
    S('comparison', 'In-situ and ex-situ conservation', [
      t(['Basis', 'In-situ conservation', 'Ex-situ conservation'], [
        ['Meaning', 'Conservation within the natural habitat.', 'Conservation outside the natural habitat.'],
        ['Location', 'Natural ecosystems and protected areas.', 'Managed facilities such as zoos, gardens and storage banks.'],
        ['Purpose', 'Protect species together with habitats and ecological interactions.', 'Safeguard selected species or genetic material under controlled conditions.'],
        ['Methods', 'National parks, wildlife sanctuaries and biosphere reserves.', 'Zoos, botanical gardens, seed/gene banks, tissue culture and cryopreservation.'],
        ['Examples', 'Bandipur National Park; wildlife sanctuaries; biosphere reserves.', 'Zoological gardens, botanical gardens and seed banks.'],
      ]),
      d('conservation', 'Existing project in-situ / ex-situ conservation diagram.'),
    ]),
    S('methods', 'Methods and examples', [
      l(['**National parks:** legally protected natural areas where ecosystems and wildlife are conserved.', '**Wildlife sanctuaries:** protected areas that provide refuge to wild animals and their habitats.', '**Biosphere reserves:** large areas organised into core, buffer and transition zones for conservation, research and sustainable use.', '**Zoos:** maintain selected animals under managed care and may support captive breeding, education and research.', '**Botanical gardens:** maintain living collections of plants for conservation, research and education.', '**Gene banks:** preserve seeds, tissues, pollen or other genetic material for future use.', '**Cryopreservation:** stores biological material at very low temperatures to slow biological activity and preserve it for long periods.']),
      n('The supplied notes describe protected areas and ex-situ conservation generally. Botanical-garden and cryopreservation details are supplementary explanations and require confirmation from an approved reference.', 'added'),
    ]),
    S('conclusion', 'Conclusion', [p('In-situ conservation protects biodiversity in functioning ecosystems, while ex-situ conservation provides additional protection for selected species and genetic resources. Both approaches are complementary.')]),
  ]),
  'ia2-q4b': a([
    S('overview', 'Biogeochemical cycles', [
      p('Biogeochemical cycles are natural pathways through which essential elements move between living organisms and the atmosphere, hydrosphere and lithosphere. The following five cycle explanations and diagrams are original study schematics and are supplementary because the supplied BCV755B notes do not sufficiently develop each cycle.'),
      t(['Cycle', 'Main processes'], [
        ['Carbon', 'Photosynthesis, feeding, respiration, decomposition, combustion and ocean exchange.'],
        ['Nitrogen', 'Nitrogen fixation, nitrification, assimilation, ammonification and denitrification.'],
        ['Oxygen', 'Photosynthesis, respiration, decomposition, combustion and air-water exchange.'],
        ['Phosphorus', 'Rock weathering, phosphate uptake, food-chain transfer, decomposition and sedimentation.'],
        ['Water', 'Evaporation, transpiration, condensation, precipitation, runoff and infiltration.'],
      ]),
    ]),
    S('cycles', 'Five cycles and their processes', [
      p('**Carbon cycle:** atmospheric CO₂ is absorbed by plants during photosynthesis. Carbon passes to animals through feeding. Respiration and decomposition return CO₂ to the atmosphere. Combustion of biomass and fossil fuels also releases carbon; oceans exchange and store carbon.'),
      d('carbon', 'Original study schematic of the carbon cycle.'),
      p('**Nitrogen cycle:** atmospheric N₂ is converted into usable compounds by nitrogen-fixing microorganisms and other fixation processes. Nitrifying bacteria convert ammonium to nitrite and nitrate. Plants assimilate nitrogen; animals obtain it through food. Decomposition returns ammonium, and denitrifying bacteria return N₂ to the atmosphere.'),
      d('nitrogen', 'Original study schematic of the nitrogen cycle.'),
      p('**Oxygen cycle:** green plants and algae release oxygen during photosynthesis. Organisms use oxygen in respiration; decomposition and combustion also consume oxygen. Oxygen moves between the atmosphere and water bodies.'),
      d('oxygen', 'Original study schematic of the oxygen cycle.'),
      p('**Phosphorus cycle:** weathering releases phosphate from rocks into soil and water. Plants absorb phosphate; animals obtain it through food. Excretion and decomposition return phosphorus to soil and water. Some phosphate settles as sediment and may form rock over long periods. Unlike carbon and nitrogen, phosphorus has no major gaseous phase.'),
      d('phosphorus', 'Original study schematic of the phosphorus cycle.'),
      p('**Water cycle:** solar energy drives evaporation from water bodies and transpiration from plants. Water vapour cools and condenses into clouds. Precipitation returns water to land and oceans. Surface runoff, infiltration and groundwater flow move water through catchments.'),
      d('water', 'Original study schematic of the water cycle.'),
    ]),
    S('importance', 'Importance to soil and ecosystems', [
      l(['Nutrient cycling replenishes soil nutrients needed for plant growth and supports soil fertility.', 'Photosynthesis and respiration link carbon and oxygen flows with primary productivity.', 'Nitrogen and phosphorus availability can limit plant and microbial growth; cycling makes these nutrients available again.', 'Water cycling supports soil moisture, groundwater recharge, aquatic habitats and ecosystem productivity.', 'Balanced cycles connect organisms with the physical environment and help maintain ecological stability.']),
    ]),
    S('conclusion', 'Conclusion', [p('The five cycles recycle essential matter and sustain soil fertility, ecosystem productivity and ecological balance. Their diagrams in this answer are original study schematics, not copied PDF figures.')]),
  ]),
  'ia2-q5a': a([
    S('definition', 'Global warming and greenhouse effect', [
      p('Global warming is the long-term increase in Earth’s average surface temperature, mainly due to higher concentrations of heat-trapping greenhouse gases. The natural greenhouse effect keeps the planet warm enough for life.'),
      l(['Solar radiation passes through the atmosphere and warms Earth’s surface.', 'The warm surface emits energy as long-wave infrared radiation.', 'Greenhouse gases absorb and re-emit part of this outgoing radiation, keeping the lower atmosphere warm.', 'Human activities increase greenhouse-gas concentrations and strengthen the natural greenhouse effect, causing additional warming.']),
      d('greenhouse', 'Existing project greenhouse-effect diagram.'),
    ]),
    S('gases', 'Major greenhouse gases', [
      t(['Gas', 'Major sources'], [
        ['Carbon dioxide (CO₂)', 'Fossil-fuel combustion, cement and industrial processes, and land-use change.'],
        ['Methane (CH₄)', 'Livestock, rice cultivation, landfills and fossil-fuel production.'],
        ['Nitrous oxide (N₂O)', 'Nitrogen fertilisers, agriculture and some industrial processes.'],
        ['Fluorinated gases', 'Refrigeration, air-conditioning and industrial applications.'],
      ]),
    ]),
    S('indicators', 'Indicators of global warming', [
      l(['Increase in long-term global and regional average temperature.', 'Retreat of glaciers and reduction in snow and ice cover.', 'Rise in global mean sea level due to ocean warming and land-ice loss.', 'Increase in ocean heat content and changes in marine conditions.', 'Changes in precipitation patterns and the frequency or intensity of some extremes.', 'Biological shifts such as changes in species ranges and seasonal timing.']),
    ]),
    S('conclusion', 'Conclusion', [p('Global warming is identified through long-term climate indicators. Reducing greenhouse-gas emissions is necessary to limit the enhanced greenhouse effect.')]),
  ]),
  'ia2-q5b': a([
    S('effects', 'Major effects of global warming', [
      l(['**Higher temperatures and heat stress:** more intense or prolonged hot conditions can affect outdoor workers, elderly people, children and people with existing health risks.', '**Changes in rainfall:** shifts in monsoon timing and rainfall distribution can increase water stress in some places and heavy-rainfall or flood risk in others.', '**Himalayan cryosphere changes:** warming contributes to glacier retreat and changes in snow and ice, affecting seasonal river flows and mountain hazards.', '**Coastal impacts:** sea-level rise and warmer oceans increase risks to low-lying coasts, estuaries and coastal infrastructure.', '**Agriculture and food security:** heat and rainfall variability can affect crop growth, irrigation demand, pests and yields.', '**Biodiversity:** species ranges, flowering and breeding seasons and habitat suitability can change.', '**Human health:** heat illness, some vector-borne disease risks and air-quality-related health burdens may increase.']),
    ]),
    S('india', 'Illustrative Indian contexts', [
      l(['Heatwave conditions in north, central and parts of peninsular India illustrate the importance of heat-health action plans.', 'Himalayan glacier and snow changes are important for mountain ecosystems, hazards and downstream water planning.', 'Low-lying coastal regions and islands face exposure to sea-level rise, erosion and storm-surge impacts.', 'Rainfall variability and intense monsoon rainfall can stress urban drainage, agriculture and water-management systems.']),
      n('These are qualitative examples for study, not case-specific attribution claims or statistics from the BCV755B notes. Use official IMD, MoES, CWC and peer-reviewed India assessments for district-level examples, trends and numerical evidence.', 'added'),
    ]),
    S('response', 'Adaptation and mitigation', [
      l(['Prepare heat-action plans, early warnings and public-health responses.', 'Improve water conservation, watershed management and climate-resilient agriculture.', 'Strengthen flood-risk planning, coastal protection and resilient infrastructure.', 'Reduce emissions through clean energy, energy efficiency, sustainable transport and ecosystem protection.']),
    ]),
    S('conclusion', 'Conclusion', [p('Global warming affects India through heat, water, mountains, coasts, agriculture, biodiversity and health. Adaptation reduces vulnerability, while mitigation limits future warming.')]),
  ]),
  'ia2-q6a': a([
    S('biodiversity', 'International biodiversity frameworks', [
      l(['**Convention on Biological Diversity (CBD):** promotes conservation of biological diversity, sustainable use of its components and fair and equitable sharing of benefits from genetic resources.', '**CITES:** regulates international trade in listed wild animals and plants to ensure trade does not threaten their survival.', '**Ramsar Convention:** supports conservation and wise use of wetlands.', '**Convention on Migratory Species (CMS):** encourages international cooperation for migratory species and their habitats.', '**World Heritage Convention:** recognises and protects natural and cultural heritage sites of outstanding universal value.']),
      n('The supplied Module 5 source audit identifies CBD, CITES and Ramsar coverage. The additional framework summaries are supplementary context and should be checked against official treaty texts.', 'added'),
    ]),
    S('climate', 'International climate-action agreements', [
      l(['**UN Framework Convention on Climate Change (UNFCCC):** provides the global framework for cooperation on climate change.', '**Kyoto Protocol:** established binding emission-reduction commitments for participating developed countries in its commitment periods.', '**Paris Agreement:** aims to hold the increase in global average temperature well below 2°C and pursue efforts to limit it to 1.5°C; countries communicate nationally determined contributions and strengthen them over time.']),
      n('Climate agreements are not developed in the supplied BCV755B notes to the same detail as biodiversity conventions. This section is supplementary academic context; verify treaty wording and current status from UNFCCC official sources.', 'added'),
    ]),
    S('actions', 'Global cooperation and implementation', [
      l(['Set national targets and implement biodiversity and climate action plans.', 'Protect and restore forests, wetlands, grasslands and marine ecosystems.', 'Support scientific monitoring, data sharing, technology transfer and capacity building.', 'Mobilise finance and involve governments, communities, businesses and civil society.', 'Review progress and strengthen commitments through international reporting and cooperation.']),
    ]),
    S('conclusion', 'Conclusion', [p('International agreements provide shared goals and cooperation for biodiversity conservation and climate action. Their success depends on effective national implementation, finance, monitoring and public participation.')]),
  ]),
  'ia2-q6b': a([
    S('meaning', 'Definition, objectives and need of EIA', [
      p('Environmental Impact Assessment (EIA) is a systematic process used to identify, predict and evaluate the likely environmental and related social effects of a proposed project before a decision is made. It helps decision-makers consider impacts, alternatives and mitigation in advance.'),
      l(['Identify likely effects on air, water, land, biodiversity and people.', 'Prevent or reduce adverse impacts through alternatives and mitigation.', 'Integrate environmental concerns into project planning and decision-making.', 'Provide information for public participation and transparent appraisal.', 'Support environmental management, monitoring and compliance after approval.']),
    ]),
    S('steps', 'Major steps in an EIA study', [
      l(['**Screening:** determine whether the proposal requires EIA and the applicable assessment route.', '**Scoping:** identify key issues, study boundaries and terms of reference.', '**Baseline studies:** document existing environmental conditions such as air, water, soil, ecology and social setting.', '**Impact prediction and evaluation:** assess likely positive and negative effects during construction and operation.', '**Alternatives and mitigation:** compare alternatives and propose measures to avoid, minimise or compensate for impacts.', '**EIA report / EMP:** prepare the assessment report and Environmental Management Plan.', '**Public consultation:** obtain and consider relevant concerns and suggestions from affected people and other stakeholders where required.', '**Appraisal and decision:** competent authority reviews the proposal and decides according to the applicable process.', '**Monitoring and compliance:** check implementation of conditions and environmental performance.']),
      d('eia', 'Existing project EIA process flowchart; use as a study sequence, not as a substitute for the current statutory notification.'),
    ]),
    S('india', 'EIA in India — source and legal caution', [
      p('In India, environmental clearance procedures are governed by the applicable Environment (Protection) Act framework and EIA notifications, with responsibilities assigned to the competent central or state authorities according to project category and the prevailing rules. Public consultation, appraisal and post-clearance compliance form important parts of the process where applicable.'),
      n('The supplied notes cover the statutory basis, project categories, public consultation and a hydropower case study. This answer presents the broad study sequence; current category thresholds, exemptions, authority roles, forms and amendments must be verified from the latest official notification. No current threshold is asserted here.', 'added'),
    ]),
    S('conclusion', 'Conclusion', [p('EIA supports environmentally informed project decisions by identifying impacts early, considering alternatives, involving stakeholders and monitoring mitigation. It is both a planning tool and a regulatory process.')]),
  ]),
};

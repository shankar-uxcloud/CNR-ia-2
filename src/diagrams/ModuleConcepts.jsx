import { Svg, Ar, Tx, Bx, Nb } from './kit';

/** Hand-drawable cause-and-effect diagram for soil erosion and conservation. */
export function SoilErosion() {
  return (
    <Svg vb="0 0 760 390" label="Soil erosion process: loss of vegetation exposes topsoil to raindrop impact and runoff, which carries fertile soil downslope; conservation cover and contour barriers reduce soil loss">
      <Tx x="380" y="26" s="m" b t="Soil erosion: process and control" />
      <Bx x={24} y={58} w={208} h={72} tone="g" b t={['Vegetation cover', 'Roots bind soil', 'Canopy softens rainfall']} lh={16} />
      <Bx x={276} y={58} w={208} h={72} tone="w" b t={['Exposed soil', 'Loss of plant cover', 'Topsoil becomes vulnerable']} lh={16} />
      <Bx x={528} y={58} w={208} h={72} tone="r" b t={['Erosion by water', 'Runoff detaches and', 'transports topsoil']} lh={16} />
      <Ar x1="232" y1="94" x2="274" y2="94" c="k" />
      <Ar x1="484" y1="94" x2="526" y2="94" c="k" />
      <Ar x1="632" y1="130" x2="632" y2="178" c="r" />
      <Bx x={150} y={184} w={460} h={62} tone="n" b t={['Consequences', 'Loss of humus and nutrients • lower infiltration • reduced soil fertility']} lh={17} />
      <Ar x1="380" y1="246" x2="380" y2="282" c="g" />
      <Bx x={48} y={288} w={664} h={70} tone="g" b t={['Soil conservation', 'Vegetative cover • contour ploughing • terracing • strip cropping', 'Check dams and suitable drainage where required']} lh={17} />
      <Tx x="380" y="378" s="xs" t="Exam drawing order: cover → exposed soil → runoff → topsoil loss → conservation." />
    </Svg>
  );
}

/** Roof runoff collection with separate storage and recharge pathways. */
export function RainwaterRecharge() {
  return (
    <Svg vb="0 0 760 430" label="Rainwater harvesting and groundwater recharge: roof runoff is conveyed through gutters and a first-flush filter to a storage tank or a recharge pit with filter media above the aquifer">
      <Tx x="380" y="24" s="m" b t="Rooftop rainwater harvesting and groundwater recharge" />
      <path d="M48 130 L140 62 L232 130" className="ln ln-k" style={{ strokeWidth: 4 }} />
      <path d="M70 128 V172 H212 V128" className="ln ln-k" style={{ strokeWidth: 3 }} />
      <Tx x="140" y="106" s="s" b t="Roof catchment" />
      <Ar x1="212" y1="150" x2="284" y2="150" c="b" />
      <Bx x={286} y={118} w={132} h={64} tone="b" b t={['Gutter and', 'downpipe']} lh={16} />
      <Ar x1="418" y1="150" x2="470" y2="150" c="b" />
      <Bx x={472} y={118} w={112} h={64} tone="w" b t={['First-flush', 'and filter']} lh={16} />
      <Ar x1="584" y1="150" x2="632" y2="150" c="b" />
      <Bx x={634} y={112} w={108} h={76} tone="g" b t={['Clean', 'rainwater']} lh={16} />
      <Ar d="M688,188 V230 H350 V258" c="g" />
      <Ar d="M688,230 H580 V258" c="g" />
      <Bx x={252} y={260} w={196} h={72} tone="b" b t={['Storage tank', 'Stored for later', 'non-potable use']} lh={16} />
      <Bx x={484} y={260} w={196} h={72} tone="g" b t={['Recharge pit / trench', 'Filtered water percolates', 'towards the aquifer']} lh={16} />
      <rect x="24" y="350" width="712" height="54" rx="10" className="f-gw" />
      <Tx x="380" y="382" s="s" b t="Groundwater aquifer – recharge increases infiltration and supports local groundwater storage" />
      <Ar x1="582" y1="332" x2="582" y2="348" c="g" />
      <Tx x="140" y="214" s="xs" t="Rainfall" />
      <Ar x1="140" y1="184" x2="140" y2="226" c="b" dash />
      <Tx x="380" y="418" s="xs" t="Provide suitable filtration and maintenance; do not direct contaminated runoff into an aquifer." />
    </Svg>
  );
}

/** Classification of pollutant origin and atmospheric formation. */
export function AirPollutionSources() {
  return (
    <Svg vb="0 0 760 390" label="Air pollution classification: natural and human-made sources emit primary pollutants; atmospheric reactions involving nitrogen oxides, volatile organic compounds and sunlight form secondary pollutants">
      <Tx x="380" y="24" s="m" b t="Sources and formation of air pollutants" />
      <Bx x={36} y={54} w={300} h={58} tone="g" b t={['Natural sources', 'Volcanoes • wildfires • dust • decay']} />
      <Bx x={424} y={54} w={300} h={58} tone="b" b t={['Human-made sources', 'Vehicles • industries • power plants']} />
      <Ar d="M186,112 V144 H380 V160" c="k" />
      <Ar d="M574,112 V144 H380" c="k" noHead />
      <Bx x={218} y={162} w={324} h={66} tone="w" b t={['Primary pollutants', 'CO • SO₂ • NOx • particulate matter • VOCs']} lh={17} />
      <Ar x1="380" y1="228" x2="380" y2="264" c="k" />
      <Bx x={218} y={266} w={324} h={58} tone="v" b t={['Atmospheric reactions', 'NOx + VOCs + sunlight; oxidation']} lh={17} />
      <Ar x1="380" y1="324" x2="380" y2="350" c="r" />
      <Tx x="380" y="372" s="s" b c="r" t="Secondary pollutants: ground-level ozone • PAN • acids" />
    </Svg>
  );
}

/** Three recognised levels of biodiversity. */
export function BiodiversityLevels() {
  return (
    <Svg vb="0 0 760 330" label="Three levels of biodiversity: genetic diversity within species, species diversity within communities, and ecosystem diversity among habitats and ecological systems">
      <Bx x={240} y={20} w={280} h={48} tone="n" b t="Biodiversity" />
      <Ar d="M380,68 V96 M120,96 H640 M120,96 V128 M380,96 V128 M640,96 V128" c="k" noHead />
      <Ar x1="120" y1="112" x2="120" y2="128" c="g" />
      <Ar x1="380" y1="112" x2="380" y2="128" c="b" />
      <Ar x1="640" y1="112" x2="640" y2="128" c="v" />
      <Bx x={18} y={130} w={204} h={76} tone="g" b t={['Genetic diversity', 'Variation within a species', 'e.g. crop varieties']} lh={16} />
      <Bx x={278} y={130} w={204} h={76} tone="b" b t={['Species diversity', 'Variety and abundance', 'of species in a habitat']} lh={16} />
      <Bx x={538} y={130} w={204} h={76} tone="v" b t={['Ecosystem diversity', 'Variety of habitats and', 'ecological processes']} lh={16} />
      <Tx x="120" y="246" s="s" b t="Genes within populations" />
      <Tx x="380" y="246" s="s" b t="Species within communities" />
      <Tx x="640" y="246" s="s" b t="Habitats across landscapes" />
      <Tx x="380" y="296" s="xs" t="The three levels are related and together describe biological diversity." />
    </Svg>
  );
}

/** Simplified terrestrial food web with energy-flow arrows and decomposers. */
export function FoodWeb() {
  return (
    <Svg vb="0 0 760 420" label="Simplified terrestrial food web: plants feed herbivores such as grasshoppers, rabbits and mice; these feed frogs, insect-eating birds and higher predators; decomposers recycle nutrients from dead organic matter">
      <Tx x="380" y="24" s="m" b t="Simplified terrestrial food web" />
      <Bx x={280} y={52} w={200} h={54} tone="g" b t={['Producers', 'Grass and other plants']} lh={16} />
      <Bx x={42} y={166} w={190} h={58} tone="n" b t={['Primary consumers', 'Grasshopper']} />
      <Bx x={528} y={166} w={190} h={58} tone="n" b t={['Primary consumers', 'Rabbit • mouse']} />
      <Bx x={270} y={268} w={220} h={58} tone="b" b t={['Secondary consumers', 'Frog • insect-eating bird']} lh={16} />
      <Bx x={528} y={268} w={190} h={58} tone="v" b t={['Higher predators', 'Snake • hawk']} lh={16} />
      <Bx x={42} y={350} w={676} h={48} tone="w" b t={['Decomposers: bacteria and fungi', 'Dead organisms and wastes → nutrients returned to soil']} lh={16} />
      <Ar d="M320,106 L150,164" c="g" />
      <Ar d="M440,106 L610,164" c="g" />
      <Ar d="M232,195 Q252,240 300,266" c="k" />
      <Ar d="M528,195 Q508,240 460,266" c="k" />
      <Ar d="M490,297 H526" c="v" />
      <Ar d="M618,224 V266" c="v" />
      <Ar d="M140,224 V348" c="w" />
      <Ar d="M380,326 V348" c="w" />
      <Ar d="M620,326 V348" c="w" />
      <Tx x="380" y="414" s="xs" t="Arrows show energy transfer from the food organism to the consumer; a food web contains interconnected feeding paths." />
    </Svg>
  );
}

/** Climate-driven ecosystem responses, without implying every species responds identically. */
export function ClimateImpacts() {
  return (
    <Svg vb="0 0 760 390" label="Climate change impacts on biodiversity: warming and altered rainfall and ocean conditions cause range shifts, phenological changes, habitat stress and marine heat impacts, which can disrupt populations and ecosystem interactions">
      <Tx x="380" y="24" s="m" b t="Climate change impacts on biodiversity" />
      <Bx x={230} y={50} w={300} h={58} tone="r" b t={['Changing climate conditions', 'Warming • rainfall shifts • ocean warming']} lh={17} />
      <Ar x1="380" y1="108" x2="380" y2="144" c="k" />
      <Ar d="M380,144 H100 V174 M380,144 V174 M380,144 H660 V174" c="k" noHead />
      <Ar x1="100" y1="158" x2="100" y2="174" c="g" />
      <Ar x1="380" y1="158" x2="380" y2="174" c="b" />
      <Ar x1="660" y1="158" x2="660" y2="174" c="v" />
      <Bx x={12} y={176} w={176} h={72} tone="g" b t={['Range shifts', 'Movement towards', 'cooler areas']} lh={16} />
      <Bx x={292} y={176} w={176} h={72} tone="b" b t={['Phenology shifts', 'Changes in flowering,', 'breeding and migration']} lh={16} />
      <Bx x={572} y={176} w={176} h={72} tone="v" b t={['Habitat stress', 'Drought, sea-level rise,', 'coral bleaching']} lh={16} />
      <Ar d="M100,248 V282 H380 M380,248 V282 M660,248 V282 H380" c="k" noHead />
      <Ar x1="380" y1="282" x2="380" y2="306" c="r" />
      <Bx x={170} y={308} w={420} h={58} tone="r" b t={['Ecological consequences', 'Population stress • altered interactions • food-web disruption']} lh={17} />
      <Tx x="380" y="384" s="xs" t="Impacts vary by species, region, exposure and capacity to adapt or move." />
    </Svg>
  );
}

/** Land categories reproduced from the existing Module 1 answer table. */
export function LandUseClassification() {
  return (
    <Svg vb="0 0 760 340" label="Classification of land types into arable, forest, pasture and grazing, barren or wasteland, and urban or industrial uses">
      <Bx x={250} y={18} w={260} h={48} tone="n" b t="Land as a resource" />
      <Ar d="M380,66 V94 M84,94 H676" c="k" noHead />
      {[82,230,380,528,676].map((x,i)=><Ar key={x} x1={x} y1="94" x2={x} y2="126" c={['g','g','n','w','b'][i]} />)}
      <Bx x={12} y={128} w={140} h={86} tone="g" b s="s" t={['Arable land','Cultivation']} lh={17} />
      <Bx x={160} y={128} w={140} h={86} tone="g" b s="s" t={['Forest land','Trees and habitats']} lh={17} />
      <Bx x={308} y={128} w={140} h={86} tone="n" b s="s" t={['Pasture / grazing','Grasslands']} lh={17} />
      <Bx x={456} y={128} w={140} h={86} tone="w" b s="s" t={['Barren / wasteland','Rocky or degraded']} lh={17} />
      <Bx x={604} y={128} w={140} h={86} tone="b" b s="s" t={['Urban / industrial','Built infrastructure']} lh={17} />
      <Tx x="380" y="264" s="s" b t="Land capability and suitability guide appropriate use." />
      <Tx x="380" y="290" s="xs" t="Categories are broad planning classes; local land-use inventories may use more detailed classifications." />
    </Svg>
  );
}

/** Environmental pathways associated with forest-cover removal. */
export function DeforestationImpacts() {
  return (
    <Svg vb="0 0 760 390" label="Deforestation impacts: forest clearing removes habitat and root cover, increasing soil erosion and runoff, disturbing water cycles, reducing carbon storage and affecting livelihoods">
      <Bx x={245} y={24} w={270} h={54} tone="r" b t={['Deforestation','Forest-cover removal']} lh={17} />
      <Ar x1="380" y1="78" x2="380" y2="112" c="r" />
      <Ar d="M380,112 H90 V142 M380,112 H280 V142 M380,112 H480 V142 M380,112 H670 V142" c="k" noHead />
      {[90,280,480,670].map((x,i)=><Ar key={x} x1={x} y1="126" x2={x} y2="142" c={['g','w','b','v'][i]} />)}
      <Bx x={8} y={144} w={164} h={82} tone="g" b s="s" t={['Habitat loss','Fragmentation','Biodiversity decline']} lh={16} />
      <Bx x={198} y={144} w={164} h={82} tone="w" b s="s" t={['Soil impacts','Erosion','Nutrient loss']} lh={16} />
      <Bx x={398} y={144} w={164} h={82} tone="b" b s="s" t={['Water impacts','More runoff','Altered recharge']} lh={16} />
      <Bx x={588} y={144} w={164} h={82} tone="v" b s="s" t={['Climate / people','Less carbon storage','Livelihood pressure']} lh={16} />
      <Ar d="M90,226 V266 H380 M280,226 V266 M480,226 V266 M670,226 V266 H380" c="k" noHead />
      <Ar x1="380" y1="266" x2="380" y2="288" c="g" />
      <Bx x={145} y={290} w={470} h={62} tone="g" b t={['Response','Protect forests • restore native cover • sustainable forestry • community stewardship']} lh={17} />
      <Tx x="380" y="378" s="xs" t="Impacts depend on the location, scale and type of forest conversion." />
    </Svg>
  );
}

/** Catchment-scale watershed interventions and their linked outcomes. */
export function WatershedManagement() {
  return (
    <Svg vb="0 0 760 390" label="Watershed management: rainfall over a catchment is managed through vegetation, contour bunds, check dams and recharge structures to reduce erosion, slow runoff and support groundwater recharge">
      <Tx x="380" y="24" s="m" b t="Integrated watershed management" />
      <path d="M24 168 L142 72 L260 168 L382 104 L510 168 L640 82 L736 168" className="ln ln-g" style={{strokeWidth:3}} />
      <Tx x="380" y="58" s="xs" b t="Catchment boundary / ridge line" />
      <Ar d="M142,82 L142,132 M382,114 L382,164 M640,92 L640,144" c="b" dash />
      <Tx x="142" y="146" s="xs" c="b" t="Rainfall" />
      <Tx x="382" y="180" s="xs" c="b" t="Rainfall" />
      <Tx x="640" y="160" s="xs" c="b" t="Rainfall" />
      <Bx x={24} y={208} w={170} h={68} tone="g" b s="s" t={['Vegetation cover','Slows runoff','binds soil']} lh={16} />
      <Bx x={210} y={208} w={170} h={68} tone="n" b s="s" t={['Contour bunds','Slow slope runoff','trap sediment']} lh={16} />
      <Bx x={396} y={208} w={170} h={68} tone="b" b s="s" t={['Check dams','Store runoff','reduce flow speed']} lh={16} />
      <Bx x={582} y={208} w={154} h={68} tone="v" b s="s" t={['Recharge pits','Promote','infiltration']} lh={16} />
      <Ar x1="109" y1="276" x2="109" y2="308" c="g" />
      <Ar x1="295" y1="276" x2="295" y2="308" c="k" />
      <Ar x1="481" y1="276" x2="481" y2="308" c="b" />
      <Ar x1="659" y1="276" x2="659" y2="308" c="v" />
      <Bx x={40} y={310} w={680} h={54} tone="g" b t={['Catchment outcomes','Less soil loss • moderated runoff • groundwater recharge • improved water availability']} lh={17} />
      <Tx x="380" y="384" s="xs" t="Plan land, water and community measures together at the catchment scale." />
    </Svg>
  );
}

/** Health, ecosystem, material and economic consequences of polluted air. */
export function AirPollutionImpacts() {
  return (
    <Svg vb="0 0 760 360" label="Air pollution impacts on human health, ecosystems and crops, buildings and materials, and economic productivity and healthcare costs">
      <Bx x={250} y={20} w={260} h={52} tone="r" b t="Air pollution exposure" />
      <Ar x1="380" y1="72" x2="380" y2="104" c="k" />
      <Ar d="M380,104 H92 V132 M380,104 H284 V132 M380,104 H476 V132 M380,104 H668 V132" c="k" noHead />
      {[92,284,476,668].map((x,i)=><Ar key={x} x1={x} y1="116" x2={x} y2="132" c={['r','g','b','v'][i]} />)}
      <Bx x={10} y={134} w={164} h={100} tone="r" b s="s" t={['Human health','Respiratory and','cardiovascular','effects']} lh={16} />
      <Bx x={202} y={134} w={164} h={100} tone="g" b s="s" t={['Ecosystems','Crop injury','Acid deposition','habitat stress']} lh={16} />
      <Bx x={394} y={134} w={164} h={100} tone="b" b s="s" t={['Materials','Corrosion','soiling and','surface damage']} lh={16} />
      <Bx x={586} y={134} w={164} h={100} tone="v" b s="s" t={['Economy','Healthcare costs','absenteeism','productivity loss']} lh={16} />
      <Ar d="M92,234 V270 H380 M284,234 V270 M476,234 V270 M668,234 V270 H380" c="k" noHead />
      <Ar x1="380" y1="270" x2="380" y2="294" c="g" />
      <Bx x={180} y={296} w={400} h={48} tone="g" b t="Prevention at source + suitable emission-control equipment" />
    </Svg>
  );
}

/** Major categories of biodiversity value represented in the answer. */
export function BiodiversityValues() {
  return (
    <Svg vb="0 0 760 340" label="Biodiversity values: ecological services, economic resources, social and cultural significance, and scientific, educational and ethical values">
      <Bx x={250} y={18} w={260} h={48} tone="n" b t="Values of biodiversity" />
      <Ar d="M380,66 V94 M94,94 H666" c="k" noHead />
      {[94,284,476,666].map((x,i)=><Ar key={x} x1={x} y1="94" x2={x} y2="126" c={['g','b','v','w'][i]} />)}
      <Bx x={12} y={128} w={164} h={104} tone="g" b s="s" t={['Ecological','Nutrient cycling','pollination','soil and water']} lh={16} />
      <Bx x={202} y={128} w={164} h={104} tone="b" b s="s" t={['Economic','Food • medicines','fisheries','forest products']} lh={16} />
      <Bx x={394} y={128} w={164} h={104} tone="v" b s="s" t={['Social / cultural','Traditions','recreation','community identity']} lh={16} />
      <Bx x={584} y={128} w={164} h={104} tone="w" b s="s" t={['Scientific / ethical','Research • learning','intrinsic value','future options']} lh={16} />
      <Tx x="380" y="280" s="s" b t="These values are interdependent and support human well-being." />
      <Tx x="380" y="306" s="xs" t="Examples are categories, not a ranking of the importance of species or ecosystems." />
    </Svg>
  );
}

/** Major direct and indirect pressures on biodiversity. */
export function BiodiversityThreats() {
  return (
    <Svg vb="0 0 760 360" label="Major threats to biodiversity: habitat loss and fragmentation, overexploitation, invasive alien species, pollution and climate change contribute to population decline and ecosystem disruption">
      <Bx x={250} y={18} w={260} h={48} tone="r" b t="Pressures on biodiversity" />
      <Ar x1="380" y1="66" x2="380" y2="92" c="r" />
      <Ar d="M380,92 H94 V118 M380,92 H284 V118 M380,92 H476 V118 M380,92 H666 V118" c="k" noHead />
      {[94,284,476,666].map((x,i)=><Ar key={x} x1={x} y1="102" x2={x} y2="118" c={['r','w','v','b'][i]} />)}
      <Bx x={12} y={120} w={164} h={80} tone="r" b s="s" t={['Habitat loss','and fragmentation']} />
      <Bx x={202} y={120} w={164} h={80} tone="w" b s="s" t={['Overexploitation','and illegal trade']} />
      <Bx x={394} y={120} w={164} h={80} tone="v" b s="s" t={['Invasive alien','species']} />
      <Bx x={584} y={120} w={164} h={80} tone="b" b s="s" t={['Pollution and','climate change']} />
      <Ar d="M94,200 V236 H380 M284,200 V236 M476,200 V236 M666,200 V236 H380" c="k" noHead />
      <Ar x1="380" y1="236" x2="380" y2="258" c="r" />
      <Bx x={170} y={260} w={420} h={58} tone="r" b t={['Biodiversity decline','Population loss • disrupted interactions • reduced ecosystem resilience']} lh={17} />
      <Tx x="380" y="346" s="xs" t="Conservation combines habitat protection, sustainable use, restoration and pollution control." />
    </Svg>
  );
}

/** Indian EIA Notification workflow; screening and public consultation are conditional as noted. */
export function EiaNotificationFlow() {
  const stages = [
    ['Screening', 'Category B proposals only', 'n'],
    ['Scoping', 'Terms of Reference (ToR)', 'b'],
    ['Public consultation', 'Where applicable', 'g'],
    ['Appraisal and decision', 'EAC / SEAC review', 'v'],
  ];
  const xs = [18, 208, 398, 588];
  return (
    <Svg vb="0 0 760 390" label="EIA Notification 2006 workflow: project categorisation, Category B screening where applicable, scoping and terms of reference, EIA study and public consultation where required, appraisal and environmental-clearance decision, followed by monitoring">
      <Tx x="380" y="24" s="m" b t="Environmental Impact Assessment (EIA) – India" />
      <Bx x={235} y={42} w={290} h={48} tone="n" b s="s" t={['Project categorisation', 'Category A – central • Category B – state']} lh={16} />
      <Ar x1="380" y1="90" x2="380" y2="116" c="k" />
      {stages.map((stage, i) => (
        <g key={stage[0]}>
          <Bx x={xs[i]} y={120} w={i === 3 ? 154 : 164} h={86} tone={stage[2]} b s="s" t={[stage[0], stage[1]]} lh={18} />
          <Nb x={xs[i] + 16} y={136} n={i + 1} tone={stage[2]} />
          {i < stages.length - 1 && i !== 1 && <Ar x1={xs[i] + 164} y1="163" x2={xs[i + 1] - 3} y2="163" c="k" />}
        </g>
      ))}
      <Bx x={42} y={232} w={676} h={72} tone="b" s="s" t={['EIA study under the approved ToR', 'Baseline data → impact prediction → alternatives → mitigation → Environmental Management Plan (EMP)']} lh={18} />
      <Ar d="M290,206 V220 H380 V230" c="b" />
      <Ar d="M380,304 V314 H480 V208" c="b" />
      <Bx x={92} y={326} w={576} h={46} tone="g" s="s" b t="After clearance: implement conditions, monitor impacts and submit compliance reports" />
      <Ar x1="380" y1="304" x2="380" y2="324" c="g" />
      <Tx x="380" y="386" s="xs" t="Screening applies to Category B proposals; public consultation and exemptions follow the applicable notification provisions." />
    </Svg>
  );
}

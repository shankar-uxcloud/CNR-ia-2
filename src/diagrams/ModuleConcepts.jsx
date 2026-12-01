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
      <Ar d="M688,230 H580 V258" c="g" noHead />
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
    <Svg vb="0 0 760 420" label="Simplified terrestrial food web: plants feed herbivores, herbivores and smaller consumers feed predators, and decomposers recycle nutrients from dead organic matter">
      <Tx x="380" y="24" s="m" b t="Simplified terrestrial food web" />
      <Bx x={280} y={52} w={200} h={54} tone="g" b t={['Producers', 'Grass and other plants']} lh={16} />
      <Bx x={42} y={166} w={190} h={58} tone="n" b t={['Primary consumers', 'Grasshopper • rabbit']} lh={16} />
      <Bx x={285} y={166} w={190} h={58} tone="n" b t={['Primary consumers', 'Mouse • caterpillar']} lh={16} />
      <Bx x={528} y={166} w={190} h={58} tone="b" b t={['Secondary consumers', 'Frog • insect-eating bird']} lh={16} />
      <Bx x={282} y={274} w={196} h={56} tone="v" b t={['Higher-level predator', 'Snake • hawk']} lh={16} />
      <Bx x={42} y={350} w={676} h={48} tone="w" b t={['Decomposers: bacteria and fungi', 'Dead organisms and wastes → nutrients returned to soil']} lh={16} />
      <Ar d="M330,106 L142,164" c="g" />
      <Ar d="M380,106 V164" c="g" />
      <Ar d="M430,106 L623,164" c="g" />
      <Ar d="M232,194 L282,294" c="k" />
      <Ar d="M380,224 V272" c="k" />
      <Ar d="M623,224 L478,294" c="b" />
      <Ar d="M140,224 L140,348" c="w" />
      <Ar d="M380,330 V348" c="w" />
      <Ar d="M620,224 L620,348" c="w" />
      <Tx x="380" y="414" s="xs" t="Arrows show the direction of energy transfer: from the food organism to the consumer." />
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

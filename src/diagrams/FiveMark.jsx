import { Svg, Ar, Tx, Bx } from './kit';

export function SoilFoodSecurity() {
  return (
    <Svg vb="0 0 760 390" label="Soil degradation causes reduced soil functions, lower crop productivity and weaker food security">
      <Tx x="380" y="28" s="m" b t="Soil degradation and food security" />
      <Bx x={30} y={62} w={210} h={92} tone="w" t={['Causes', 'Erosion • compaction', 'Salinity • contamination']} lh={16} />
      <Bx x={275} y={62} w={210} h={92} tone="n" t={['Soil functions decline', 'Less fertility and organic matter', 'Poor water storage and rooting']} lh={16} />
      <Bx x={520} y={62} w={210} h={92} tone="r" t={['Agricultural effects', 'Lower crop yield and quality', 'Higher input costs']} lh={16} />
      <Ar x1="240" y1="108" x2="273" y2="108" c="k" />
      <Ar x1="485" y1="108" x2="518" y2="108" c="k" />
      <Ar x1="625" y1="154" x2="625" y2="205" c="r" />
      <Bx x={150} y={210} w={460} h={72} tone="b" t={['Food-security risks', 'Reduced food availability • unstable supply • greater vulnerability']} lh={17} />
      <Ar x1="380" y1="282" x2="380" y2="315" c="g" />
      <Bx x={120} y={318} w={520} h={54} tone="g" t="Conservation: cover crops • organic matter • contour farming • proper irrigation and drainage" />
    </Svg>
  );
}

export function LandUsePlanning() {
  const steps = [
    ['Assess land', 'Soil • slope • water • ecology'],
    ['Plan together', 'Community • experts • agencies'],
    ['Allocate uses', 'Zoning • capability • suitability'],
    ['Protect and restore', 'Soil • forests • wetlands'],
    ['Monitor and adapt', 'Review • revise • improve'],
  ];
  return (
    <Svg vb="0 0 760 330" label="Sustainable land-use planning sequence from assessment to monitoring">
      <Tx x="380" y="28" s="m" b t="Sustainable land-use planning" />
      {steps.map((step, index) => {
        const x = 18 + index * 148;
        return (
          <g key={step[0]}>
            <Bx x={x} y={95} w={132} h={112} tone={index === 4 ? 'g' : 'n'} />
            <Tx x={x + 66} y={130} s="s" b t={step[0]} />
            <Tx x={x + 66} y={163} s="xs" t={step[1].split(' • ')} lh={14} />
            {index < steps.length - 1 ? <Ar x1={x + 133} y1="151" x2={x + 146} y2="151" c="k" /> : null}
          </g>
        );
      })}
      <Tx x="380" y="260" s="s" t="Balance economic development, social needs and environmental protection" />
      <Tx x="380" y="282" s="xs" t="Use the watershed as a planning unit and revise decisions when evidence changes" />
    </Svg>
  );
}

export function BasinImbalance() {
  return (
    <Svg vb="0 0 760 390" label="Comparison of water-surplus and water-deficit basins and integrated management">
      <Tx x="380" y="28" s="m" b t="Water availability varies by basin and season" />
      <Bx x={35} y={66} w={320} h={58} tone="b" b t="Water-surplus basins" />
      <Bx x={405} y={66} w={320} h={58} tone="r" b t="Water-deficit basins" />
      <Bx x={35} y={142} w={320} h={116} tone="n" t={['Notes examples', 'Mahanadi • Godavari', 'Higher assessed availability', 'during some periods']} lh={17} />
      <Bx x={405} y={142} w={320} h={116} tone="n" t={['Notes examples', 'Krishna • Pennar • Cauvery • Vaigai', 'Demand may exceed', 'dependable availability']} lh={17} />
      <Ar x1="195" y1="258" x2="195" y2="294" c="k" />
      <Ar x1="565" y1="258" x2="565" y2="294" c="k" />
      <Bx x={90} y={300} w={580} h={60} tone="g" t={['Integrated basin planning', 'Conservation • efficient use • ecological flows • fair agreements']} lh={16} />
    </Svg>
  );
}

export function WaterDistribution() {
  return (
    <Svg vb="0 0 760 390" label="Global water distribution: about 97.5 percent is saline and 2.5 percent is freshwater; freshwater is mainly stored in glaciers and ice caps, groundwater and other stores">
      <Tx x="380" y="28" s="m" b t="Global water resources" />
      <Bx x={35} y={64} w={330} h={70} tone="b" b t={['Saline water', 'About 97.5% of all global water']} lh={18} />
      <Bx x={395} y={64} w={330} h={70} tone="g" b t={['Freshwater', 'About 2.5% of all global water']} lh={18} />
      <Ar d="M560,134 V164 H380 V184" c="k" noHead />
      <Ar x1="143" y1="184" x2="617" y2="184" c="k" noHead />
      <Ar x1="143" y1="184" x2="143" y2="204" c="k" />
      <Ar x1="380" y1="184" x2="380" y2="204" c="k" />
      <Ar x1="617" y1="184" x2="617" y2="204" c="k" />
      <Bx x={35} y={206} w={215} h={92} tone="n" b t={['Glaciers and ice caps', 'About 68.7%', 'of freshwater']} lh={17} />
      <Bx x={273} y={206} w={215} h={92} tone="n" b t={['Groundwater', 'About 30.1%', 'of freshwater']} lh={17} />
      <Bx x={510} y={206} w={215} h={92} tone="n" b t={['Other freshwater stores', 'About 1.2%', 'including soil, lakes and air']} lh={17} />
      <Tx x="380" y="344" s="xs" t="Percentages in the lower row are shares of freshwater, not of all global water." />
      <Tx x="380" y="364" s="xs" t="The small surface-water share is only part of the 'other freshwater stores' category." />
    </Svg>
  );
}

export function RiverLinking() {
  return (
    <Svg vb="0 0 760 410" label="National River Linking Project concept divided into Himalayan and Peninsular components, with proposed reservoirs and link canals connecting selected river basins">
      <Bx x={220} y={18} w={320} h={58} tone="n" b t="National River Linking Project" />
      <Ar d="M380,76 V104 M190,104 H570" c="k" noHead />
      <Ar x1="190" y1="104" x2="190" y2="132" c="b" />
      <Ar x1="570" y1="104" x2="570" y2="132" c="g" />
      <Bx x={28} y={134} w={324} h={58} tone="b" b t="Himalayan component" />
      <Bx x={408} y={134} w={324} h={58} tone="g" b t="Peninsular component" />
      <Ar x1="190" y1="192" x2="190" y2="216" c="b" />
      <Ar x1="570" y1="192" x2="570" y2="216" c="g" />
      <Bx x={28} y={218} w={324} h={112} tone="n" t={['Ganga • Brahmaputra and tributaries', 'Proposed storage reservoirs', 'and link canals to selected basins']} lh={17} />
      <Bx x={408} y={218} w={324} h={112} tone="n" t={['Mahanadi • Godavari systems', 'Proposed links towards Krishna,', 'Pennar and Cauvery basins']} lh={17} />
      <Tx x="380" y="366" s="xs" t="Conceptual proposal: links, feasibility and transfers are subject to basin studies, agreements and clearances." />
      <Tx x="380" y="386" s="xs" t="Potential benefits must be weighed against ecological flows, displacement, biodiversity and cost." />
    </Svg>
  );
}

export function SeawaterIngress() {
  return (
    <Svg vb="0 0 760 430" label="Coastal aquifer cross-section: freshwater normally flows seaward above denser saline groundwater; excessive pumping lowers freshwater pressure and allows the saline interface to move inland">
      <Tx x="380" y="24" s="m" b t="Seawater intrusion in a coastal aquifer" />
      <rect x="18" y="116" width="156" height="190" rx="8" className="f-sea" />
      <Tx x="96" y="150" s="s" b t={['Sea', 'saline water']} lh={16} />
      <path d="M174 210 L740 170 L740 344 L174 344 Z" className="f-land" />
      <path d="M174 244 Q360 222 520 242 Q650 260 740 230 L740 344 L174 344 Z" className="f-gw" />
      <path d="M174 286 Q290 270 410 296 Q485 314 548 344 L174 344 Z" className="f-sea" />
      <path d="M174 286 Q290 270 410 296 Q485 314 548 344" className="ln ln-b dash" />
      <Tx x="330" y="258" s="s" b c="g" t="Freshwater zone" />
      <Tx x="294" y="326" s="s" b c="w" t="Saline wedge" />
      <Ar d="M640,250 Q480,230 320,250 Q240,258 188,264" c="g" flow />
      <Tx x="410" y="226" s="xs" b c="g" t="Natural freshwater flow towards sea" />
      {/* Pumping well and drawdown */}
      <rect x="570" y="124" width="18" height="174" rx="3" className="f-tube" />
      <path d="M579 124 V92" className="ln ln-r" />
      <Ar x1="579" y1="120" x2="579" y2="82" c="r" />
      <Tx x="604" y="92" a="start" s="s" b c="r" t={['Pumping well', 'excessive abstraction']} lh={15} />
      <path d="M480 242 Q579 190 680 238" className="ln ln-r dash" />
      <Tx x="580" y="286" s="xs" b c="r" t="Lowered freshwater head" />
      <Ar d="M178,278 Q240,278 300,290" c="r" />
      <Tx x="216" y="366" s="xs" t="Saline interface moves inland when freshwater pressure is reduced." />
      <Bx x={58} y={380} w={644} h={38} tone="g" s="xs" b t="Control: regulate pumping • recharge with suitable freshwater • monitor groundwater levels and salinity" />
    </Svg>
  );
}


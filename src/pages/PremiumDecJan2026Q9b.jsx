import { ArrowLeft, ArrowRight, BookOpen, Building2, Factory, Mountain, FlaskConical, Route, Recycle, ShieldCheck, Sparkles, ClipboardCheck, Zap } from 'lucide-react';
import './PremiumDecJan2026Q9b.css';

const groups = [
  {
    id: 'resource', title: 'Mining, extraction & power', tone: 'cyan', icon: Mountain,
    projects: [
      ['Mining of minerals', 'Extraction of coal, iron ore, limestone and other minerals. Environmental appraisal considers land disturbance, overburden, dust, mine drainage and rehabilitation. The Schedule specifies lease-area thresholds and special provisions such as asbestos mining.'],
      ['Offshore and onshore oil and gas projects', 'Exploration, development and production of petroleum and natural gas can affect land, marine habitats, groundwater and air quality through drilling, flaring, spills and associated infrastructure.'],
      ['River-valley and hydroelectric projects', 'Dams and hydropower schemes can submerge land, alter river flow, affect aquatic ecology and displace communities. The Schedule distinguishes projects by generation capacity and other conditions.'],
      ['Irrigation projects', 'Large irrigation schemes and reservoirs can change drainage, water availability, soil conditions and habitats. Applicability depends on culturable command area and specified conditions.'],
      ['Thermal power plants', 'Coal-, lignite-, gas- and other fuel-based power stations can emit air pollutants, greenhouse gases and generate ash and wastewater. Capacity and fuel-specific thresholds apply.'],
      ['Nuclear power projects and nuclear-fuel processing', 'Nuclear generating stations and facilities processing nuclear fuel require careful appraisal of radiological safety, cooling-water use, waste management and emergency preparedness.']
    ]
  },
  {
    id: 'primary', title: 'Primary processing & materials', tone: 'violet', icon: Factory,
    projects: [
      ['Coal washeries', 'Coal washing separates impurities and adjusts coal quality. Appraisal considers coal rejects, slurry, wastewater, dust and transport impacts; the Schedule specifies throughput thresholds.'],
      ['Mineral beneficiation plants', 'These plants physically or chemically upgrade ores by separating valuable minerals from gangue. Tailings, process chemicals, water use and waste disposal are important concerns.'],
      ['Metallurgical industries', 'Ferrous and non-ferrous metal production and processing may involve furnaces, smelting, slag, heavy metals and air emissions. The Schedule differentiates primary and secondary units and their capacities.'],
      ['Cement plants', 'Cement manufacture involves quarrying, crushing, grinding and high-temperature kilns. Key concerns include particulate emissions, fuel use, quarry impacts and transport.'],
      ['Petroleum refining industries', 'Refineries process crude oil into fuels and other products. Potential impacts include refinery emissions, wastewater, hazardous residues, odour and risks associated with storage and pipelines.'],
      ['Coke-oven and coal-tar processing units', 'Coal carbonisation and coal-tar processing can release particulate matter and hazardous organic compounds. The Schedule sets capacity-related conditions.']
    ]
  },
  {
    id: 'chemical', title: 'Chemical & manufacturing industries', tone: 'pink', icon: FlaskConical,
    projects: [
      ['Chlor-alkali industries', 'These units manufacture chlorine, caustic soda and related chemicals. Appraisal examines chemical handling, process emissions, wastewater and safeguards against hazardous releases.'],
      ['Chemical-fertiliser industries', 'Fertiliser production may involve ammonia, acids and other chemical processes. Important concerns include energy use, air emissions, effluents and chemical storage.'],
      ['Pesticide manufacturing units', 'Technical-grade pesticide production and specified intermediates can involve toxic substances. Environmental review focuses on hazardous chemicals, process safety, emissions and waste treatment.'],
      ['Petrochemical complexes', 'Petrochemical complexes convert petroleum or natural-gas feedstocks into industrial chemicals and polymers. They may involve large energy demand, volatile emissions and complex effluent streams.'],
      ['Synthetic organic chemical industries', 'This group includes specified dyes and dye intermediates, bulk drugs and intermediates, synthetic rubber and other organic chemicals. Solvents, toxic inputs and wastewater require control.'],
      ['Distilleries', 'Molasses-based and specified non-molasses distilleries generate high-strength wastewater and organic residues such as spent wash. Treatment and disposal are major appraisal issues.'],
      ['Pulp and paper industries', 'Pulping, bleaching and paper manufacture can consume substantial water and generate wastewater, sludge and air emissions. The Schedule distinguishes waste-paper and ready-pulp processes.']
    ]
  },
  {
    id: 'infrastructure', title: 'Infrastructure & transport', tone: 'blue', icon: Route,
    projects: [
      ['Airports and commercial airstrips', 'Airport development can require large land areas and affect noise levels, drainage, local air quality, habitats and traffic. The Schedule includes commercial-use airstrips, subject to stated exemptions.'],
      ['Ship-breaking yards', 'Ship dismantling can generate hazardous wastes, oils, asbestos-containing materials and contaminated scrap. Safe material recovery and waste handling are key concerns.'],
      ['Ports, harbours and breakwaters', 'Port development and dredging can disturb coastal and marine habitats, alter sediment movement and affect fisheries and water quality. Cargo or fish-handling thresholds and conditions apply.'],
      ['Highways and expressways', 'New highways and specified expansions may cause land acquisition, habitat fragmentation, noise, dust, runoff and community impacts. The Schedule distinguishes national and state highway cases.']
    ]
  },
  {
    id: 'waste', title: 'Waste management & environmental services', tone: 'emerald', icon: Recycle,
    projects: [
      ['Common hazardous-waste treatment, storage and disposal facilities (TSDFs)', 'Centralised facilities treat, store or dispose of hazardous industrial waste through processes such as incineration and engineered landfilling. Risks include leachate, emissions and soil or groundwater contamination.'],
      ['Bio-medical waste treatment facilities', 'These facilities treat waste from healthcare activities. Appraisal considers infectious waste handling, treatment emissions, ash or residues and protection of workers and nearby communities.'],
      ['Common effluent treatment plants (CETPs)', 'CETPs collect and treat wastewater from groups of industries. Their performance is important for reducing pollutant loads discharged into rivers, lakes and other receiving environments.'],
      ['Common municipal solid-waste management facilities', 'Centralised facilities may process, compost, recover, treat or dispose of municipal solid waste. Appraisal considers odour, leachate, landfill gas, traffic and residual waste.']
    ]
  },
  {
    id: 'urban', title: 'Industrial areas, buildings & townships', tone: 'amber', icon: Building2,
    projects: [
      ['Industrial estates, parks and special economic zones', 'Planned industrial areas can concentrate multiple industries and shared infrastructure. The Schedule considers the types of industries housed and the estate area, including Category A/B triggers.'],
      ['Building and construction projects', 'Large building developments can affect land use, water demand, sewage generation, solid waste, energy use and traffic. The Schedule uses built-up-area thresholds and specified exclusions.'],
      ['Area-development projects and townships', 'Large planned urban developments may alter land cover, drainage, water demand, sewage loads, transport and local ecology. The Schedule specifies development-area thresholds and conditions.']
    ]
  }
];

const allProjects = groups.flatMap(group => group.projects.map((project, index) => ({
  id: group.id + '-' + index, group: group.title, title: project[0], detail: project[1], tone: group.tone
})));

function ProjectCards() {
  return (
    <div className="q9b-groups">
      {groups.map((group, groupIndex) => {
        const Icon = group.icon;
        return (
          <section className={'q9b-group q9b-' + group.tone} key={group.id} aria-labelledby={'q9b-group-' + group.id}>
            <header className="q9b-group-heading">
              <span className="q9b-group-index">{String(groupIndex + 1).padStart(2, '0')}</span>
              <Icon aria-hidden="true" />
              <div><h3 id={'q9b-group-' + group.id}>{group.title}</h3><p>{group.projects.length} project types</p></div>
            </header>
            <div className="q9b-project-grid">
              {group.projects.map((project, index) => (
                <article className="q9b-project-card" key={project[0]}>
                  <div className="q9b-card-top"><span>{String(allProjects.findIndex(item => item.title === project[0]) + 1).padStart(2, '0')}</span><small>{group.id.toUpperCase()}</small></div>
                  <h4>{project[0]}</h4>
                  <p>{project[1]}</p>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function SectorMap() {
  const colors = ['#22d3ee', '#a78bfa', '#f472b6', '#60a5fa', '#34d399', '#fbbf24'];
  return (
    <section className="q9b-panel q9b-map" aria-labelledby="q9b-map-title">
      <div className="q9b-section-heading"><span>ORIGINAL STUDY SCHEMATIC · 01</span><h2 id="q9b-map-title">EIA Schedule — project classification map</h2><p>Trace the prior-clearance requirement into six project families. On a narrow screen, swipe horizontally to inspect the complete labelled diagram.</p></div>
      <div className="q9b-svg-scroll" role="region" aria-label="Scrollable EIA project classification diagram" tabIndex="0">
        <svg viewBox="0 0 960 390" role="img" aria-labelledby="q9b-svg-title q9b-svg-desc">
          <title id="q9b-svg-title">EIA prior environmental clearance project classification</title>
          <desc id="q9b-svg-desc">A central prior environmental clearance node branches into six groups: mining and power; primary processing and materials; chemical and manufacturing; infrastructure and transport; waste management; and urban development.</desc>
          <rect x="330" y="12" width="300" height="65" rx="14" fill="#08172c" stroke="#67e8f9" strokeWidth="2"/>
          <text x="480" y="39" textAnchor="middle" fill="#67e8f9" fontSize="16" fontWeight="900">PRIOR ENVIRONMENTAL</text>
          <text x="480" y="59" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="800">CLEARANCE · EIA SCHEDULE</text>
          <path d="M480 77 V104 M168 104 H792 M168 104 V140 M480 104 V140 M792 104 V140 M480 104 V235 M168 235 H792 M168 235 V270 M480 235 V270 M792 235 V270" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round"/>
          {groups.map((group, index) => {
            const x = 28 + (index % 3) * 312;
            const y = 140 + Math.floor(index / 3) * 130;
            const center = x + 140;
            const color = colors[index];
            return (
              <g key={group.id}>
                <rect x={x} y={y} width="280" height="94" rx="13" fill="#0b1b32" stroke={color} strokeWidth="2"/>
                <circle cx={x + 23} cy={y + 23} r="12" fill={color} fillOpacity=".16" stroke={color}/>
                <text x={x + 23} y={y + 27} textAnchor="middle" fill={color} fontSize="11" fontWeight="900">{index + 1}</text>
                <text x={center} y={y + 45} textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="800">{group.title}</text>
                <text x={center} y={y + 69} textAnchor="middle" fill="#cbd5e1" fontSize="12">{group.projects.length} listed project types</text>
              </g>
            );
          })}
          <text x="480" y="386" textAnchor="middle" fill="#94a3b8" fontSize="10">ORIGINAL STUDY SCHEMATIC · NOT AN OFFICIAL GOVERNMENT FIGURE</text>
        </svg>
      </div>
      <div className="q9b-map-foot"><ClipboardCheck aria-hidden="true"/><span>Screen each project against its Schedule entry, threshold, location and applicable conditions before deciding whether prior EC is required.</span></div>
    </section>
  );
}

export default function PremiumDecJan2026Q9b() {
  return (
    <main className="q9b-page">
      <a className="q9b-back" href="#/premium-dec-jan-2026-solved"><ArrowLeft size={16}/> Back to Premium Dec/Jan 2026 Solved</a>
      <header className="q9b-hero">
        <div className="q9b-hero-glow" aria-hidden="true"/>
        <div className="q9b-hero-copy">
          <div className="q9b-tags"><span>VTU · 2022 SCHEME</span><span>MODULE 05</span><span>DEC / JAN 2026</span></div>
          <p>PREMIUM SOLVED ANSWER · QUESTION 9(b)</p>
          <h1>Environmental <em>Clearance</em></h1>
          <h2>Projects listed under the EIA Notification</h2>
          <div className="q9b-meta"><span><BookOpen size={15}/> BCV755B · Conservation of Natural Resources</span><span><Sparkles size={15}/> 30 project examples · study-ready</span></div>
        </div>
        <div className="q9b-score"><strong>10</strong><span>MARKS</span><i/><strong>30</strong><small>PROJECT TYPES</small><label>AT LEAST 20 REQUIRED BY THE SUPPLIED SCHEME</label></div>
      </header>

      <nav className="q9b-anchor-nav" aria-label="Question sections">
        <a href="#q9b-question">Question</a><a href="#q9b-official">Official answer</a><a href="#q9b-neon">Neon study</a><a href="#q9b-diagram">Concept map</a><a href="#q9b-revision">Revision</a><a href="#q9b-sources">Sources</a>
      </nav>

      <section className="q9b-panel q9b-question" id="q9b-question" aria-labelledby="q9b-question-title">
        <span className="q9b-kicker">01 · ORIGINAL VTU QUESTION</span>
        <h2 id="q9b-question-title">List and explain the projects which need environment clearance under ELA notifications.10m</h2>
        <div><span>Question 9(b)</span><span>Module 5</span><span>Maximum marks: 10</span><span>Part B</span></div>
        <p>The original wording is reproduced as supplied. “ELA” is retained in the question; the relevant Indian regulatory instrument is the Environment Impact Assessment (EIA) Notification.</p>
      </section>

      <section className="q9b-panel q9b-official" id="q9b-official" aria-labelledby="q9b-official-title">
        <div className="q9b-section-heading"><span>02 · OFFICIAL SCHEME-OF-EVALUATION ANSWER</span><h2 id="q9b-official-title">Projects requiring prior environmental clearance</h2><p>Middle Column: listing all projects that need Clearance from EIA — at least 20 listings (10 marks). Right Column: 10 marks total. The supplied scheme does not specify marks per individual project.</p></div>
        <div className="q9b-mark-strip"><article><strong>10</strong><span>Maximum marks</span></article><article><strong>≥20</strong><span>Minimum listings</span></article><article><strong>30</strong><span>Explained entries below</span></article></div>
        <div className="q9b-official-intro">
          <h3>Introduction</h3>
          <p>Environmental Impact Assessment (EIA) is a process used to identify and evaluate the likely environmental effects of a proposed project before a decision is made. Under India’s EIA Notification, 2006, specified new projects and activities listed in the Schedule require prior Environmental Clearance (EC), subject to the applicable category, capacity threshold, location and conditions.</p>
          <p>The notification also covers specified expansion or modernisation of listed projects and changes in product mix beyond the prescribed range. Prior EC must be obtained before the project begins the construction or land-preparation activities covered by the notification.</p>
        </div>
        <div className="q9b-list-heading"><h3>Schedule-based list — 30 project types</h3><span>All entries are subject to the Schedule's thresholds, notes and exemptions.</span></div>
        <ol className="q9b-official-list">
          {allProjects.map((project, index) => <li key={project.id}><div><strong>{project.title}</strong><p>{project.detail}</p><small>Sector: {project.group}</small></div></li>)}
        </ol>
        <div className="q9b-official-conclusion"><strong>Conclusion:</strong> The EIA Notification brings environmentally significant mining, energy, industrial, infrastructure, waste-management and urban-development activities under prior environmental appraisal. This helps identify potential impacts and prescribe safeguards before development proceeds.</div>
        <div className="q9b-scheme-note"><ShieldCheck size={18}/><p><strong>Marking-scheme fidelity:</strong> The supplied scheme states: “Middle Column: listing all projects that need Clearance from EIA — atleast 20 listing → (10 m)” and “Right Column: (10) m”. No separate mark per item or additional subheading allocation has been invented.</p></div>
      </section>

      <section className="q9b-neon" id="q9b-neon" aria-labelledby="q9b-neon-title">
        <div className="q9b-section-heading"><span>03 · PREMIUM NEON VISUAL STUDY ANSWER</span><h2 id="q9b-neon-title">Think in sectors. Recall the projects.</h2><p>Thirty project examples are grouped into six memorable families. Each card explains what the project does and why environmental appraisal matters.</p></div>
        <div className="q9b-neon-callout"><Zap aria-hidden="true"/><p><strong>Memory route:</strong> Resources → Processing → Chemicals → Infrastructure → Waste → Urban development.</p></div>
        <ProjectCards/>
      </section>

      <div id="q9b-diagram"><SectorMap/></div>

      <section className="q9b-panel q9b-revision" id="q9b-revision" aria-labelledby="q9b-revision-title">
        <span className="q9b-kicker">05 · QUICK REVISION / MEMORY CUES</span><h2 id="q9b-revision-title">Six-sector recall code</h2>
        <div className="q9b-recall-grid">{groups.map((group,index)=><article key={group.id}><b>{String(index+1).padStart(2,'0')}</b><strong>{group.title}</strong><span>{group.projects.map(x=>x[0].split(' ')[0]).join(' · ')}</span></article>)}</div>
        <div className="q9b-revision-note"><strong>Fast exam recall:</strong> Write any 20 accurate Schedule entries, preferably spanning several sectors. Add a short function / impact explanation beside each. Do not waste time writing thresholds unless they are specifically asked or you are certain of the applicable version.</div>
      </section>

      <section className="q9b-panel q9b-tips" aria-labelledby="q9b-tips-title">
        <span className="q9b-kicker">06 · EXAM-WRITING TIPS</span><h2 id="q9b-tips-title">How to present this for 10 marks</h2>
        <ol>
          <li>Begin with one or two lines defining EIA and prior Environmental Clearance.</li>
          <li>Use a numbered list or a three-column table: Sl. No., project / activity, brief explanation.</li>
          <li>Write at least 20 distinct project types as explicitly required by the supplied scheme.</li>
          <li>Group the list under mining and power, processing, manufacturing, infrastructure, waste management and construction if space permits.</li>
          <li>Remember that the Schedule applies thresholds, categories, location conditions and exemptions; do not state that every small unit automatically requires EC.</li>
          <li>Close with one sentence on preventing, minimising and managing environmental impacts.</li>
        </ol>
      </section>

      <section className="q9b-panel q9b-sources" id="q9b-sources" aria-labelledby="q9b-sources-title">
        <span className="q9b-kicker">07 · SOURCE REFERENCES & ACADEMIC ACCURACY</span><h2 id="q9b-sources-title">What is verified — and what is not</h2>
        <ul>
          <li><strong>Official regulatory source:</strong> Ministry of Environment and Forests, EIA Notification S.O. 1533(E), 14 September 2006, Schedule — “List of projects or activities requiring prior environmental clearance.” The linked official consolidated copy identifies amendments through 6 July 2015.</li>
          <li><strong>Verified schedule pages in that PDF:</strong> PDF pages 12–22 of this consolidated copy cover the Schedule entries used for the project groups listed above. The source itself labels these as Schedule pages 12 onward.</li>
          <li><strong>Regulatory categories:</strong> The notification distinguishes Category A (Central Government appraisal) and Category B (SEIAA appraisal), subject to General Conditions and Schedule-specific provisions.</li>
          <li><strong>BCV755B Full Notes:</strong> The excerpt supplied with this request contains Module 1 material only. No Module 5 page number or example from the missing Module 5 notes is claimed.</li>
          <li><strong>VTU paper:</strong> The exact question text and 10-mark allocation are preserved from the user-provided transcription; the original question-paper PDF page was not supplied.</li>
        </ul>
        <div className="q9b-source-links"><a href="https://environmentclearance.nic.in/writereaddata/public_display/circulars/56_UniEIANoti2006.pdf" target="_blank" rel="noreferrer">Open official EIA Notification consolidated PDF <ArrowRight size={14}/></a><a href="https://cpc.parivesh.nic.in/acts.aspx?id=EC" target="_blank" rel="noreferrer">PARIVESH — EIA notifications and orders <ArrowRight size={14}/></a></div>
        <div className="q9b-accuracy"><strong>Important accuracy note:</strong> This is a study list based on the EIA Notification 2006 Schedule as reproduced in the linked consolidated official copy. The Schedule has been amended over time. Actual applicability must be checked against the notification and amendments in force on the relevant date, including thresholds, exemptions, general conditions and project location. This page does not imply that all listed activities require EC regardless of scale or conditions.</div>
      </section>

      <footer className="q9b-footer"><span>PREMIUM STUDY PAGE · CNR-IA-2 · Q9(b)</span><a href="#/premium-dec-jan-2026-solved">Return to solved-answer index <ArrowRight size={15}/></a></footer>
    </main>
  );
}

// MODULE 3 – Air Pollution, Control Equipment and Ozone Depletion
// Source: "BCV755B_Module_3_Q6_to_Q10_VTU_10_Mark.docx"
// Website Q09 ← source Q7 ; Website Q10 ← source Q9 + Q10

const M3 = 'Module 3 notes (BCV755B_Module_3_Q6_to_Q10_VTU_10_Mark.docx)';

export const q09 = {
  source: { doc: M3, refs: ['Module 3 – Q7'] },
  keywords: ['Electrostatic precipitator', 'Electrostatic force', 'Baghouse filter', 'Fabric filtration', 'Cyclone separator', 'Centrifugal force', 'Wet scrubber', 'Liquid scrubbing', 'Fly ash', 'Hopper', 'Particulate matter'],
  sections: [
    {
      id: 'intro', title: 'Definition / Introduction',
      blocks: [
        { type: 'p', text: '**Air-pollution-control equipment** removes **particles or gases** from industrial exhaust **before release into the atmosphere**. The four devices discussed here are the **ESP, baghouse filter, cyclone separator and wet scrubber**.' },
        { type: 'note', kind: 'added', text: 'The notes describe each device in a few lines. The four working diagrams were drawn from those descriptions; standard component names (e.g. discharge electrode, tube sheet, vortex finder, spray nozzle) are used as labels for clarity.' },
      ],
    },
    {
      id: 'esp', title: '1. Electrostatic Precipitator (ESP)',
      blocks: [
        { type: 'p', text: '**Principle:** electrostatic force.' },
        { type: 'p', text: '**Working mechanism:**' },
        { type: 'list', ordered: true, items: [
          'Polluted gas passes through a **high-voltage electric field**.',
          'Particles become **electrically charged** and move towards the **collecting plates**.',
          'Dust accumulates on the plates and is **removed periodically**.',
          'Cleaned gas exits.',
        ] },
        { type: 'diagram', id: 'esp', caption: 'Electrostatic precipitator: charging of particles, migration to collecting plates, dust removal through the hopper.' },
        { type: 'p', text: '**Applications:** thermal power plants (**fly ash**), cement factories, steel mills and large industrial exhaust systems.' },
        { type: 'p', text: '**Advantage:** efficient for **fine particles and large gas volumes**.' },
        { type: 'p', text: '**What happens to the collected dust?** Dust deposited on the collecting plates is dislodged periodically and falls into the hopper for collection. The gas stream therefore leaves after the charged particles have been separated from it.' },
      ],
    },
    {
      id: 'baghouse', title: '2. Baghouse Filter',
      blocks: [
        { type: 'p', text: '**Principle:** fabric filtration.' },
        { type: 'p', text: '**Working mechanism:**' },
        { type: 'list', ordered: true, items: [
          'Dust-laden air passes through **fabric bags**.',
          'The fabric **retains dust** while cleaner air passes through.',
          'Accumulated dust is removed by **shaking, reverse air or pulse-jet cleaning** and collected in a **hopper**.',
        ] },
        { type: 'diagram', id: 'baghouse', caption: 'Baghouse filter: dust-laden air is filtered through fabric bags; collected dust falls into the hopper during cleaning.' },
        { type: 'p', text: '**Applications:** metalworking, woodworking, pharmaceutical and cement industries.' },
        { type: 'p', text: '**Advantage:** high dust-removal efficiency.' },
        { type: 'p', text: '**What happens to the collected dust?** The dust cake retained on the fabric is periodically removed by shaking, reverse-air flow or pulse-jet cleaning. The released dust falls into the hopper, while the filter bags are used again.' },
      ],
    },
    {
      id: 'cyclone', title: '3. Cyclone Separator',
      blocks: [
        { type: 'p', text: '**Principle:** centrifugal force.' },
        { type: 'p', text: '**Working mechanism:**' },
        { type: 'list', ordered: true, items: [
          'Dust-laden gas enters a **cylindrical or conical chamber tangentially**.',
          'The **rotating gas** drives particles towards the **outer wall**.',
          'Particles **fall into a hopper**, while cleaned gas leaves through the **central outlet**.',
        ] },
        { type: 'diagram', id: 'cyclone', caption: 'Cyclone separator: tangential entry produces a spinning flow; particles are thrown to the wall and fall to the hopper.' },
        { type: 'p', text: '**Applications:** pre-cleaning of exhaust gases, woodworking and grain-processing industries.' },
        { type: 'p', text: '**Separation path:** the heavier particles move towards the chamber wall and lose momentum, then fall into the hopper. The cleaned gas follows the inner upward path and leaves through the central outlet.' },
        { type: 'p', text: '**Advantage:** simple, low-cost construction. **Limitation:** less effective for very fine particles when used alone.' },
      ],
    },
    {
      id: 'scrubber', title: '4. Wet Scrubber',
      blocks: [
        { type: 'p', text: '**Principle:** liquid scrubbing.' },
        { type: 'p', text: '**Working mechanism:**' },
        { type: 'list', ordered: true, items: [
          'Polluted gas **contacts sprayed water or a suitable scrubbing solution**.',
          '**Droplets capture particles**; soluble gases are absorbed, and an **alkaline liquid can neutralise acidic gases**.',
          'Contaminated liquid is **collected for treatment** and cleaned gas exits.',
        ] },
        { type: 'diagram', id: 'scrubber', caption: 'Wet scrubber: spray liquid captures particles and absorbs gases; contaminated liquid leaves for treatment.' },
        { type: 'p', text: '**Applications:** chemical plants, acid manufacturing, power plants and processes producing dust and absorbable gases.' },
        { type: 'p', text: '**Advantage:** can remove particles and selected gases. **Limitation:** produces wastewater or sludge requiring treatment.' },
        { type: 'p', text: '**After scrubbing:** captured particles and absorbed pollutants remain in the liquid stream. This contaminated liquid must be collected and treated rather than being discharged untreated.' },
      ],
    },
    {
      id: 'selection', title: '5. How the Four Devices Differ',
      blocks: [
        { type: 'list', ordered: true, items: [
          '**ESP:** uses an electric field to charge particles and attract them to collecting plates.',
          '**Baghouse filter:** uses fabric bags as a physical filter that retains dust.',
          '**Cyclone separator:** uses the spinning motion of gas and centrifugal force to separate particles.',
          '**Wet scrubber:** brings polluted gas into contact with liquid so particles are captured and selected gases are absorbed.',
        ] },
        { type: 'key', title: 'Quick memory cue', text: 'ESP – electric charge; Baghouse – fabric; Cyclone – centrifugal force; Wet scrubber – liquid contact.' },
      ],
    },
    {
      id: 'comparison', title: '6. Comparison of the Equipment',
      blocks: [
        { type: 'table', head: ['Equipment', 'Principle', 'Main pollutant / application', 'Advantage', 'Limitation'], rows: [
          ['**ESP**', 'Electrostatic force', 'Fine particles and fly ash', 'Efficient for fine particles and large gas volumes', '—'],
          ['**Baghouse filter**', 'Fabric filtration', 'Dust and particulates', 'High dust-removal efficiency', '—'],
          ['**Cyclone separator**', 'Centrifugal force', 'Larger dust particles', 'Simple, low-cost construction', 'Less effective for very fine particles when used alone'],
          ['**Wet scrubber**', 'Liquid scrubbing', 'Particles and absorbable gases', 'Removes particles and selected gases', 'Produces wastewater or sludge needing treatment'],
        ] },
        { type: 'note', kind: 'gap', text: 'The notes list no limitation for the ESP or the baghouse filter, so none is stated in the table.' },
      ],
    },
    {
      id: 'conclusion', title: 'Conclusion',
      blocks: [
        { type: 'p', text: 'These devices **reduce industrial emissions**. A **combination of devices** may be used when different pollutants must be removed.' },
      ],
    },
  ],
};

export const q10 = {
  source: { doc: M3, refs: ['Module 3 – Q9 (definition, causes, effects, control)', 'Module 3 – Q10 (photochemical mechanism, ozone hole)'] },
  keywords: ['Ozone depletion', 'CFCs', 'Halons', 'UV-B', 'Photodissociation', 'Chlorine radical', 'Bromine radical', 'Catalytic destruction', 'Polar stratospheric clouds', 'Ozone hole', 'Montreal Protocol 1987'],
  sections: [
    {
      id: 'definition', title: 'Definition / Introduction',
      blocks: [
        { type: 'p', text: '**Ozone depletion** is the **thinning or reduction of ozone concentration in the stratospheric ozone layer**, which absorbs much of the Sun’s harmful **ultraviolet radiation**.' },
        { type: 'p', text: '**Photochemical changes** are reactions initiated by light. Ozone is naturally formed and destroyed in the stratosphere, but **chlorine- and bromine-containing substances accelerate ozone loss**.' },
      ],
    },
    {
      id: 'causes', title: '1. Causes of Ozone Depletion',
      blocks: [
        { type: 'table', head: ['Substance', 'Uses (from the notes)', 'How it contributes'], rows: [
          ['**CFCs (chlorofluorocarbons)**', 'Historically refrigerants, aerosol propellants, solvents, foam-blowing agents', 'UV radiation in the stratosphere releases **chlorine radicals**'],
          ['**Halons**', 'Fire-extinguishing systems', 'Release ozone-destroying **bromine radicals**'],
          ['**Carbon tetrachloride**', 'Industrial solvent; chemical manufacturing', 'Can release chlorine-containing species'],
          ['**Methyl chloroform**', 'Cleaning and degreasing solvent', 'Its breakdown contributes chlorine to ozone-depleting reactions'],
          ['**Other ozone-depleting substances**', '—', 'Long-lived chlorine- or bromine-containing chemicals reach the stratosphere and release reactive atoms under UV radiation'],
        ] },
      ],
    },
    {
      id: 'photochemistry', title: '2. Photochemical Changes Involved',
      blocks: [],
      subsections: [
        { title: '2.1 Photodissociation of ozone', blocks: [
          { type: 'p', text: 'Ozone absorbs UV radiation and splits into oxygen and an oxygen atom. The oxygen atom can then react with ozone. These are **natural atmospheric reactions**.' },
          { type: 'eq', lines: ['O₃ + hν → O₂ + O', 'O + O₃ → 2O₂'] },
        ] },
        { title: '2.2 Release of chlorine and bromine radicals', blocks: [
          { type: 'p', text: 'CFCs and halons are **stable in the lower atmosphere** and can reach the stratosphere. UV radiation breaks them down, releasing **reactive chlorine or bromine radicals**. A simplified CFC example:' },
          { type: 'eq', lines: ['CF₂Cl₂ + hν → CF₂Cl• + Cl•'] },
          { type: 'p', text: 'The dot (•) indicates a **reactive radical**.' },
        ] },
        { title: '2.3 Catalytic destruction of ozone by chlorine', blocks: [
          { type: 'eq', lines: ['Step 1:  Cl• + O₃ → ClO• + O₂', 'Step 2:  ClO• + O → Cl• + O₂', 'Overall:  O₃ + O → 2O₂'] },
          { type: 'p', text: 'Chlorine is **regenerated**, so **one radical can take part in repeated ozone-destroying reactions**.' },
        ] },
        { title: '2.4 Catalytic destruction of ozone by bromine', blocks: [
          { type: 'eq', lines: ['Step 1:  Br• + O₃ → BrO• + O₂', 'Step 2:  BrO• + O → Br• + O₂', 'Overall:  O₃ + O → 2O₂'] },
          { type: 'p', text: 'Bromine is also **regenerated** and can participate in repeated catalytic cycles.' },
        ] },
        { title: '2.5 Reactive oxygen species', blocks: [
          { type: 'p', text: 'Oxygen atoms produced by photodissociation take part in further reactions that can **form or destroy ozone**. The outcome depends on atmospheric conditions and the reactions involved.' },
        ] },
      ],
    },
    {
      id: 'mechanism', title: '3. Ozone-Depletion Mechanism (Diagram)',
      blocks: [
        { type: 'diagram', id: 'ozone', caption: 'Ozone-depletion mechanism: ODS reach the stratosphere, UV releases Cl•/Br•, catalytic cycle destroys O₃, polar conditions produce the ozone hole.' },
        { type: 'key', title: 'Flow sequence for revision', text: 'CFCs / halons / ODS → reach stratosphere → UV radiation releases Cl and Br radicals → catalytic reactions destroy O₃ → severe seasonal ozone depletion (ozone hole).' },
      ],
    },
    {
      id: 'mechanism-summary', title: '4. Reaction Sequence to Remember',
      blocks: [
        { type: 'list', ordered: true, items: [
          '**Transport:** long-lived ozone-depleting substances such as CFCs and halons reach the stratosphere.',
          '**Photodissociation:** ultraviolet radiation breaks down these substances and releases reactive chlorine or bromine radicals.',
          '**Catalytic reaction:** the radicals react with ozone and are regenerated, allowing repeated ozone-destroying reactions.',
          '**Polar intensification:** very cold polar conditions and polar stratospheric clouds prepare reactive chlorine; returning spring sunlight starts rapid ozone loss.',
        ] },
        { type: 'note', kind: 'added', text: 'This is a compact revision sequence of the mechanisms and polar conditions explained in the sections above. In the examination, include the balanced reaction steps shown earlier.' },
      ],
    },
    {
      id: 'hole', title: '5. Formation of the Ozone Hole',
      blocks: [
        { type: 'list', ordered: true, items: [
          '**Cold polar winter:** very low temperatures favour **polar stratospheric clouds (PSCs)**.',
          '**Cloud-surface reactions:** these convert reservoir chlorine compounds into forms that can release reactive chlorine.',
          '**Sunlight returns in spring:** photochemical reactions release **chlorine radicals**.',
          '**Rapid ozone destruction:** catalytic cycles destroy ozone quickly.',
          '**Ozone hole:** severe seasonal ozone depletion occurs over **Antarctica during Southern Hemisphere spring**. It is a region of very low ozone, **not a literal hole**.',
        ] },
      ],
    },
    {
      id: 'effects', title: '6. Effects of Ozone Depletion',
      blocks: [
        { type: 'table', head: ['Area affected', 'Effects'], rows: [
          ['Human health', 'Increased UV-B radiation at the surface; higher risk of **skin cancer, cataracts and immune suppression**'],
          ['Agriculture', 'Damage to sensitive crops; reduced growth, yield or quality'],
          ['Marine ecosystems', 'Harm to **phytoplankton**, aquatic food chains and terrestrial ecosystems'],
          ['Materials', 'Faster deterioration of **plastics, rubber, paints and textiles**'],
          ['Atmosphere', 'Stratospheric cooling and possible changes in atmospheric circulation'],
        ] },
      ],
    },
    {
      id: 'control', title: '7. International Measures for Controlling Ozone Depletion',
      blocks: [
        { type: 'list', ordered: true, items: [
          '**Montreal Protocol (1987):** international agreement to **phase out production and consumption** of controlled ozone-depleting substances; implement the Protocol and its amendments.',
          '**Phase-out and regulation:** enforce restrictions on CFCs, halons and other controlled ODS.',
          '**Alternatives:** adopt suitable substitutes for refrigerants, solvents and propellants, considering **safety and climate impacts**.',
          '**Monitoring and cooperation:** continue ozone monitoring, research, technology transfer and compliance checks.',
          '**Prevent releases:** recover and properly manage refrigerants during servicing and disposal.',
        ] },
      ],
    },
    {
      id: 'conclusion', title: 'Conclusion',
      blocks: [
        { type: 'p', text: '**UV-driven release of chlorine and bromine** from ozone-depleting substances leads to **catalytic ozone destruction**. Polar stratospheric clouds and returning spring sunlight intensify ozone loss over Antarctica. **Phasing out ODS under the Montreal Protocol and maintaining international cooperation** are essential for ozone-layer recovery.' },
      ],
    },
  ],
};


export const q11 = {
  source: { doc: 'BCV755B Full Notes.pdf', refs: ['Module 3 – Sources and Classification of Air Pollutants, PDF pp. 24–25'] },
  keywords: ['Air pollution', 'Mobile sources', 'Stationary sources', 'Area sources', 'Natural sources', 'Primary pollutants', 'Secondary pollutants', 'Vehicles', 'Factories', 'Power plants', 'Volcanoes', 'Wildfires', 'Lightning'],
  sections: [
    {
      id: 'introduction', title: 'Introduction',
      blocks: [
        { type: 'p', text: '**Air pollution** is the contamination of the atmosphere by unwanted or harmful substances called **air pollutants**, which adversely affect living organisms and the environment. Air pollutants originate from **natural sources** and **human (anthropogenic) activities**.' },
        { type: 'note', kind: 'tip', text: 'VTU evaluation pattern: Sources – 6 marks; classification into primary and secondary pollutants – 4 marks.' },
      ],
    },
    {
      id: 'sources', title: '1. Sources of Air Pollution (6 Marks)',
      blocks: [
        { type: 'p', text: 'Based on the nature and spread of emission, the sources are explained as mobile, stationary, area and natural sources.' },
        { type: 'list', ordered: true, items: [
          '**1. Mobile Sources – Vehicles:** These are moving sources that emit pollutants while operating. Cars, buses, trucks, two-wheelers and other transport vehicles release **carbon monoxide (CO), nitrogen oxides (NOₓ), hydrocarbons and particulate matter** due to fuel combustion. Vehicle exhaust is an important source of air pollution in cities.',
          '**2. Stationary Sources – Factories and Power Plants:** These are fixed sources that release pollutants from a particular location. **Factories, industries, boilers and thermal power plants** emit pollutants such as **sulphur dioxide (SO₂), nitrogen oxides (NOₓ), carbon monoxide and particulate matter/fly ash**, mainly from industrial processes and burning coal or other fossil fuels.',
          '**3. Area Sources – Livestock, Cities, Farming, Oil and Gas:** These are numerous, small or widely distributed sources spread over a large area rather than a single discharge point. **Livestock** release methane; **cities** contribute emissions from many dispersed activities; **farming** can release ammonia from fertilizers and livestock-related activities, as well as smoke from crop-residue burning; and **oil and gas operations** can release hydrocarbons and volatile organic compounds (VOCs) through leaks, handling and processing.',
          '**4. Natural Sources – Volcanoes, Wildfires and Lightning:** These occur naturally without direct human activity. **Volcanoes** release sulphur dioxide (SO₂), hydrogen sulphide (H₂S) and ash/particulate matter. **Wildfires/forest fires** release smoke, carbon monoxide (CO), nitrogen oxides (NOₓ) and hydrocarbons. **Lightning** produces nitrogen oxides in the atmosphere. Natural dust storms also add particulate matter, while biological decay in swamps and marshes releases methane (CH₄).',
        ] },
      ],
    },
    {
      id: 'classification', title: '2. Classification of Air Pollutants (4 Marks)',
      blocks: [
        { type: 'p', text: 'Based on their **origin and formation**, air pollutants are classified into two main types:' },
        { type: 'p', text: '**A. Primary Pollutants**' },
        { type: 'p', text: '**Primary pollutants** are those emitted **directly into the atmosphere from an identifiable source** without being formed by atmospheric chemical reactions.' },
        { type: 'list', items: [
          '**Carbon monoxide (CO):** released from incomplete combustion of fuels, especially vehicle engines.',
          '**Carbon dioxide (CO₂):** released during combustion of fossil fuels.',
          '**Sulphur dioxide (SO₂):** released from burning sulphur-containing coal and industrial processes.',
          '**Nitrogen oxides (NOₓ):** emitted from vehicles, power plants and other high-temperature combustion processes.',
          '**Particulate matter (PM):** dust, smoke, soot, ash and other particles released from combustion and industrial activities.',
        ] },
        { type: 'p', text: '**B. Secondary Pollutants**' },
        { type: 'p', text: '**Secondary pollutants** are not emitted directly. They are **formed in the atmosphere by chemical reactions** between primary pollutants and atmospheric components, often in the presence of sunlight.' },
        { type: 'list', items: [
          '**Ground-level ozone (O₃):** formed when nitrogen oxides (NOₓ) react with volatile organic compounds (VOCs) in the presence of sunlight.',
          '**Photochemical smog:** develops through sunlight-driven reactions involving NOₓ and hydrocarbons/VOCs.',
          '**Acid-forming compounds:** sulphur dioxide (SO₂) and nitrogen oxides (NOₓ) undergo atmospheric reactions to form sulphuric and nitric acids, contributing to acid deposition.',
        ] },
      ],
    },
    {
      id: 'comparison', title: '3. Difference Between Primary and Secondary Pollutants',
      blocks: [
        { type: 'table', head: ['Primary pollutants', 'Secondary pollutants'], rows: [
          ['Emitted directly from a source.', 'Formed in the atmosphere by chemical reactions.'],
          ['Do not require atmospheric formation reactions to become pollutants.', 'Require reactions involving primary pollutants and atmospheric constituents.'],
          ['Examples: CO, CO₂, SO₂, NOₓ and particulate matter.', 'Examples: ground-level O₃, photochemical smog and sulphuric/nitric acids.'],
        ] },
      ],
    },
    {
      id: 'conclusion', title: 'Conclusion',
      blocks: [
        { type: 'p', text: 'Air pollution originates from **mobile, stationary, area and natural sources**. Based on their formation, pollutants are classified as **primary** (emitted directly) and **secondary** (formed by atmospheric reactions). Identifying these sources and pollutant types is essential for selecting suitable air-pollution-control measures.' },
      ],
    },
  ],
};

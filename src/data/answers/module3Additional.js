// Additional 10-mark-only answer. Kept outside the protected Q01–Q10 main question bank.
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
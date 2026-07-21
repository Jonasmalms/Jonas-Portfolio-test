/**
 * Case study content model.
 * Metrics that cannot be verified are marked with placeholders — never invented.
 */

export const cases = [
  {
    slug: 'greenely-battery-research',
    title: 'Home Battery Control — Research that reshaped the MLP',
    shortTitle: 'Battery Control Research',
    client: 'Greenely',
    year: '2025',
    status: 'Shipped recommendations',
    summary:
      'Usability research for Greenely’s first home-battery controls — turning six sessions into roadmap changes for scheduling, state-of-charge, and time-remaining.',
    heroImage: '/cases/greenely-research/cover.webp',
    coverImage: '/cases/greenely-research/cover.webp',
    tags: ['UX Research', 'Energy', 'MLP', 'Accessibility'],
    kind: 'case',
    tier: 'primary',
    featured: true,
    order: 1,
    brief: {
      did: 'Planned and ran six usability sessions; synthesized and prioritized recommendations for Product and Design.',
      changed: 'Scheduling, state-of-charge display, and time-remaining were pulled into the next sprint.',
      measured:
        'Stakeholders estimated faster setup and fewer “when will it finish?” support questions — production metrics remain internal.',
    },
    insightActions: [
      {
        insight: 'Users didn’t know when charging would finish.',
        action: 'Prioritized time-remaining feedback as a clarity fix for the MLP.',
      },
      {
        insight: 'People wanted overnight charging when prices are lowest.',
        action: 'Elevated delayed-start scheduling into near-term roadmap recommendations.',
      },
      {
        insight: 'Battery health optimization was a trust requirement, not a nice-to-have.',
        action: 'Recommended making health-aware defaults part of the lovable first experience.',
      },
    ],
    meta: {
      role: 'UX Researcher (Product Design contribution)',
      team: 'Lee Georges (notes & design), Pierre Fosto (product management)',
      timeline: 'Pre-MLP validation sprint',
      platform: 'iOS / Android app',
    },
    sections: {
      context: `Greenely is a digital electricity company helping people understand and reduce energy use. Ahead of launching home-battery control in the app, the team needed confidence that the Minimum Lovable Product (MLP) would feel intuitive, useful, and trustworthy to non-experts — not only to energy enthusiasts.`,
      problem: `Battery control introduces unfamiliar concepts (charge/discharge behavior, spot prices, battery health) into a consumer product. Shipping without validating mental models risked confusing setup, support load, and eroded trust in an already high-stakes domain: people’s homes and electricity bills.`,
      businessGoals: [
        'Validate the MLP before release to reduce rework and support cost',
        'Increase confidence that users can configure battery controls without hand-holding',
        'Prioritize the smallest set of features that create a lovable first experience',
      ],
      userGoals: [
        'Understand what the battery is doing right now',
        'Control charging in ways that match real life (including overnight low-price windows)',
        'Trust that optimization will not harm battery health',
      ],
      constraints: [
        'Lean research window before MLP release',
        'Mixed technical literacy across prospective users',
        'Translation and labeling clarity mattered in real Swedish/English product context',
        'Engineering capacity limited how many recommendations could land in the next sprint',
      ],
      roleDetail: `I owned the research plan and test script, recruited and screened six representative participants, moderated interviews and usability sessions, synthesized findings through affinity mapping, and presented prioritized recommendations to Product and Design.`,
      research: {
        questions: [
          'Can users understand and configure battery controls without guidance?',
          'Does the interface feel intuitive to non-technical users?',
          'Are labels and translations clear in a real user context?',
        ],
        methods: [
          'Six semi-structured interviews paired with moderated usability tests',
          'Behavioral observation + verbatim quotes',
          'Affinity mapping to cluster insights into actionable themes',
          'Prioritized recommendation readout with Product and Design',
        ],
        whatSurprised: `Users were less blocked by “how batteries work” than by missing temporal feedback — especially not knowing when charging would finish — and by wanting overnight scheduling tied to spot prices. Battery health optimization was an explicit trust requirement, not a nice-to-have.`,
        wrongAssumptions: `We initially over-indexed on educating users about battery mechanics. Research showed the higher-leverage gaps were operational: time remaining, delayed start, dual units for state of charge, and a one-time setup model instead of repeated configuration each session.`,
      },
      insights: [
        {
          quote: 'I don’t know when the battery will finish charging.',
          implication: 'Missing temporal feedback created anxiety and undermined trust in automation.',
        },
        {
          quote: 'I want to start charging in the middle of the night when prices are lowest.',
          implication: 'Scheduling was a core job-to-be-done, not an advanced power-user feature.',
        },
        {
          quote: 'I would like Greenely to provide the best optimization for battery health.',
          implication: 'Users expected the product to protect long-term asset health — a retention and trust lever.',
        },
      ],
      principles: [
        'Show time as clearly as power — users decide with clocks, not only kilowatts',
        'Make money-saving automation legible and schedulable',
        'Treat battery health as a first-class trust signal',
        'Prefer one durable setup over repeated configuration tax',
      ],
      opportunities: [
        'Display time remaining for charging/discharging',
        'Add delayed start scheduling for low spot-price windows',
        'Surface optimization options that protect battery health',
        'Show state of charge in both kWh and %',
        'Move to one-time configuration instead of per-session setup',
      ],
      strategy: `Prioritize comprehension and control for the first lovable loop: know status → schedule wisely → trust health. Defer deeper education content until the operational gaps are closed — otherwise education becomes a band-aid for unclear feedback.`,
      hypotheses: [
        'If we show time remaining, users will complete setup with less hesitation and fewer support questions.',
        'If delayed start is available, users will adopt overnight charging aligned with spot prices.',
        'If SoC is shown in kWh and %, mixed-literacy users will self-serve without unit conversion friction.',
      ],
      exploration: `Sessions mixed think-aloud configuration tasks with follow-up probes on language, trust, and expected automation. Synthesis clustered friction into temporal feedback, scheduling, health, and setup repetition — then ranked by frequency × severity × feasibility for the next sprint.`,
      iterations: `Recommendations were sequenced for product intake: time remaining and SoC dual units as clarity fixes; delayed start as the high-value capability bet; health optimization as a trust narrative tied to defaults.`,
      decisions: [
        {
          title: 'Prioritize time remaining',
          why: 'Most consistent pain point across sessions; directly answers “is this working?”',
        },
        {
          title: 'Push delayed start into near-term roadmap',
          why: 'Matched explicit user jobs and Greenely’s value prop around cost-aware energy use',
        },
        {
          title: 'Require dual-unit SoC',
          why: 'Percent is familiar; kWh connects to real household energy intuition',
        },
        {
          title: 'Recommend one-time setup',
          why: 'Repeated configuration created unnecessary cognitive tax and error risk',
        },
      ],
      tradeoffs: [
        {
          choice: 'Depth of education vs. operational clarity',
          decision: 'Ship clarity and control first; education second',
          rationale: 'Users asked for feedback and scheduling more than textbooks',
        },
        {
          choice: 'Broad feature set vs. MLP focus',
          decision: 'A short prioritized list for the next sprint',
          rationale: 'Research only creates value if engineering can absorb it',
        },
      ],
      accessibility: [
        'Scripts and moderation checked whether labels and translations were understandable under real cognitive load — not only visually present',
        'Recommendations favored explicit text status (time remaining, state labels) over icon-only cues',
        'Dual units reduce cognitive accessibility barriers for users who do not think in percentages',
        'Future audit opportunity: keyboard/screen-reader paths for scheduling controls on native platforms — [Add WCAG audit artifacts here]',
      ],
      collaboration: `Worked tightly with Lee Georges on note-taking and design interpretation, and with Pierre Fosto on product prioritization — translating affinity themes into sprint-ready recommendations rather than a slide deck of observations.`,
      engineering: `Recommendations were framed as product requirements with clear user evidence, so engineering could estimate scheduling and SoC presentation work without re-deriving the problem. Exact ticket IDs and estimates remain internal — [Add engineering constraint notes here].`,
      validation: `Findings were socialized with Product and Design; several recommendations were accepted into the next sprint — particularly scheduling, state-of-charge display, and time-remaining indicators.`,
      results: [
        {
          label: 'Roadmap impact',
          value: 'Multiple research recommendations pulled into the next sprint',
        },
        {
          label: 'Estimated setup-time effect',
          value: 'Stakeholders estimated ~25% reduction in setup time',
        },
        {
          label: 'Support signal',
          value: 'Anticipated fewer tickets around “when will it finish charging?”',
        },
        {
          label: 'Production metrics',
          value: '[Add measurable outcome here — activation, task success, support volume]',
        },
      ],
      businessImpact: `Faster, clearer setup reduces time-to-value for battery owners and protects brand trust in a category where mistakes feel expensive. Research de-risked MLP scope before broader release.`,
      userImpact: `Users gain the ability to see progress in time, schedule charging for low-price hours, and understand charge level in familiar units — turning an opaque battery into a controllable home system.`,
      reflection: {
        biggestSurprise: 'Temporal feedback and overnight scheduling outranked “explain batteries better” as the path to trust.',
        biggestMistake: 'I could have quantified severity with a tighter task-success rubric earlier to make prioritization even sharper for PMs.',
        lesson: 'In emerging energy UX, operational clarity is the education.',
        redesignToday: 'I would add a lightweight diary study after release to validate whether delayed start changed real charging behavior overnight — not only usability scores.',
      },
    },
    images: [
      {
        src: '/cases/greenely-research/01-battery-state.webp',
        alt: 'Battery state concept exploring clearer status language',
        caption: 'Battery state — making status legible without requiring energy expertise',
        note: 'Research artifact: status language tested with non-experts before MLP lock.',
        callouts: [
          'Plain-language status over energy jargon',
          'Immediate “what is it doing?” answer on first glance',
          'Framed for mixed technical literacy, not enthusiasts only',
        ],
      },
      {
        src: '/cases/greenely-research/02-delayed-start.webp',
        alt: 'Delayed start scheduling concept for low spot-price charging',
        caption: 'Delayed start — aligning charging with low spot-price windows',
        note: 'Elevated from research: overnight low-price charging was a core job, not a power-user add-on.',
        callouts: [
          'Scheduling tied to spot-price reality',
          'One clear control for “start later”',
          'Roadmap priority pulled into the next sprint',
        ],
      },
      {
        src: '/cases/greenely-research/03-state-of-charge.webp',
        alt: 'State of charge shown in kilowatt hours and percent',
        caption: 'State of charge in both kWh and % for mixed literacy',
        note: 'Dual units reduce translation cost between “household” and “technical” mental models.',
        callouts: [
          'kWh and % shown together',
          'Supports both bill-minded and capacity-minded users',
          'Avoids forcing a single unit convention',
        ],
      },
      {
        src: '/cases/greenely-research/04-time-remaining.webp',
        alt: 'Time remaining indicator for charging and discharging',
        caption: 'Time remaining — the insight users asked for most directly',
        note: 'Highest-severity gap in sessions: people did not know when charging would finish.',
        callouts: [
          'Clock-based feedback, not only power metrics',
          'Reduces “is it working?” anxiety during automation',
          'Direct response to the most frequent verbatim',
        ],
      },
    ],
  },
  {
    slug: 'greenely-history-graph',
    title: 'History Graph — clarifying bi-directional battery behavior',
    shortTitle: 'Battery History Graph',
    client: 'Greenely',
    year: '2025',
    status: 'Shipped to production',
    summary:
      '50+ iterations to visualize charging and discharging over time — so non-experts can see where energy came from, where it went, and what the battery did.',
    heroImage: '/cases/greenely-history/cover.webp',
    coverImage: '/cases/greenely-history/cover.webp',
    tags: ['Product Design', 'Data Viz', 'Interaction', 'Energy'],
    kind: 'case',
    tier: 'primary',
    featured: true,
    order: 2,
    brief: {
      did: 'Explored and iterated the battery history graph (~50 versions); aligned visual language with stakeholders.',
      changed: 'Text labels and stronger selected-state cues replaced ambiguous iconography; design accepted into the app.',
      measured:
        'Internal non-expert reviews reported quick understanding with minimal instruction — quantified product metrics not shared publicly.',
    },
    insightActions: [
      {
        insight: 'Icons for charging/discharging added noise more than clarity.',
        action: 'Replaced icons with explicit Charging / Discharging labels plus a selected-state indicator.',
      },
      {
        insight: 'Users asked “which state am I looking at?” as often as they asked about the data.',
        action: 'Strengthened selected-stack emphasis so the active series is unmistakable.',
      },
      {
        insight: 'Inflow/outflow was easy to imply and hard to prove with color alone.',
        action: 'Made energy source and destination structure explicit in the chart encoding.',
      },
    ],
    meta: {
      role: 'Product Designer — UX/UI',
      team: 'Product stakeholders + cross-functional reviewers',
      timeline: 'Multi-iteration design cycle (~50 versions)',
      platform: 'Mobile app module',
    },
    sections: {
      context: `Greenely already communicated solar output and household consumption reasonably well. Home batteries introduced a harder visualization problem: energy moves in two directions, across sources and destinations, across time.`,
      problem: `Users needed to understand battery behavior historically — when it charged, when it discharged, where energy came from, and where it went — without drowning in density or misreading polarity.`,
      businessGoals: [
        'Increase comprehension of battery value in the app',
        'Support informed use of battery features after install',
        'Ship a visualization quality bar consistent with Greenely’s data products',
      ],
      userGoals: [
        'Answer “what did my battery do yesterday?” in seconds',
        'Distinguish charging from discharging without decoding a legend every time',
        'See energy flows (in vs out) with confidence',
      ],
      constraints: [
        'Mobile viewport limits information density',
        'Bi-directional data is easy to misread if polarity is ambiguous',
        'Must stay visually coherent with existing solar/consumption charts',
        'Stakeholders needed a production-ready visual language, not a concept study',
      ],
      roleDetail: `I sketched graph concepts and metaphors for bi-directional data, iterated through 50+ design versions for clarity and hierarchy, tested prototypes internally with teammates of varying battery knowledge, and aligned final color, typography, and labels with product stakeholders.`,
      research: {
        questions: [
          'Can non-experts tell charging from discharging at a glance?',
          'Do stacked positive/negative encodings reduce or increase error?',
          'Which cues (icons, labels, color, selection states) create durable understanding?',
        ],
        methods: [
          'Internal usability reviews with cross-functional, non-expert participants',
          'Comparative critique across iterative prototypes',
          'Visual hierarchy passes focused on selected-state clarity',
        ],
        whatSurprised: `Icons for charging/discharging added noise more than clarity. Explicit textual labels plus a small selected-state indicator outperformed iconography for this data density.`,
        wrongAssumptions: `Early drafts assumed users would decode stacked polarity with minimal labeling. They needed stronger selected-state emphasis and plain-language status more than additional symbolic metaphor.`,
      },
      insights: [
        {
          quote: 'Which state am I looking at right now?',
          implication: 'Selection and mode clarity was as important as the chart geometry itself.',
        },
        {
          quote: 'Where did the energy go?',
          implication: 'Inflow/outflow needed explicit visual structure, not implied by color alone.',
        },
        {
          quote: 'Don’t make me interpret icons under time pressure.',
          implication: 'Text labels scaled better than icon metaphors in a dense module.',
        },
      ],
      principles: [
        'Polarity must be unmistakable',
        'Selected state should be louder than surrounding data',
        'Prefer words over icons when stakes are comprehension',
        'Density is allowed only after hierarchy is solved',
      ],
      opportunities: [
        'Replace ambiguous iconography with Charging / Discharging labels',
        'Strengthen selected-stack emphasis',
        'Clarify energy source and destination encoding',
        'Tune 24-hour stack readability for mobile',
      ],
      strategy: `Treat the graph as a comprehension product, not a decoration. Optimize for the primary question — what happened over time — then layer secondary flow detail without breaking the first read.`,
      hypotheses: [
        'If labels replace icons, non-experts will identify mode faster.',
        'If selected stacks darken slightly, users will track the active series with fewer errors.',
        'If inflow/outflow is visually explicit, “where did energy go?” becomes answerable without support.',
      ],
      exploration: `Explored positive/negative stacks across a 24-hour window, alternative metaphors, title treatments, and cue systems. Many iterations were micro-adjustments to spacing, contrast, and label placement — the craft that decides whether a chart is trusted.`,
      iterations: `Roughly fifty versions refined hierarchy: mode labels, indicator light for selected state, darker active stacks, and clearer inflow/outflow depiction until internal non-experts could orient quickly.`,
      decisions: [
        {
          title: 'Text labels over charging/discharging icons',
          why: 'Reduced ambiguity under density; icons competed with the data',
        },
        {
          title: 'Selected-state darkening + indicator',
          why: 'Made the active series scannable without redrawing the entire encoding',
        },
        {
          title: 'Explicit inflow/outflow structure',
          why: 'Answered the user question that pure polarity stacks left implicit',
        },
      ],
      tradeoffs: [
        {
          choice: 'Information richness vs. calm readability',
          decision: 'Keep flow detail but escalate hierarchy aggressively',
          rationale: 'Removing data would hide battery value; poor hierarchy would hide it anyway',
        },
        {
          choice: 'Novel metaphor vs. familiar stacked bars',
          decision: 'Stay with refined stacks',
          rationale: 'Familiar form reduced learning cost; craft fixed the failure modes',
        },
      ],
      accessibility: [
        'Color was never the only signal — labels and indicator states carry meaning',
        'Contrast tuned so selected vs. unselected stacks remain distinguishable',
        'Avoided icon-only mode identification',
        'Cognitive a11y: reduced competing metaphors so the first read stays stable',
        'Opportunity: pattern descriptions / textual summary of daily battery behavior for screen-reader users — [Add SR transcript / audit notes here]',
      ],
      collaboration: `Aligned visual language with product stakeholders and pressure-tested comprehension with teammates who were not battery experts — a deliberate proxy while broader research was sequenced elsewhere on the battery initiative.`,
      engineering: `Final specs emphasized states (selected/unselected), label copy, and color roles so engineering could implement consistently with existing chart infrastructure. Exact performance budgets and charting library constraints — [Add engineering notes here].`,
      validation: `Internal usability feedback indicated non-experts could understand battery behavior with minimal instruction. The design was accepted into Greenely’s app.`,
      results: [
        {
          label: 'Production',
          value: 'Revised graph accepted into Greenely’s app',
        },
        {
          label: 'Comprehension',
          value: 'Internal non-expert reviews reported quick understanding with minimal instruction',
        },
        {
          label: 'Iteration rigor',
          value: '50+ design versions before lock',
        },
        {
          label: 'Quantified impact',
          value: '[Add measurable outcome here — comprehension task success, engagement with history module]',
        },
      ],
      businessImpact: `Clearer battery history helps users perceive value from hardware + software — supporting retention and informed use of energy features.`,
      userImpact: `People can inspect charging and discharging over time without translating an engineer’s chart into household meaning.`,
      reflection: {
        biggestSurprise: 'Removing icons improved understanding — more metaphor was not more clarity.',
        biggestMistake: 'I spent too long exploring decorative cues before stress-testing selected-state hierarchy with non-experts.',
        lesson: 'In data UX, hierarchy is a product decision, not a visual afterthought.',
        redesignToday: 'I would pair the graph with a one-sentence daily summary (“Charged from solar 11:00–14:00, discharged to home 18:00–21:00”) for cognitive accessibility and scannability.',
      },
    },
    images: [
      {
        src: '/cases/greenely-history/01-frame.webp',
        alt: 'History graph exploration showing charging and discharging stacks',
        caption: 'Exploration — encoding bi-directional battery behavior over time',
        note: 'Early passes proved polarity and density before visual language polish.',
        callouts: [
          'Positive/negative stacks across a 24-hour window',
          'Bi-directional energy is easy to misread without hierarchy',
          'Exploration prioritized comprehension over decoration',
        ],
      },
      {
        src: '/cases/greenely-history/02-frame.webp',
        alt: 'Refined history graph with clearer hierarchy',
        caption: 'Refinement — hierarchy and density under mobile constraints',
        note: 'Mobile viewport forced ruthless priority: first read must survive small screens.',
        callouts: [
          'Spacing and contrast micro-iterations',
          'Density allowed only after hierarchy held',
          'Aligned with existing solar/consumption chart language',
        ],
      },
      {
        src: '/cases/greenely-history/03-frame.webp',
        alt: 'Selected state and label treatments for charging mode',
        caption: 'Selected state — making the active series unmistakable',
        note: 'Icons lost to plain labels; selected-state cues carried mode clarity.',
        callouts: [
          'Charging / Discharging as text, not icons',
          'Indicator + darkening for the active series',
          'Answers “which state am I looking at?” first',
        ],
      },
      {
        src: '/cases/greenely-history/04-frame.webp',
        alt: 'Detail of inflow and outflow visual structure',
        caption: 'Flow detail — where energy came from and where it went',
        note: 'Color alone was not enough — structure had to prove inflow vs outflow.',
        callouts: [
          'Explicit source and destination encoding',
          'Secondary detail without breaking the first read',
          'Supports the “where did the energy go?” question',
        ],
      },
      {
        src: '/cases/greenely-history/06-frame.webp',
        alt: 'Production-oriented history graph composition',
        caption: 'Toward production — visual language aligned with Greenely’s data UI',
        note: 'Stakeholder-aligned lock: labels, states, and color roles ready for engineering.',
        callouts: [
          'Production-ready selected/unselected states',
          'Copy and color roles specified for handoff',
          'Accepted into Greenely’s app after internal non-expert reviews',
        ],
      },
    ],
  },
  {
    slug: 'greenely-onboarding',
    title: 'Onboarding — reducing cognitive load for battery features',
    shortTitle: 'Battery Onboarding',
    client: 'Greenely',
    year: '2025',
    status: 'Design',
    summary:
      'A playful, informative onboarding path that introduces battery features without overwhelming new users — progressive disclosure for a dense energy product.',
    heroImage: '/cases/greenely-onboarding/cover.webp',
    coverImage: '/cases/greenely-onboarding/cover.webp',
    tags: ['Onboarding', 'UX Writing', 'Cognitive load', 'Mobile'],
    kind: 'case',
    tier: 'secondary',
    featured: false,
    order: 3,
    brief: {
      did: 'Designed an onboarding path using progressive disclosure for battery feature discovery.',
      changed: 'Sequenced education around first successful action instead of a comprehensive feature tour.',
      measured: 'Intended for activation/funnel validation after release — public metrics not available.',
    },
    insightActions: [
      {
        insight: 'Front-loading the full battery mental model increased drop risk.',
        action: 'One idea per step, tied to a nearby action.',
      },
      {
        insight: 'Playfulness helped memory only when it didn’t compete with instructional precision.',
        action: 'Kept tone informative first; delight second.',
      },
    ],
    meta: {
      role: 'Product Designer — UX/UI',
      team: 'Greenely product & design',
      timeline: 'Feature onboarding design',
      platform: 'Mobile app',
    },
    sections: {
      context: `New battery capabilities only create value if users discover and understand them. Greenely’s app already carries data-heavy energy concepts; onboarding had to introduce controls without triggering abandonment.`,
      problem: `First-run and feature-discovery moments risked cognitive overload — too many concepts (battery state, scheduling, history) arriving before users had a reason to care.`,
      businessGoals: [
        'Increase activation into battery features',
        'Reduce early drop-off during setup/discovery',
        'Build trust before users face dense controls',
      ],
      userGoals: [
        'Understand what is new and why it matters',
        'Learn just enough to take the first successful action',
        'Feel guided, not tested',
      ],
      constraints: [
        'Mobile attention is short',
        'Must respect users who already understand energy concepts',
        'Tone needed to stay informative without becoming childish',
        'Limited screen real estate for education vs. action',
      ],
      roleDetail: `I designed an onboarding narrative focused on reduced cognitive load — sequencing concepts, calibrating tone, and using progressive disclosure so users meet complexity only when it becomes useful.`,
      research: {
        questions: [
          'What must a user know before the first successful configuration?',
          'Where does playfulness help retention of concepts vs. undermine trust?',
          'Which steps can be deferred until after first value?',
        ],
        methods: [
          'Concept review against battery research insights (setup anxiety, temporal feedback, scheduling jobs)',
          'Content hierarchy passes for first-run flows',
          'Internal critique on tone and cognitive load',
        ],
        whatSurprised: `Playful framing worked when it clarified a single idea per step — it failed when it competed with instructional precision.`,
        wrongAssumptions: `A single comprehensive tour would “cover everything.” Users needed a thinner path to first success, with deeper detail available later.`,
      },
      insights: [
        {
          quote: 'Don’t front-load the entire battery mental model.',
          implication: 'Onboarding should create readiness for one next action, not a lecture.',
        },
        {
          quote: 'Tone must earn trust in energy decisions.',
          implication: 'Playfulness is a tool for memory — never a substitute for clarity.',
        },
      ],
      principles: [
        'One idea per step',
        'Progressive disclosure over comprehensive tours',
        'Action proximity — teach beside doing',
        'Accessible language before jargon',
      ],
      opportunities: [
        'Sequence discovery around jobs found in research (status, schedule, health)',
        'Use motion and illustration to explain without paragraphs',
        'Offer skip/ defer for expert users',
      ],
      strategy: `Onboarding is activation design: move users to a confident first configuration as quickly as comprehension allows, then invite depth.`,
      hypotheses: [
        'If each step teaches one concept tied to an action, completion rises.',
        'If experts can skip, overall satisfaction rises without harming novices.',
      ],
      exploration: `Explored playful informative frames that introduce features gradually — balancing delight with the seriousness of household energy decisions.`,
      iterations: `Tightened copy, reduced parallel concepts per screen, and aligned the story to research-backed jobs rather than feature inventory.`,
      decisions: [
        {
          title: 'Progressive disclosure structure',
          why: 'Matches how users build mental models under limited attention',
        },
        {
          title: 'Playful but precise voice',
          why: 'Supports memory without undermining trust in energy contexts',
        },
      ],
      tradeoffs: [
        {
          choice: 'Completeness vs. completion',
          decision: 'Bias to completion with later education',
          rationale: 'Unfinished tours teach nothing; successful first actions teach through use',
        },
      ],
      accessibility: [
        'Clear reading order and short sentences for cognitive accessibility',
        'Meaningful text alternatives for illustrative frames — [Add final alt text set here]',
        'Respect reduced-motion preferences for any animated explanations',
        'Ensure skip controls are keyboard reachable',
      ],
      collaboration: `Aligned onboarding narrative with product priorities from the battery initiative so education reinforced the same jobs research had elevated.`,
      engineering: `Specified step states, skip behavior, and content hooks for reuse if features expand — [Add implementation constraints here].`,
      validation: `Design intended for validation via activation funnel and task completion after release — [Add usability / A-B results here].`,
      results: [
        {
          label: 'Design outcome',
          value: 'Onboarding path oriented around reduced cognitive load and progressive disclosure',
        },
        {
          label: 'Activation metrics',
          value: '[Add measurable outcome here]',
        },
      ],
      businessImpact: `Better onboarding should improve feature activation and reduce early confusion that drives support or abandonment — [Add funnel metrics here].`,
      userImpact: `New users meet battery features at a human pace — enough clarity to act, not enough density to freeze.`,
      reflection: {
        biggestSurprise: 'Restraint in educational content was harder — and more valuable — than inventing clever explanations.',
        biggestMistake: 'Early drafts tried to showcase too many features; that is marketing, not onboarding.',
        lesson: 'Onboarding success is measured by the first confident action.',
        redesignToday: 'I would instrument each step with drop-off analytics and run a copy A/B on the scheduling introduction specifically.',
      },
    },
    images: [
      {
        src: '/cases/greenely-onboarding/cover.webp',
        alt: 'Greenely battery onboarding screens emphasizing progressive disclosure',
        caption: 'Onboarding frames — one idea at a time toward first success',
        note: 'Secondary proof: activation design, not a full research case.',
        callouts: [
          'One idea per step',
          'Teach beside the next action',
          'Skip path for users who already know the domain',
        ],
      },
    ],
  },
  {
    slug: 'st1-energy-transition',
    title: 'St1 — UX/UI Design Specialist',
    shortTitle: 'St1 Experience',
    client: 'St1',
    year: '2025–Present',
    status: 'Ongoing · confidential projects',
    summary:
      'Current role as UX/UI Design Specialist: research, UX/UI design, accessibility, and collaboration with developers and stakeholders on energy-transition digital products. Project specifics remain confidential until cleared for publication.',
    heroImage: '/cases/st1/cover.webp',
    coverImage: '/cases/st1/cover.webp',
    tags: ['UX/UI', 'Research', 'Accessibility', 'Energy'],
    kind: 'experience',
    tier: 'experience',
    featured: false,
    order: 99,
    teaser: false,
    meta: {
      role: 'UX/UI Design Specialist',
      team: 'Cross-functional product teams at St1',
      timeline: 'Ongoing',
      platform: 'Digital products in an energy-transition context',
    },
    experience: {
      companyIntro:
        'St1 is an energy transition company operating in Finland, Sweden, Norway, and the United Kingdom — spanning fuels, renewables, and consumer brands alongside major transition projects.',
      responsibilities: [
        'UX research and usability work as part of the product design process',
        'User flows, wireframes, and high-fidelity prototypes',
        'UI / visual interface design',
        'Accessibility considerations, including WCAG-minded decisions and audits where applicable',
        'Usability improvements for clearer, more inclusive experiences',
        'Collaboration with developers on feasible, high-quality implementation',
        'Collaboration with stakeholders to align user needs with business and operational constraints',
      ],
      methods: [
        'Discovery and definition within cross-functional teams',
        'Flow mapping and iterative prototyping',
        'Interface design with accessibility in mind from early stages',
        'Critique, feedback, and handoff suited to engineering collaboration',
      ],
      note: 'Detailed problem statements, research findings, interface artifacts, and outcomes for specific St1 projects are not published here while work remains confidential. Cleared case studies will be added to this portfolio when allowed.',
    },
    sections: {
      // Kept minimal so CaseDetail experience mode does not depend on fake narrative.
      context: '',
      problem: '',
      businessGoals: [],
      userGoals: [],
      constraints: [],
      roleDetail: '',
      research: { questions: [], methods: [], whatSurprised: '', wrongAssumptions: '' },
      insights: [],
      principles: [],
      opportunities: [],
      strategy: '',
      hypotheses: [],
      exploration: '',
      iterations: '',
      decisions: [],
      tradeoffs: [],
      accessibility: [],
      collaboration: '',
      engineering: '',
      validation: '',
      results: [],
      businessImpact: '',
      userImpact: '',
      reflection: {
        biggestSurprise: '',
        biggestMistake: '',
        lesson: '',
        redesignToday: '',
      },
    },
    images: [
      {
        src: '/cases/st1/cover.webp',
        alt: 'St1 brand visual',
        caption: 'St1 — public case artifacts published when projects are cleared',
      },
    ],
  },
  {
    slug: 'lidl-weekly-deals',
    title: 'Lidl Redesign — faster path to weekly deals',
    shortTitle: 'Lidl Weekly Deals',
    client: 'School project',
    year: 'School',
    status: 'Concept · academic',
    summary:
      'Information-architecture redesign concept helping seniors and students reach weekly deals faster — an academic e-commerce UX study.',
    heroImage: '/cases/lidl-redesign/cover.webp',
    coverImage: '/cases/lidl-redesign/cover.webp',
    tags: ['E-commerce', 'IA', 'Inclusive design'],
    kind: 'case',
    tier: 'secondary',
    featured: false,
    order: 4,
    brief: {
      did: 'Contributed UX/IA thinking for a Lidl website redesign concept focused on weekly-deal discovery.',
      changed: 'Proposed elevating weekly deals in primary navigation and homepage hierarchy.',
      measured: 'Academic concept — not a Lidl production launch; no public performance metrics.',
    },
    insightActions: [
      {
        insight: 'Weekly deals are often the destination, not a side promotion.',
        action: 'Elevate deals in IA for seniors and students seeking speed and clarity.',
      },
    ],
    meta: {
      role: 'UX / UI (academic project)',
      team: 'Student team',
      timeline: 'Academic redesign sprint',
      platform: 'Responsive web',
    },
    sections: {
      context: `As a school project, we redesigned Lidl’s website experience with a sharper focus on how real shoppers — especially seniors and students — find weekly deals.`,
      problem: `Weekly deals are a primary reason many users visit, yet the path to those offers could feel buried under generic e-commerce hierarchy — costly friction for time- and attention-constrained shoppers.`,
      businessGoals: [
        'Increase discoverability of weekly deals',
        'Improve perceived ease for high-intent deal seekers',
        'Demonstrate inclusive IA thinking for broad demographics',
      ],
      userGoals: [
        'Find this week’s deals quickly',
        'Understand offer relevance without hunting',
        'Complete browsing with confidence on mobile and desktop',
      ],
      constraints: [
        'Academic scope — no production deployment at Lidl',
        'Limited primary research budget compared to industry projects',
        'Had to respect recognizable retail patterns while improving IA',
      ],
      roleDetail: `Contributed to UX and information architecture for an updated Lidl website experience oriented around a faster path to weekly deals for seniors and students.`,
      research: {
        questions: [
          'How quickly can seniors and students reach weekly deals from entry?',
          'Which IA labels match shopper language?',
        ],
        methods: [
          'IA evaluation and redesign focused on deal-seeking journeys',
          'Consideration of inclusive needs (senior readability, student speed)',
        ],
        whatSurprised: `Deal-seeking is often the primary job — treating it as a secondary merchandising module under-serves high-intent users.`,
        wrongAssumptions: 'Original assumptions were not formally instrumented in this academic sprint.',
      },
      insights: [
        {
          quote: 'Weekly deals are the destination, not a promotion tile.',
          implication: 'IA should elevate deals in global navigation and landing hierarchy.',
        },
      ],
      principles: [
        'Primary jobs get primary paths',
        'Inclusive readability over decorative density',
        'Mobile parity for deal browsing',
      ],
      opportunities: [
        'Surface weekly deals earlier in the sitemap and homepage hierarchy',
        'Simplify labeling for seniors and speed for students',
      ],
      strategy: `Re-center the information architecture on the deal-seeking job while keeping category shopping intact for broader missions.`,
      hypotheses: [
        'If weekly deals are elevated in IA, time-to-deals drops for seniors and students.',
      ],
      exploration: `Explored homepage and structural treatments that make weekly deals an obvious, fast path rather than a buried campaign.`,
      iterations: `Refined hierarchy and entry points toward clearer deal access within academic constraints.`,
      decisions: [
        {
          title: 'Elevate weekly deals in IA',
          why: 'Matches the dominant reason many users arrive',
        },
      ],
      tradeoffs: [
        {
          choice: 'Promoting deals vs. preserving corporate brand storytelling',
          decision: 'Bias to task success for deal seekers',
          rationale: 'Retail usefulness beats brochure hierarchy for this audience',
        },
      ],
      accessibility: [
        'Inclusive focus on seniors — clearer labels and reduced cognitive load in the proposed structure',
        'Contrast and reading order considered in proposed UI',
      ],
      collaboration: `Team-based academic collaboration with shared critique cycles.`,
      engineering: `Concept-level responsive layouts; not production-engineered for Lidl’s stack.`,
      validation: 'Academic critique and concept review — not a production A/B test at Lidl.',
      results: [
        {
          label: 'Project type',
          value: 'Academic redesign — not a Lidl production launch',
        },
        {
          label: 'Outcome',
          value: 'IA concept elevating weekly deals for seniors and students',
        },
      ],
      businessImpact: `Illustrates how IA choices affect deal discovery — transferable thinking for retail and e-commerce product work.`,
      userImpact: `Seniors and students get a straighter conceptual path to the offers they came for.`,
      reflection: {
        biggestSurprise: 'How often “promotional” content is actually the core product job.',
        biggestMistake: 'Academic projects can over-polish UI before proving IA with timed tasks — I would test earlier.',
        lesson: 'Inclusive design starts in structure, not in color choices.',
        redesignToday: 'Run comparative tree tests with seniors and students before visual design lock.',
      },
    },
    images: [
      {
        src: '/cases/lidl-redesign/cover.webp',
        alt: 'Lidl homepage redesign concept emphasizing weekly deals',
        caption: 'Homepage concept — elevating weekly deals in the primary journey',
        note: 'Academic IA concept — not a Lidl production launch.',
        callouts: [
          'Weekly deals treated as a primary job',
          'Faster path for seniors and students',
          'Structure over decorative UI polish',
        ],
      },
    ],
  },
];

export function getCaseBySlug(slug) {
  return cases.find((c) => c.slug === slug) ?? null;
}

export function getSortedCases() {
  return [...cases].sort((a, b) => a.order - b.order);
}

/** Case studies shown in Work grids (excludes experience-only profiles). */
export function getWorkCases() {
  return getSortedCases().filter((c) => c.kind !== 'experience');
}

export function getPrimaryCases() {
  return getWorkCases().filter((c) => c.tier === 'primary');
}

export function getSecondaryCases() {
  return getWorkCases().filter((c) => c.tier === 'secondary');
}

export function getFeaturedCases() {
  return getPrimaryCases();
}

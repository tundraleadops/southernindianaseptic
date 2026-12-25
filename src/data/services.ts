export interface ServiceDefinition {
  slug: string;
  name: string;
  href: string;
  shortDesc: string;
  includes: string[];
  typicalSteps: string[];
  turnaroundFactors: string[];
  costDrivers: string[];
  questionsToAsk: string[];
  repairVsReplace: {
    mayRepair: string;
    mayNeedReplace: string;
  };
}

export const SERVICES: ServiceDefinition[] = [
  {
    slug: 'pumping-inspection',
    name: 'Pumping & Inspection',
    href: '/services/pumping-inspection',
    shortDesc:
      'Locate and open the tank, pump sludge and scum layers, and inspect baffles, lids, and effluent flow.',
    includes: [
      'Locating and uncovering buried tank access lids when needed',
      'Pumping liquids, sludge, and floating scum for proper off-site disposal',
      'Visual check of inlet and outlet baffles, tank walls, and effluent level',
      'Checking riser seals, lid condition, and signs of drain field backup',
      'Written summary of observed tank and component conditions',
    ],
    typicalSteps: [
      'Confirm tank location from county records, prior pump logs, or probing',
      'Expose the access lid or open existing grade-level risers',
      'Pump tank contents and check liquid level relative to the outlet pipe',
      'Inspect visible baffles, tee fittings, wall seams, and inlet flow',
      'Document notes and review whether follow-up repair work is worth checking',
    ],
    turnaroundFactors: [
      'Whether risers are already installed at grade or lids need digging',
      'Soil moisture, frozen ground, and lawn accessibility for a pump truck',
      'County health department record lookups for older unmapped tanks',
      'Local hauler scheduling and wastewater plant receiving hours',
    ],
    costDrivers: [
      'Tank capacity (often scaled by bedroom count under Indiana rule 410 IAC 6-8.3)',
      'Burial depth and effort required to excavate and restore lids',
      'Adding grade-level risers or effluent filter cleaning',
      'Distance and hose run from the driveway or road to the tank',
      'Optional camera scoping or detailed point-of-sale inspection reporting',
    ],
    questionsToAsk: [
      'Does the quote cover pumping the whole tank, including solids at the bottom?',
      'Are digging and re-covering buried lids billed separately if there is no riser?',
      'Will you check both inlet and outlet baffles and note any missing tees?',
      'Where is the pumped septage hauled and disposed of?',
      'Do you provide a written record I can keep for home maintenance or a sale?',
    ],
    repairVsReplace: {
      mayRepair:
        'Routine pumping and catching a worn baffle or clogged outlet filter early often keeps an otherwise sound tank running and helps protect the leach field from solids carryover.',
      mayNeedReplace:
        'Pumping alone cannot solve a cracked or collapsing tank, corroded metal tank, or saturated drain field where wastewater returns quickly after service.',
    },
  },
  {
    slug: 'drain-field-repair',
    name: 'Drain Field Repair',
    href: '/services/drain-field-repair',
    shortDesc:
      'Diagnose wet spots, slow drains, and D-box issues, and evaluate targeted trench, line, or perimeter drain repairs.',
    includes: [
      'On-site review of surfacing effluent, odors, soft ground, and indoor drain behavior',
      'Checking distribution box (D-box) level, baffles, and flow balance across laterals',
      'Evaluating broken header pipes, root intrusion, or crushed trench lines',
      'Assessing surface runoff, downspout discharge, and perimeter drain options',
      'Coordinating repair permit steps with the county health department',
    ],
    typicalSteps: [
      'Inspect the tank level and D-box to confirm whether the issue is in the tank, line, or field',
      'Review county soil maps, existing permit drawings, and lot slope',
      'Obtain a soil scientist evaluation if the county requires updated soil data',
      'Apply for the county health department repair permit before excavation',
      'Complete approved repair work, pass county inspection, and restore grade',
    ],
    turnaroundFactors: [
      'County health department permit review and field inspection scheduling',
      'Wet ground or seasonal high water tables slowing safe excavation',
      'Whether a state-registered soil scientist evaluation is required first',
      'Utility locates (Indiana 811) and any tight lot clearance issues',
    ],
    costDrivers: [
      'Type of issue (leveling a D-box or line repair versus rebuilding finger lines)',
      'System design such as gravity trench, chamber, pressure trench, or mound',
      'Soil permeability, fragipan or clay layers, and drainage work needed',
      'County repair permit and any soil evaluation fees',
      'Tree clearing, heavy equipment access, and lawn restoration scope',
    ],
    questionsToAsk: [
      'Have you checked the D-box and outlet pipe before recommending a new field?',
      'Does this repair require a county health department permit and final inspection?',
      'Is surface water or a disconnected perimeter drain contributing to the wet yard?',
      'Will heavy equipment leave ruts, and how is rough grading handled afterward?',
      'If a partial repair is done, what remains old and could still fail later?',
    ],
    repairVsReplace: {
      mayRepair:
        'A tipped D-box, crushed pipe near the tank, root-blocked line, or misdirected downspout runoff can often be repaired without excavating the whole leach field.',
      mayNeedReplace:
        'When soil pores across multiple finger lines are biomat-clogged, a restrictive layer sits too close to the trench, or the field is undersized for the home, a full replacement field is usually required.',
    },
  },
  {
    slug: 'tank-repair-replacement',
    name: 'Tank Repair & Replacement',
    href: '/services/tank-repair-replacement',
    shortDesc:
      'Replace failing baffles, install watertight risers and lids, patch minor leaks, or replace deteriorating concrete or older tanks.',
    includes: [
      'Replacing broken inlet or outlet baffles, sanitary tees, and effluent filters',
      'Installing watertight risers and secure, child-resistant lids brought to grade',
      'Evaluating older concrete tanks for spalling, joint leaks, or root entry',
      'Full tank swap or abandonment of an obsolete tank per county protocol',
      'Checking sewer line pitch and outlet connection to the D-box',
    ],
    typicalSteps: [
      'Pump and expose the tank to inspect interior walls, floor, lid seam, and inlet/outlet pipes',
      'Determine whether component repair keeps the vessel watertight or replacement is needed',
      'Pull required county repair or replacement permits before excavation',
      'Install replacement components or set and bed a code-compliant watertight tank',
      'Verify watertight joints, complete county inspection if required, and backfill',
    ],
    turnaroundFactors: [
      'Availability of the required tank size and watertight risers locally',
      'County permitting, inspection availability, and Indiana 811 locates',
      'Ground conditions, frost depth, and dewatering needs during excavation',
      'Proper abandonment steps for an old tank being taken out of service',
    ],
    costDrivers: [
      'Tank material (concrete, fiberglass, or polyethylene) and bedroom-based capacity',
      'Repairing a baffle or riser versus excavating and replacing the entire tank',
      'Depth to the tank invert and whether groundwater enters the excavation',
      'Access for a delivery truck, crane, or mini-excavator',
      'County permit requirements and pumping/filling of the abandoned tank',
    ],
    questionsToAsk: [
      'Is the tank body structurally sound and watertight, or is it showing collapse risk?',
      'Will the replacement tank meet Indiana 410 IAC 6-8.3 sizing and material rules?',
      'How will the old tank be abandoned so it cannot collapse or trap runoff?',
      'Can you add risers and an outlet effluent filter while the tank is open?',
      'Is a county inspection included before the excavation is backfilled?',
    ],
    repairVsReplace: {
      mayRepair:
        'Missing baffles, cracked riser collars, broken outlet tees, and deteriorated lids can often be repaired on an otherwise solid concrete tank, avoiding full excavation.',
      mayNeedReplace:
        'Metal tanks, concrete block tanks, severely corroded or cracked concrete tanks, and tanks that cannot hold water safely require replacement under Indiana rules.',
    },
  },
  {
    slug: 'new-system-installation',
    name: 'New System Installation',
    href: '/services/new-system-installation',
    shortDesc:
      'Plan and install permitted septic systems for new homes, rebuilds, additions, and full system replacements.',
    includes: [
      'Coordinating with an Indiana-registered soil scientist and county health department',
      'Sizing the septic tank and absorption field for bedroom count and daily flow',
      'Installing approved conventional trench, chamber, pressure, or mound systems',
      'Setting D-boxes, inspection ports, risers, and perimeter drains as designed',
      'Staking, open-trench county inspections, backfill, and final grade checks',
    ],
    typicalSteps: [
      'Schedule an on-site soil evaluation by an Indiana-registered soil scientist',
      'Prepare site plan, floor plan, setback measurements, and system layout',
      'Submit permit application to the county health department and wait for approval',
      'Stake house, well, tank, and trench lines for pre-construction review',
      'Excavate, install tank and absorption field, pass county inspection, and cover',
    ],
    turnaroundFactors: [
      'Soil scientist availability and county health department review queues',
      'Whether a standard gravity trench or engineered alternative system is required',
      'Wet weather windows that prevent soil smearing during excavation',
      'Coordination with home builders, well drillers, and municipal sewer checks',
    ],
    costDrivers: [
      'System type required by soil profile (gravity trench, chamber, pressure, or mound)',
      'Tank capacity and total linear feet of trench based on bedroom count',
      'Imported sand fill, pump chambers, controls, or perimeter drains',
      'Lot slope, clearing, rock/shallow bedrock, and heavy equipment access',
      'Soil report, design plans, and county permit fees',
    ],
    questionsToAsk: [
      'Is the installer currently registered with my county health department?',
      'Which system type does my soil report require, and are there backup options?',
      'Does the proposal cover the tank, risers, D-box, trenches, and required inspections?',
      'Who is responsible for locating underground utilities and checking municipal sewer availability?',
      'What site prep, tree clearing, and final seeding or grading are excluded?',
    ],
    repairVsReplace: {
      mayRepair:
        'If an existing permitted system matches your bedroom count and tests sound in the tank and trenches, targeted repairs can sometimes delay a full installation.',
      mayNeedReplace:
        'New home builds, bedroom additions that exceed existing tank or field capacity, lots lacking an approved repair area, or failed legacy systems require a newly permitted installation.',
    },
  },
];

export const SERVICE_NAMES = SERVICES.map((service) => service.name);

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

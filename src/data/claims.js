// FAKE DATA FOR TESTING

const claims = [
  {
    id: 1,
    reference: 'CLM-001',

    customerName: 'John Smith',
    customerAddress: '12 New Road, Cradley Heath, B64 5PQ',
    customerEmail: 'john.smith@gmail.com',
    customerPhone: '0121 123 4567',

    worktopFabricator: 'Premier Installations Ltd',
    worktopFabricatorContact: 'Dave Barlow',

    worktopWholesalerName: 'Bloom Stone',
    worktopsWholesalerContact: 'Jason Anderson',

    issue: 'Chipping along edge after installation',
    status: 'open',
    priority: 'high',
    dateCreated: '2026-03-01',
    dateUpdated: '2026-03-10',
    value: 850,

    notes: [{
      id: 1,
      author: "demo user",
      timestamp: '2026-03-02T10:30:00',
      text: " Customer called to report colour variation"
    }]
  },
  {
    id: 2,
    reference: 'CLM-002',

    customerName: 'Sarah Johnson',
    customerAddress: '45 Oak Avenue, Halesowen, B63 2LT',
    customerEmail: 'sarah.johnson@hotmail.com',
    customerPhone: '0121 456 7890',

    worktopFabricator: 'Kitchen Fitters Co',
    worktopFabricatorContact: 'Mark Hughes',

    worktopWholesalerName: 'Ceasar Stone',
    worktopsWholesalerContact: 'Ronnie Coleman',

    issue: 'Colour inconsistency across slabs',
    status: 'in-review',
    priority: 'medium',
    dateCreated: '2026-03-05',
    dateUpdated: '2026-03-12',
    value: 1200,

    notes: [{
      id: 1,
      author: "demo user",
      timestamp: '2026-03-02T10:30:00',
      text: " Customer called to report crack"
    }]
  },
  {
    id: 3,
    reference: 'CLM-003',

    customerName: 'Mike Davies',
    customerAddress: '8 Station Road, Stourbridge, DY8 1AB',
    customerEmail: 'mike.davies@gmail.com',
    customerPhone: '01384 345 678',

    worktopFabricator: 'Davies & Sons Kitchens',
    worktopFabricatorContact: 'Pete Davies',

    worktopWholesalerName: 'Dekton',
    worktopsWholesalerContact: 'Richard',

    issue: 'Swelling near sink due to water damage',
    status: 'resolved',
    priority: 'low',
    dateCreated: '2026-02-20',
    dateUpdated: '2026-03-08',
    value: 320,

    notes: [{
      id: 1,
      author: "demo user",
      timestamp: '2026-03-02T10:30:00',
      text: " Customer called to report issue"
    }]
  },
  {
    id: 4,
    reference: 'CLM-004',

    customerName: 'Emily Clarke',
    customerAddress: '3 Birch Close, Dudley, DY1 4RN',
    customerEmail: 'emily.clarke@outlook.com',
    customerPhone: '01384 567 890',

    worktopFabricator: 'Premier Installations Ltd',
    worktopFabricatorContact: 'Dave Barlow',

    worktopWholesalerName: 'Ceasar Stone',
    worktopsWholesalerContact: 'Brad Pitt',

    issue: 'Crack appeared within 2 weeks of fitting',
    status: 'open',
    priority: 'high',
    dateCreated: '2026-03-14',
    dateUpdated: '2026-03-14',
    value: 1800,

    notes: [{
      id: 1,
      author: "demo user",
      timestamp: '2026-03-02T10:30:00',
      text: " Customer called to report issue"
    }]
  },
  {
    id: 5,
    reference: 'CLM-005',

    customerName: 'Tom Wright',
    customerAddress: '27 Maple Drive, Brierley Hill, DY5 3GH',
    customerEmail: 'tom.wright@gmail.com',
    customerPhone: '01384 678 901',

    worktopFabricator: 'Wright Interiors',
    worktopFabricatorContact: 'Tom Wright',

    worktopWholesalerName: 'Bloom Stone',
    worktopsWholesalerContact: 'Jerry Springer',

    issue: 'Warping after 3 months',
    status: 'in-review',
    priority: 'medium',
    dateCreated: '2026-03-10',
    dateUpdated: '2026-03-15',
    value: 950,

    notes: [{
      id: 1,
      author: "demo user",
      timestamp: '2026-03-02T10:30:00',
      text: " Customer called to report issue"
    }]
  },
];


export default claims;
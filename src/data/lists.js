/**
 * Repeatable tables.
 *
 * Each list has columns. A column needs a key, a label and a hint (ph).
 * `tpl` is the CSS grid template for wide screens.
 *
 * type:    text (default), tel, email, date, textarea, checkbox
 * fixed:   a label that is printed but not edited (used for seeded rows)
 * info:    short help text shown in a tooltip on the column heading
 * seed:    starting rows for lists that work like a checklist
 * noAdd:   hide the Add button
 */

export const LISTS = {
  people: {
    title: 'Other people to include',
    add: 'Add another person',
    lead: 'A grandparent, a dependent brother or sister, or anyone else in this file.',
    self: { lead: 'A child, a parent, or anyone else in this file.' },
    tpl: '1fr 0.9fr 1fr 1.1fr 1.6fr',
    columns: [
      { k: 'name', label: 'Name', ph: 'Kamla Devi' },
      { k: 'relation', label: 'Relation', ph: 'Brother' },
      { k: 'dob', label: 'Date of birth', type: 'date', ph: 'Date of birth' },
      { k: 'phone', label: 'Phone', type: 'tel', ph: '+91 00000 00001' },
      { k: 'notes', label: 'Notes', ph: 'Health, care or money details' }
    ]
  },

  meds: {
    title: 'Medicines',
    add: 'Add medicine',
    lead: 'Add every regular medicine, including drops, inhalers and injections.',
    tpl: '0.9fr 1.6fr 0.9fr 1.1fr 1.3fr',
    columns: [
      {
        k: 'who',
        label: 'Who takes it',
        ph: 'Person 1',
        info: 'Use Person 1, Person 2, or the name of any other person in this file.',
        self: {
          ph: 'You',
          info: 'Use your name, Person 2, or the name of any other person in this file.'
        }
      },
      { k: 'name', label: 'Medicine', ph: 'Telma 40' },
      { k: 'dose', label: 'Dose', ph: '40 mg, one tablet' },
      { k: 'when', label: 'When', ph: 'Morning, after food' },
      { k: 'for', label: 'For', ph: 'Blood pressure' }
    ]
  },

  doctors: {
    title: 'Doctors',
    add: 'Add doctor',
    tpl: '1.3fr 1.2fr 1.7fr 1fr',
    columns: [
      { k: 'name', label: 'Name', ph: 'Dr. A. Mehta' },
      { k: 'speciality', label: 'Speciality', ph: 'Cardiologist' },
      { k: 'place', label: 'Clinic or hospital', ph: 'City Hospital, New Delhi' },
      { k: 'phone', label: 'Phone', type: 'tel', ph: '+91 00000 00005' }
    ]
  },

  contacts: {
    title: 'People to call in India',
    add: 'Add contact',
    tpl: '1.2fr 1fr 1.1fr 1fr 1.5fr',
    columns: [
      { k: 'name', label: 'Name', ph: 'Vikram Kumar' },
      { k: 'relation', label: 'Relation', ph: 'Son, nephew, neighbour' },
      { k: 'phone', label: 'Phone', type: 'tel', ph: '+91 00000 00004' },
      { k: 'city', label: 'City', ph: 'Pune' },
      { k: 'notes', label: 'Notes', ph: 'Lives 10 minutes away. Has a spare key.' }
    ]
  },

  banks: {
    title: 'Bank accounts',
    add: 'Add bank account',
    tpl: '1.3fr 0.9fr 0.9fr 0.7fr 0.9fr 0.9fr 0.9fr',
    columns: [
      { k: 'bank', label: 'Bank', ph: 'State Bank of India' },
      { k: 'branch', label: 'Branch', ph: 'Main Branch' },
      { k: 'type', label: 'Type', ph: 'Savings, joint' },
      {
        k: 'last4',
        label: 'Last 4 digits',
        ph: '1234',
        info: 'Four digits are enough to identify the account. Never write the full number with a password.'
      },
      {
        k: 'ifsc',
        label: 'IFSC',
        ph: 'SBIN0000000',
        info: '11 characters. It identifies the branch. It helps when you call the bank from abroad.'
      },
      { k: 'joint', label: 'Joint holder', ph: 'Person 2' },
      {
        k: 'nominee',
        label: 'Nominee',
        ph: 'Name and relation',
        info: 'A nominee receives the money as a trustee for the legal heirs. Keep the nomination current.'
      }
    ]
  },

  deposits: {
    title: 'Fixed deposits, recurring deposits and small savings',
    add: 'Add deposit',
    lead: 'Add FDs, RDs, SCSS, NSC, KVP and post office accounts.',
    tpl: '1.3fr 1fr 1.2fr 0.8fr 1fr 1fr',
    columns: [
      { k: 'bank', label: 'Bank or post office', ph: 'SBI' },
      { k: 'type', label: 'Type', ph: 'FD, RD, SCSS, NSC' },
      { k: 'acno', label: 'Number', ph: 'FD 556677' },
      { k: 'amount', label: 'Amount', ph: '₹8,00,000' },
      { k: 'maturity', label: 'Maturity', type: 'date', ph: 'Maturity date' },
      { k: 'nominee', label: 'Nominee', ph: 'Name and relation' }
    ]
  },

  pensions: {
    title: 'Pensions',
    add: 'Add pension',
    lead: 'Add one row for each pension, including family pension and EPS.',
    tpl: '0.9fr 1.2fr 1.1fr 1.3fr 1fr 1fr',
    columns: [
      { k: 'person', label: 'Whose', ph: 'Person 1', self: { ph: 'You' } },
      { k: 'type', label: 'Type', ph: 'Central government, state, EPS' },
      {
        k: 'idno',
        label: 'PPO or PRAN',
        ph: 'PPO 10023456',
        info: 'PPO is the Pension Payment Order number. PRAN is the NPS account number.'
      },
      { k: 'bank', label: 'Paying bank', ph: 'SBI, Main Branch' },
      { k: 'credit', label: 'Credit date', ph: '1st of the month' },
      {
        k: 'lifecert',
        label: 'Life certificate',
        ph: 'November',
        info: 'Jeevan Pramaan. Pension stops if the yearly certificate is late.'
      }
    ]
  },

  policies: {
    title: 'Life and general insurance',
    add: 'Add policy',
    tpl: '1.2fr 1fr 1.3fr 0.9fr 1fr 1fr 1.4fr',
    columns: [
      { k: 'insurer', label: 'Insurer', ph: 'LIC' },
      { k: 'type', label: 'Type', ph: 'Endowment, term, vehicle' },
      { k: 'policy', label: 'Policy no.', ph: 'LIC 884422' },
      { k: 'sum', label: 'Sum assured', ph: '₹5,00,000' },
      { k: 'nominee', label: 'Nominee', ph: 'Name and relation' },
      { k: 'due', label: 'Premium due', ph: 'March' },
      { k: 'agent', label: 'Agent and phone', ph: 'R. Verma, +91 00000 00008' }
    ]
  },

  investments: {
    title: 'Investments',
    add: 'Add investment',
    tpl: '1fr 1.4fr 1.2fr 1fr 1.5fr',
    columns: [
      { k: 'type', label: 'Type', ph: 'PPF, mutual fund, demat' },
      { k: 'provider', label: 'Provider', ph: 'HDFC MF, SBI PPF' },
      { k: 'folio', label: 'Folio or account', ph: 'Folio 445566' },
      { k: 'nominee', label: 'Nominee', ph: 'Name and relation' },
      { k: 'where', label: 'Where documents are', ph: 'Email, file, app' }
    ]
  },

  properties: {
    title: 'Property and land',
    add: 'Add property',
    tpl: '1.7fr 0.9fr 1fr 1.1fr 1.1fr 1.3fr',
    columns: [
      { k: 'address', label: 'Address', ph: 'Flat 3, Example Apartments, New Delhi' },
      { k: 'type', label: 'Type', ph: 'Flat, plot, shop, land' },
      { k: 'owner', label: 'In whose name', ph: 'Ramesh Kumar' },
      { k: 'regno', label: 'Reg. no. and date', ph: 'Reg. 4455/1998' },
      {
        k: 'survey',
        label: 'Survey, khata or plot no.',
        ph: 'Khata 221',
        info: 'Land records use different names by state: 7/12 in Maharashtra, khata in Karnataka, patta in Tamil Nadu.'
      },
      { k: 'where', label: 'Original deed at', ph: 'SBI locker' }
    ]
  },

  loans: {
    title: 'Loans and credit cards',
    add: 'Add loan or card',
    tpl: '1.2fr 1fr 1.1fr 0.8fr 0.9fr 0.9fr 1fr',
    columns: [
      { k: 'lender', label: 'Lender', ph: 'SBI' },
      { k: 'type', label: 'Type', ph: 'Home loan, car, credit card' },
      { k: 'acno', label: 'A/c no.', ph: 'Loan account' },
      { k: 'emi', label: 'EMI', ph: '₹18,000' },
      { k: 'emidate', label: 'EMI date', ph: '5th' },
      { k: 'insured', label: 'Insured?', ph: 'Yes or no' },
      { k: 'ends', label: 'Ends', ph: '2031' }
    ]
  },

  help: {
    title: 'People who help at home',
    add: 'Add helper',
    tpl: '1.1fr 1fr 1.1fr 1.2fr 1.4fr',
    columns: [
      { k: 'name', label: 'Name', ph: 'Kamla' },
      { k: 'role', label: 'Role', ph: 'Maid, cook, driver, nurse' },
      { k: 'phone', label: 'Phone', type: 'tel', ph: '+91 00000 00010' },
      { k: 'timing', label: 'Days and time', ph: 'Mon to Sat, 8 am' },
      { k: 'notes', label: 'Notes', ph: 'Has a key. Comes with a helper.' }
    ]
  },

  identity: {
    title: 'Identity documents',
    noAdd: true,
    seed: [
      'Aadhaar card',
      'PAN card',
      'Voter ID',
      'Passport (number and expiry)',
      'Driving licence',
      'Ration card',
      'Senior citizen card',
      'ABHA health ID',
      'Ayushman, CGHS or ECHS card',
      'Disability certificate',
      'Marriage certificate',
      'Birth certificate',
      'Property papers',
      'Pensioner ID (PPO card)'
    ],
    tpl: '1.4fr 1fr 1fr 1.5fr',
    columns: [
      { k: 'doc', label: 'Document', fixed: true },
      { k: 'f', label: 'Person 1', ph: 'Number', self: { label: 'You' } },
      { k: 'm', label: 'Person 2', ph: 'Number' },
      { k: 'at', label: 'Original kept at', ph: 'File, locker, DigiLocker' }
    ]
  },

  digital: {
    title: 'Online services',
    add: 'Add service',
    lead: 'Write which services exist and who can reach them. Never write the password.',
    tpl: '1.2fr 1.5fr 1.2fr 1.5fr',
    columns: [
      { k: 'service', label: 'Service', ph: 'Gmail, GPay, bank app' },
      { k: 'login', label: 'Login email or phone', ph: 'ramesh.kumar@example.com' },
      { k: 'access', label: 'Who else can access', ph: 'Anil, son' },
      { k: 'notes', label: 'Notes', ph: 'Registered mobile, recovery email' }
    ]
  },

  review: {
    title: 'This year',
    noAdd: true,
    seed: [
      'Nominees checked on every account and policy',
      'KYC and mobile numbers updated at banks',
      'Life certificate submitted for pension',
      'Health insurance renewed',
      'PMJJBY and PMSBY premiums debited',
      'FD and RD maturities reviewed',
      'Will and power of attorney reviewed',
      'Legal heir details checked',
      'Aadhaar address and mobile updated',
      'PAN linked with Aadhaar',
      'ABHA ID created or updated',
      'DigiLocker nominee set',
      'This file updated and printed again',
      'Doctors, medicines and emergency contacts verified'
    ],
    tpl: '0.4fr 2fr 1fr 1.4fr',
    columns: [
      { k: 'done', label: 'Done', type: 'checkbox' },
      { k: 'item', label: 'Item', fixed: true },
      { k: 'date', label: 'Last checked', type: 'date', ph: 'Date' },
      { k: 'notes', label: 'Notes', ph: 'What changed' }
    ]
  },

  extra: {
    title: 'Your own entries',
    add: 'Add your own entry',
    lead: 'Use this for anything the sections above do not cover: a trust, a business, a family custom, a loan from a friend.',
    tpl: '1fr 2fr 1.3fr',
    columns: [
      { k: 'label', label: 'What', ph: 'Family trust' },
      { k: 'detail', label: 'Details', ph: 'Name, what it holds, who manages it' },
      { k: 'where', label: 'Where the papers are', ph: 'Lawyer, locker, file' }
    ]
  }
};

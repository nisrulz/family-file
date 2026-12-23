/** Health, emergency contacts and the home. */

function personHealthPane(title, keyPrefix, examples, paneSelf) {
  const pane = {
    title,
    fields: [
      {
        k: `${keyPrefix}_conditions`,
        label: 'Ongoing conditions',
        type: 'textarea',
        ph: examples.conditions
      },
      {
        k: `${keyPrefix}_allergies`,
        label: 'Allergies',
        type: 'textarea',
        ph: examples.allergies
      }
    ]
  };
  if (paneSelf) pane.self = paneSelf;
  return pane;
}

export const medical = {
  id: 'medical',
  title: 'Health and medical',
  lead: 'This is the section a hospital asks for first. Keep it current, and add a row for every medicine.',
  blocks: [
    {
      kind: 'panes',
      panes: [
        personHealthPane(
          'Person 1',
          'father',
          {
            conditions: 'Type 2 diabetes since 2009, high blood pressure, cataract surgery 2018',
            allergies: 'Penicillin, sulfa drugs, dust'
          },
          { title: 'You' }
        ),
        personHealthPane(
          'Person 2',
          'mother',
          {
            conditions: 'Knee osteoarthritis, hypothyroidism',
            allergies: 'Aspirin, iodine'
          },
          { title: 'Person 2 (optional)' }
        )
      ]
    },
    {
      kind: 'grid',
      cols: 2,
      fields: [
        {
          k: 'surgeries',
          label: 'Surgeries and hospital stays',
          type: 'textarea',
          ph: 'Year, hospital and what was done'
        },
        {
          k: 'aids',
          label: 'Disability, aids and equipment',
          type: 'textarea',
          ph: 'Spectacles, hearing aid, dentures, walker, oxygen concentrator, BP machine'
        },
        {
          k: 'other_health',
          label: 'Health notes for other people in this file',
          type: 'textarea',
          ph: 'Anything that does not fit the two sides above',
          span: 2
        }
      ]
    },
    { kind: 'list', key: 'meds' },
    { kind: 'list', key: 'doctors' },
    {
      kind: 'grid',
      cols: 3,
      fields: [
        { k: 'hospital', label: 'Usual hospital', ph: 'City Hospital, New Delhi' },
        { k: 'hospital_phone', label: 'Hospital phone', type: 'tel', ph: '+91 11 0000 0000' },
        {
          k: 'hospital_why',
          label: 'Why this hospital',
          ph: 'Cardiology, insurance empanelled, near home'
        },
        { k: 'pharmacy', label: 'Pharmacy', ph: 'City Pharmacy, New Delhi' },
        { k: 'pharmacy_phone', label: 'Pharmacy phone', type: 'tel', ph: '+91 11 0000 0001' },
        {
          k: 'firstaid',
          label: 'First aid box and emergency bag at',
          ph: 'Bedroom almirah, top shelf, red bag'
        }
      ]
    },
    { kind: 'heading', text: 'Health insurance' },
    {
      kind: 'grid',
      cols: 3,
      fields: [
        { k: 'insurer', label: 'Insurer', ph: 'Star Health, HDFC Ergo' },
        { k: 'health_policy', label: 'Policy number', ph: 'SH-99231-4456' },
        {
          k: 'sum_insured',
          label: 'Sum insured',
          ph: '₹15,00,000',
          info: 'The most the policy pays in one year.'
        },
        {
          k: 'covered',
          label: 'Members covered',
          ph: 'Person 1 and Person 2, age 60 to 80',
          self: { ph: 'You and Person 2, age 60 to 80' }
        },
        {
          k: 'tpa_name',
          label: 'TPA',
          ph: 'Medi Assist',
          info: 'Third Party Administrator. They approve cashless treatment for the insurer.'
        },
        {
          k: 'tpa',
          label: 'Cashless helpline',
          type: 'tel',
          ph: '1800 425 2255',
          info: 'Call the TPA before a planned admission. For an emergency, call within 24 hours.'
        },
        { k: 'health_renewal', label: 'Renewal date', type: 'date', ph: 'Renewal date' },
        {
          k: 'health_card_at',
          label: 'Health card kept at',
          ph: "Wallet and the green file",
          info: 'Keep one card in the wallet and one photo on the phone. A hospital asks for it at the desk.'
        },
        {
          k: 'govt_health',
          label: 'Government health scheme',
          ph: 'Ayushman Bharat, CGHS, ECHS, state scheme',
          info: 'Ayushman Bharat PM-JAY gives ₹5 lakh a year. People aged 70 and above can get the Vay Vandana card.'
        }
      ]
    },
    {
      kind: 'grid',
      cols: 2,
      fields: [
        {
          k: 'advance',
          label: 'Advance directive or DNR wish',
          type: 'textarea',
          ph: 'What they want if recovery is not likely, and who knows this wish',
          info: 'A written wish about treatment. Hospitals may not be legally bound, but families follow it.',
          self: { ph: 'What you want if recovery is not likely, and who knows this wish' }
        },
        {
          k: 'medical_notes',
          label: 'Other medical notes',
          type: 'textarea',
          ph: 'Dialysis days, memory loss, diet, doctor instructions'
        }
      ]
    },
    {
      kind: 'note',
      icon: 'info',
      text:
        'The ABHA health ID is a 14-digit number. Hospitals use it to find old reports. Add it to the identity documents section.'
    },
    { kind: 'custom' }
  ]
};

export const contacts = {
  id: 'contacts',
  title: 'Emergency contacts',
  lead: 'Print this page and keep it near the phone. Fill the local numbers for their city.',
  self: {
    lead: 'Print this page and keep it near the phone. Fill the local numbers for your city.'
  },
  blocks: [
    {
      kind: 'grid',
      cols: 4,
      fields: [
        {
          k: 'n_erss',
          label: 'All emergencies',
          type: 'tel',
          ph: '112',
          info: 'One number for police, fire and ambulance. It works from any phone.'
        },
        { k: 'n_ambulance', label: 'Ambulance', type: 'tel', ph: '108' },
        {
          k: 'n_elderline',
          label: 'Elder Line',
          type: 'tel',
          ph: '14567',
          info: 'National helpline for senior citizens. Free advice, emotional support and help with abuse or pension problems. 8 am to 8 pm.'
        },
        { k: 'n_police', label: 'Police', type: 'tel', ph: '100' },
        { k: 'n_fire', label: 'Fire', type: 'tel', ph: '101' },
        { k: 'n_doctor', label: 'Family doctor', type: 'tel', ph: 'Dr. Mehta, +91 00000 00005' },
        { k: 'n_blood', label: 'Nearest blood bank', type: 'tel', ph: 'Name and phone' },
        { k: 'n_hospital', label: 'Nearest hospital', type: 'tel', ph: 'Name and phone' },
        { k: 'n_society', label: 'Society security', type: 'tel', ph: 'Gate 2, +91 00000 00007' },
        { k: 'n_power', label: 'Electricity complaint', type: 'tel', ph: 'DISCOM number' },
        { k: 'n_gas', label: 'Gas emergency', type: 'tel', ph: 'Agency number' },
        { k: 'n_water', label: 'Water supply', type: 'tel', ph: 'Municipal number' },
        {
          k: 'n_poison',
          label: 'Poison help',
          type: 'tel',
          ph: 'AIIMS poison centre or local number'
        }
      ]
    },
    { kind: 'list', key: 'contacts' },
    {
      kind: 'grid',
      cols: 2,
      fields: [
        { k: 'spare_key', label: 'Who has a spare key?', ph: 'Name and phone' },
        {
          k: 'nearby',
          label: 'Who can reach them within 30 minutes?',
          ph: 'Name and phone',
          self: { label: 'Who can reach you within 30 minutes?' }
        },
        {
          k: 'daily_check',
          label: 'Who checks on them daily?',
          ph: 'Name and time',
          self: { label: 'Who checks on you daily?' }
        },
        { k: 'bank_help', label: 'Who helps with bank work?', ph: 'Relative, CA or neighbour' }
      ]
    },
    { kind: 'custom' }
  ]
};

export const home = {
  id: 'home',
  title: 'Home and daily help',
  lead: 'A visitor, nurse or ambulance driver may need these details.',
  blocks: [
    {
      kind: 'grid',
      cols: 2,
      fields: [
        {
          k: 'address',
          label: 'Full address',
          type: 'textarea',
          ph: 'Flat, building, street, area, city, state, PIN',
          span: 2
        },
        {
          k: 'landmark',
          label: 'Nearest landmark',
          ph: 'Near the main market and bus stop'
        },
        {
          k: 'home_type',
          label: 'Home type',
          type: 'select',
          ph: 'Select home type',
          options: ['Own flat', 'Rented flat', 'Independent house', 'Farmhouse or village home', 'Other']
        },
        { k: 'floor', label: 'Floor and lift', ph: '2nd floor, lift works' },
        {
          k: 'gate_code',
          label: 'Gate or alarm code',
          ph: 'Only if the family needs it',
          info: 'Do not write a bank PIN here. Use this only for a gate or door code.'
        },
        {
          k: 'electricity',
          label: 'Electricity provider and consumer no.',
          ph: 'BSES Rajdhani, CA no. 102345678'
        },
        { k: 'gas', label: 'Piped gas agency and consumer no.', ph: 'Indane, consumer 556677' },
        {
          k: 'internet',
          label: 'Internet or landline',
          ph: 'Provider, account, router location'
        },
        { k: 'society', label: 'Society office', ph: 'Name, secretary phone' },
        { k: 'deliveries', label: 'Newspaper and milk', ph: 'Who delivers, how to stop' },
        { k: 'pets', label: 'Pets', ph: 'Name, type, vet, food' }
      ]
    },
    { kind: 'list', key: 'help' },
    { kind: 'custom' }
  ]
};

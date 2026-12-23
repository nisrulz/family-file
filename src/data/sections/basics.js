/** Who the file is about. Keep the keys stable: saved data uses them. */

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-', "Don't know"];

function personPane(title, keyPrefix, relationKey, examples, options = {}) {
  const relation = {
    k: relationKey,
    label: 'Relationship to you',
    ph: 'Father, mother, spouse, self',
    span: 1
  };
  if (options.relationSelf) relation.self = options.relationSelf;

  const pane = {
    title,
    cols: 3,
    fields: [
      relation,
      {
        k: `${keyPrefix}_name`,
        label: 'Full name (as on Aadhaar)',
        ph: examples.name,
        span: 2,
        info: 'Use the exact spelling on Aadhaar and PAN. Small differences cause problems at banks and pension offices.'
      },
      { k: `${keyPrefix}_dob`, label: 'Date of birth', type: 'date', ph: 'Date of birth', span: 1 },
      {
        k: `${keyPrefix}_blood`,
        label: 'Blood group',
        type: 'select',
        ph: 'Select blood group',
        options: BLOOD_GROUPS,
        span: 1,
        info: 'Write it on a card in the wallet. A hospital asks for it first.'
      },
      {
        k: `${keyPrefix}_aadhaar`,
        label: 'Aadhaar number',
        ph: examples.aadhaar,
        inputmode: 'numeric',
        span: 1,
        info: '12 digits. Banks, pension offices and hospitals ask for it. Keep this file private.'
      },
      {
        k: `${keyPrefix}_pan`,
        label: 'PAN',
        ph: examples.pan,
        span: 1,
        info: '10 characters. Needed for tax, banks and property work.'
      },
      { k: `${keyPrefix}_phone`, label: 'Mobile', type: 'tel', ph: examples.phone, span: 1 },
      { k: `${keyPrefix}_email`, label: 'Email', type: 'email', ph: 'name@example.com', span: 1 },
      { k: `${keyPrefix}_native`, label: 'Native place', ph: 'Village or town, district, state', span: 1 }
    ]
  };
  if (options.paneSelf) pane.self = options.paneSelf;
  return pane;
}

export const basics = {
  id: 'basics',
  title: 'The basics',
  lead:
    'Fill one side for each person. Use the names exactly as they appear on Aadhaar and PAN. ' +
    'Leave the second side empty if it does not apply. Add other people further down.',
  self: {
    lead:
      'Fill your own details. Use your name exactly as it appears on Aadhaar and PAN. ' +
      'Add your spouse or partner on the second side if it applies. Add other people further down.'
  },
  blocks: [
    {
      kind: 'panes',
      panes: [
        personPane(
          'Person 1',
          'father',
          'first_relation',
          {
            name: 'Ramesh Kumar',
            aadhaar: '1234 5678 9012',
            pan: 'ABCDE1234F',
            phone: '+91 00000 00001'
          },
          { paneSelf: { title: 'You' }, relationSelf: { hidden: true } }
        ),
        personPane(
          'Person 2',
          'mother',
          'second_relation',
          {
            name: 'Sushila Devi',
            aadhaar: '2345 6789 0123',
            pan: 'FGHIJ5678K',
            phone: '+91 00000 00002'
          },
          { paneSelf: { title: 'Person 2 (optional)' }, relationSelf: { ph: 'Spouse, partner' } }
        )
      ]
    },
    {
      kind: 'grid',
      cols: 3,
      fields: [
        {
          k: 'living',
          label: 'Living arrangement',
          type: 'select',
          ph: 'Select arrangement',
          options: [
            'Together at home',
            'Alone at home',
            'With a relative',
            'Assisted living or old age home',
            'Other'
          ]
        },
        {
          k: 'languages',
          label: 'Languages they speak',
          ph: 'Hindi, English, Marathi',
          hint: 'Useful for a nurse or a new doctor.',
          self: { label: 'Languages you speak' }
        },
        {
          k: 'english',
          label: 'Can they read English?',
          type: 'select',
          ph: 'Select answer',
          options: ['Yes', 'Little', 'No'],
          optionAliases: { Some: 'Little' },
          self: { label: 'Can you read English?' }
        },
        {
          k: 'med_decider',
          label: 'Who can take medical decisions if they cannot?',
          ph: 'Anil Kumar, son, +91 00000 00003',
          span: 2,
          info: 'A hospital asks this person for consent. Name one person and tell them.',
          self: { label: 'Who can take medical decisions if you cannot?' }
        },
        {
          k: 'prepared_by',
          label: 'Prepared by (you)',
          ph: 'Anil Kumar, son, London',
          self: { hidden: true }
        }
      ]
    },
    { kind: 'list', key: 'people' },
    { kind: 'custom' }
  ]
};

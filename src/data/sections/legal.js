/** Will, power of attorney, heirs and identity documents. */

export const legal = {
  id: 'legal',
  title: 'Legal, will and power of attorney',
  lead:
    'This log is not a will. It tells your family that the papers exist and where to find them.',
  blocks: [
    {
      kind: 'grid',
      cols: 3,
      fields: [
        {
          k: 'will',
          label: 'Is there a will?',
          type: 'select',
          ph: 'Select answer',
          options: ['Yes, signed', 'Draft only', 'No', 'Not sure'],
          info: 'A registered will is easier to prove. Some states also need probate. Ask the lawyer.'
        },
        { k: 'will_date', label: 'Will date', type: 'date', ph: 'Will date' },
        {
          k: 'will_reg',
          label: 'Will registered?',
          type: 'select',
          ph: 'Select answer',
          options: ['Yes, with the Registrar', 'No', 'Not sure']
        },
        {
          k: 'will_at',
          label: 'Where is the signed original?',
          ph: 'Home file, blue folder, bedroom almirah',
          span: 2
        },
        { k: 'executor', label: 'Executor', ph: 'Vikram Kumar, +91 00000 00004' },
        { k: 'lawyer', label: 'Lawyer', ph: 'R. K. Sharma, +91 00000 00012' },
        {
          k: 'poa',
          label: 'Is there a power of attorney?',
          type: 'select',
          ph: 'Select answer',
          options: ['Yes', 'No', 'Planned'],
          info: 'A registered power of attorney lets a named person act for the people in this file. Banks may ask for their own format.'
        },
        { k: 'poa_who', label: 'In favour of', ph: 'Anil Kumar, son' },
        { k: 'poa_scope', label: 'PoA scope', ph: 'Bank, property, medical' },
        { k: 'poa_reg', label: 'Registered where', ph: 'Sub-registrar, New Delhi, 2024' },
        { k: 'heirs', label: 'Legal heirs', ph: 'Sushila Devi, wife; Anil and Vikram, sons' },
        { k: 'ca', label: 'CA or tax consultant', ph: 'M. Gupta & Co, +91 00000 00014' },
        { k: 'itr', label: 'Last income tax return', ph: '2026-27' },
        {
          k: 'legal_heir',
          label: 'Legal heir certificate',
          ph: 'Has one: tehsil, 2021. Or note the office to apply to.',
          span: 3,
          info: 'The tehsildar or revenue office issues it. Banks ask for it when there is no nominee. A succession certificate from the court is needed for larger amounts.'
        },
        {
          k: 'cert_at',
          label: 'Where are the marriage and birth certificates?',
          ph: 'Green file, bedroom almirah',
          span: 3
        },
        {
          k: 'dispute',
          label: 'Any dispute or court case',
          type: 'textarea',
          ph: 'Property, family or tax dispute, and the lawyer handling it',
          span: 3
        }
      ]
    },
    {
      kind: 'note',
      icon: 'scale',
      text:
        'A nominee is a trustee, not automatically the owner. The will and the legal heirs decide who owns what. Keep both records in step.'
    },
    { kind: 'custom' }
  ]
};

export const identity = {
  id: 'identity',
  title: 'Identity documents',
  lead:
    'Write the number and where the original is. Almost every claim asks for Aadhaar, PAN and a death certificate later.',
  keepEmpty: true,
  blocks: [
    { kind: 'list', key: 'identity' },
    {
      kind: 'grid',
      cols: 3,
      fields: [
        {
          k: 'digilocker',
          label: 'DigiLocker linked?',
          type: 'select',
          ph: 'Select answer',
          options: ['Yes, both', 'One person', 'No'],
          info: 'Documents in DigiLocker count as originals. It also lets you name a nominee.'
        },
        {
          k: 'digilocker_nominee',
          label: 'DigiLocker nominee set?',
          type: 'select',
          ph: 'Select answer',
          options: ['Yes', 'No', 'Not sure'],
          info: 'A nominee can reach the DigiLocker account when needed. Set it for both people.'
        },
        {
          k: 'aadhaar_mobile',
          label: 'Aadhaar linked mobile',
          ph: 'The mobile number linked to Aadhaar',
          info: 'OTPs for Aadhaar and many government services go to this number. Keep it active.'
        }
      ]
    },
    { kind: 'custom' }
  ]
};

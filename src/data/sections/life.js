/** Phone and online life, routine, wishes, the child abroad, document locations. */

export const digital = {
  id: 'digital',
  title: 'Phone, email and digital life',
  lead: 'Write which services exist and who can reach them. Never write the password itself.',
  blocks: [
    { kind: 'list', key: 'digital' },
    {
      kind: 'grid',
      cols: 3,
      fields: [
        {
          k: 'father_sim',
          label: 'Person 1 mobile and operator',
          ph: '+91 00000 00001, Airtel',
          self: { label: 'Your mobile and operator' }
        },
        {
          k: 'mother_sim',
          label: 'Person 2 mobile and operator',
          ph: '+91 00000 00002, Jio'
        },
        {
          k: 'sim_name',
          label: 'SIM registered in whose name?',
          ph: 'Ramesh Kumar',
          info: 'A SIM in another person name can be hard to replace or close.'
        },
        { k: 'upi', label: 'UPI apps used', ph: 'GPay, PhonePe, Paytm' },
        {
          k: 'money_app',
          label: 'Which app holds money?',
          ph: 'Bank app, wallet',
          hint: 'Banks freeze an account after a death. Note which app pays bills today.'
        },
        {
          k: 'passwords_at',
          label: 'Where are passwords kept?',
          ph: 'Password manager, or a sealed envelope with Vikram',
          info: 'Write the place, never the password. A paper with a UPI PIN is a risk today.'
        },
        {
          k: 'recovery',
          label: 'Recovery email or phone on the accounts',
          ph: 'A second email or phone'
        },
        {
          k: 'twofa',
          label: 'Two-factor device',
          ph: 'Which phone gets the OTP?'
        },
        {
          k: 'digital_help',
          label: 'Who helps with phone and bank apps?',
          ph: 'Anil, son, WhatsApp +44 7700 900001',
          span: 2
        }
      ]
    },
    {
      kind: 'note',
      icon: 'warning',
      text:
        'Never write a password, PIN, CVV or OTP here. Note only where the secret is kept and who can reach it lawfully.'
    },
    { kind: 'custom' }
  ]
};

export const routine = {
  id: 'routine',
  title: 'Daily routine and care',
  lead: 'This helps a nurse, a relative or you on a visit. Small details keep the day normal.',
  blocks: [
    {
      kind: 'grid',
      cols: 2,
      fields: [
        { k: 'sleep', label: 'Wake and sleep time', ph: 'Wake 6 am, sleep 9:30 pm' },
        { k: 'meals', label: 'Meal times', ph: 'Breakfast 8, lunch 1, dinner 8' },
        {
          k: 'diet',
          label: 'Diet and restrictions',
          ph: 'Low salt, no sugar, vegetarian'
        },
        {
          k: 'mobility',
          label: 'Mobility',
          ph: 'Walks with a stick, needs help on stairs'
        },
        {
          k: 'senses',
          label: 'Spectacles, hearing aid, dentures',
          ph: 'Where they are kept',
          self: { ph: 'Where you keep them' }
        },
        {
          k: 'nurse',
          label: 'Home nurse or attendant',
          ph: 'Name, phone, days and time'
        },
        {
          k: 'physio',
          label: 'Physiotherapy or exercise',
          ph: 'Days, clinic, phone'
        },
        {
          k: 'practice',
          label: 'Religious practice',
          ph: 'Puja time, temple, fasts'
        },
        {
          k: 'comfort',
          label: 'What comforts them',
          ph: 'Music, TV serial, calls with grandchildren',
          self: { label: 'What comforts you' }
        },
        {
          k: 'upsets',
          label: 'What upsets them',
          ph: 'Loud noise, strangers, late meals',
          self: { label: 'What upsets you' }
        },
        {
          k: 'care_notes',
          label: 'Other care notes',
          type: 'textarea',
          ph: 'Memory, mood, bathroom help, night waking, doctor advice',
          span: 2
        }
      ]
    },
    { kind: 'custom' }
  ]
};

export const wishes = {
  id: 'wishes',
  title: 'Wishes and last rites',
  lead:
    'Write these down while everyone is calm. Guessing at a hard time causes family friction.',
  blocks: [
    {
      kind: 'grid',
      cols: 3,
      fields: [
        {
          k: 'rites',
          label: 'Preference',
          type: 'select',
          ph: 'Select preference',
          options: ['Cremation', 'Burial', 'Donate to science', 'No preference'],
          info: 'Write the wish now. It avoids arguments later.'
        },
        { k: 'rites_place', label: 'Where', ph: 'Crematorium, ghat, village' },
        { k: 'priest', label: 'Priest or community contact', ph: 'Name and phone' },
        {
          k: 'organ',
          label: 'Organ donation',
          type: 'select',
          ph: 'Select answer',
          options: ['Yes', 'No', 'Not decided'],
          info: 'Tell the family. A donor card alone is not enough.'
        },
        { k: 'funeral_home', label: 'Funeral home', ph: 'Name and phone' },
        { k: 'tell_first', label: 'Who should be told first', ph: 'Names and phones' },
        {
          k: 'messages',
          label: 'Messages for the family',
          type: 'textarea',
          ph: 'In their own words',
          span: 2,
          self: { ph: 'In your own words' }
        },
        { k: 'belongings', label: 'Belongings to give', type: 'textarea', ph: 'What, to whom' },
        {
          k: 'do_not',
          label: 'Do not do',
          type: 'textarea',
          ph: 'Anything they clearly do not want',
          self: { ph: 'Anything you clearly do not want' }
        },
        { k: 'dependants', label: 'Pets and dependants', type: 'textarea', ph: 'Who takes care' },
        {
          k: 'rites_at',
          label: 'Where are the ritual instructions written?',
          ph: 'Family file, community book, a relative',
          span: 3
        },
        {
          k: 'death_cert',
          label: 'Municipal office for the death certificate',
          ph: 'Name and area of the local municipal corporation',
          span: 3,
          info: 'The hospital gives the medical certificate of cause of death. The municipal corporation issues the death certificate. You need it for every claim.'
        }
      ]
    },
    { kind: 'custom' }
  ]
};

export const abroad = {
  id: 'abroad',
  title: 'Main contact',
  lead:
    'The person who looks after this file. Neighbours and doctors may need to reach them. Give more than one way, and the best time to call.',
  blocks: [
    {
      kind: 'grid',
      cols: 3,
      fields: [
        { k: 'child_name', label: 'Full name', ph: 'Anil Kumar' },
        {
          k: 'child_relation',
          label: 'Relationship to them',
          type: 'select',
          ph: 'Select relationship',
          options: ['Son', 'Daughter', 'Spouse', 'Sibling', 'Friend', 'Other'],
          self: { label: 'Relationship to you' }
        },
        { k: 'child_city', label: 'City and country', ph: 'London, UK' },
        {
          k: 'child_phone',
          label: 'Phone with country code',
          type: 'tel',
          ph: '+44 7700 900001',
          info: 'Include the country code. A neighbour may call from a landline.'
        },
        { k: 'child_whatsapp', label: 'WhatsApp or video app', ph: '+44 7700 900001' },
        { k: 'child_email', label: 'Email', type: 'email', ph: 'name@example.com' },
        { k: 'child_tz', label: 'Time zone', ph: 'GMT, UTC+0' },
        {
          k: 'child_besttime',
          label: 'Best time to call (IST)',
          ph: '5 pm to 9 pm IST'
        },
        { k: 'child_address', label: 'Address', ph: '12 Example Street, London' },
        {
          k: 'child_employer',
          label: 'Employer and HR phone',
          ph: 'Example Ltd, HR +44 20 7946 0000',
          hint: 'An employer can confirm emergency leave.'
        },
        {
          k: 'child_passport',
          label: 'Passport or ID number and expiry',
          ph: 'Z1234567, expires 2031'
        },
        {
          k: 'child_visa',
          label: 'Visa, OCI or residence permit',
          ph: 'Work visa, valid to 2029',
          info: 'Keep the visa or residence permit with the passport. It helps at the Indian high commission.'
        },
        {
          k: 'child_embassy',
          label: 'Embassy or consulate (if abroad)',
          ph: 'Indian High Commission, London, +44 20 7946 0001',
          info: 'The embassy helps with documents and emergencies abroad.'
        },
        {
          k: 'child_local_ice',
          label: 'Local emergency contact',
          ph: 'Partner or friend, with phone'
        },
        {
          k: 'child_alt',
          label: 'Second phone number',
          ph: 'Partner, colleague or neighbour'
        },
        {
          k: 'child_flight',
          label: 'Usual travel time to them',
          ph: 'London to Delhi, 8 hours direct'
        },
        {
          k: 'child_rep',
          label: 'Who can act for you in India?',
          ph: 'Vikram Kumar, brother, +91 00000 00004',
          span: 3
        }
      ]
    },
    { kind: 'custom' }
  ]
};

export const locations = {
  id: 'locations',
  title: 'Where everything is kept',
  lead: 'A list without locations still leaves your family searching. Fill every line you can.',
  blocks: [
    {
      kind: 'grid',
      cols: 3,
      fields: [
        { k: 'file_at', label: 'This file in India', ph: 'Blue folder, bedroom almirah' },
        { k: 'file_digital', label: 'Digital copy', ph: 'Google Drive, folder "Family"' },
        { k: 'file_copy', label: 'Who else has a copy?', ph: 'Vikram, +91 00000 00004' },
        {
          k: 'docs_at',
          label: 'All original documents',
          ph: 'SBI locker 221, New Delhi',
          info: 'Tell two people. They need to know that the file exists and where it is.'
        },
        { k: 'deeds_at', label: 'Property deeds', ph: 'SBI locker' },
        { k: 'ins_at', label: 'Insurance papers', ph: 'Green file' },
        { k: 'bank_at', label: 'Bank papers', ph: 'Green file' },
        { k: 'jewel_at', label: 'Jewellery', ph: 'SBI locker' },
        { k: 'keys_at', label: 'Spare keys', ph: 'With Vikram, Pune' },
        { k: 'cash_at', label: 'Cash at home', ph: 'Bedroom almirah, top drawer' },
        {
          k: 'know1',
          label: 'Person 1 who knows this file',
          ph: 'Vikram, +91 00000 00004',
          self: { label: 'Someone who knows this file' }
        },
        {
          k: 'know2',
          label: 'Person 2 who knows this file',
          ph: 'Dr. Mehta, +91 00000 00005',
          self: { label: 'Another person who knows this file' }
        },
        { k: 'review_date', label: 'Next review date', type: 'date', ph: 'Next review' }
      ]
    },
    { kind: 'custom' }
  ]
};

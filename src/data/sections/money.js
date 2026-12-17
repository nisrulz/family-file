/** Banks, pension, insurance, investments, property and loans. */

export const banks = {
  id: 'banks',
  title: 'Banks and deposits',
  lead:
    'List every account. A forgotten account is the most common reason money stays unclaimed. ' +
    'Add one row for each bank account and each deposit.',
  blocks: [
    { kind: 'list', key: 'banks' },
    { kind: 'list', key: 'deposits' },
    { kind: 'heading', text: 'Day to day money' },
    {
      kind: 'grid',
      cols: 3,
      fields: [
        {
          k: 'bill_bank',
          label: 'Which account pays the monthly bills?',
          ph: 'SBI, Main Branch, a/c 1234'
        },
        { k: 'bill_joint', label: 'Is it joint? With whom?', ph: 'Joint with Sushila Devi' },
        {
          k: 'nomination',
          label: 'Nomination on all accounts?',
          type: 'select',
          ph: 'Select answer',
          options: ['Yes, on all', 'On some', 'No', 'Not sure'],
          info: 'A nominee receives the money as a trustee for the legal heirs. Check every account and deposit.'
        },
        {
          k: 'autodebits',
          label: 'Auto-debits and standing instructions',
          type: 'textarea',
          ph: 'LIC premium, SIP, society dues, electricity bill, mobile bill',
          span: 3
        },
        {
          k: 'bank_docs',
          label: 'Where are passbooks, cheque books and cards?',
          ph: 'Green file, bedroom almirah'
        },
        {
          k: 'bank_notes',
          label: 'Bank notes',
          type: 'textarea',
          ph: 'Dormant account, KYC pending, branch manager name, UPI linked',
          span: 2
        }
      ]
    },
    {
      kind: 'note',
      icon: 'wallet',
      text:
        'A nominee is not the same as a legal heir. A nominee holds the money for the heirs. Check the nomination on every account and deposit.'
    },
    { kind: 'custom' }
  ]
};

export const pension = {
  id: 'pension',
  title: 'Pension and government benefits',
  lead:
    'Pension stops without the yearly life certificate. Note the month and the person who submits it.',
  blocks: [
    { kind: 'list', key: 'pensions' },
    {
      kind: 'grid',
      cols: 3,
      fields: [
        {
          k: 'lifecert',
          label: 'Life certificate month',
          type: 'select',
          ph: 'Select month',
          options: [
            'January',
            'February',
            'March',
            'April',
            'May',
            'June',
            'July',
            'August',
            'September',
            'October',
            'November',
            'December'
          ],
          info: 'Jeevan Pramaan. Most pensioners submit it in November.'
        },
        {
          k: 'lifecert_by',
          label: 'Who submits the life certificate?',
          ph: 'Jeevan Pramaan at the SBI branch, or online'
        },
        {
          k: 'ppo_at',
          label: 'Where are the PPO and PRAN cards?',
          ph: 'Blue file, bedroom almirah'
        },
        {
          k: 'uan',
          label: 'UAN or EPFO number',
          ph: 'For PF and EPS',
          info: 'The Universal Account Number for provident fund. The employer or EPFO portal can help.'
        },
        {
          k: 'senior_card',
          label: 'Senior citizen card',
          ph: 'Number and where kept'
        },
        {
          k: 'concession',
          label: 'Railway or other concession',
          ph: 'Card number'
        },
        {
          k: 'pension_notes',
          label: 'Other benefits and notes',
          type: 'textarea',
          ph: 'State old age pension, Annapurna, disability pension, any pending issue',
          span: 3
        }
      ]
    },
    { kind: 'custom' }
  ]
};

export const insurance = {
  id: 'insurance',
  title: 'Life and other insurance',
  lead:
    'Health insurance is in the medical section. Add life, vehicle, home, accident and government policies here.',
  blocks: [
    { kind: 'list', key: 'policies' },
    {
      kind: 'grid',
      cols: 3,
      fields: [
        { k: 'agent', label: 'Agent who handles claims', ph: 'R. Verma, +91 00000 00008' },
        {
          k: 'policy_at',
          label: 'Policy documents kept at',
          ph: 'Green file, e-insurance account, locker'
        },
        {
          k: 'pmjjby',
          label: 'PMJJBY enrolled?',
          type: 'select',
          ph: 'Select answer',
          options: ['Yes', 'No', 'Not sure'],
          info: 'Pradhan Mantri Jeevan Jyoti Bima Yojana. About ₹436 a year for ₹2 lakh life cover. Auto-debit on 1 June.'
        },
        {
          k: 'pmsby',
          label: 'PMSBY enrolled?',
          type: 'select',
          ph: 'Select answer',
          options: ['Yes', 'No', 'Not sure'],
          info: 'Pradhan Mantri Suraksha Bima Yojana. About ₹20 a year for ₹2 lakh accident cover. Ages 18 to 70.'
        },
        {
          k: 'claim_steps',
          label: 'How to file a claim',
          type: 'textarea',
          ph: 'Call the agent, fill the form, documents needed, branch address',
          span: 3
        }
      ]
    },
    {
      kind: 'note',
      icon: 'info',
      text:
        'For a death claim, the insurer usually asks for the death certificate, nominee ID, bank details and the policy bond. Keep one folder with these papers.'
    },
    { kind: 'custom' }
  ]
};

export const investments = {
  id: 'investments',
  title: 'Investments and locker',
  lead: 'Add PPF, mutual funds, demat, post office schemes and gold.',
  blocks: [
    { kind: 'list', key: 'investments' },
    { kind: 'heading', text: 'Bank locker' },
    {
      kind: 'grid',
      cols: 3,
      fields: [
        { k: 'locker_bank', label: 'Locker bank and branch', ph: 'SBI, Main Branch' },
        { k: 'locker_no', label: 'Locker number', ph: 'Locker 221' },
        {
          k: 'locker_key',
          label: 'Locker key kept at',
          ph: 'Vikram has the key, Pune',
          info: 'Keep the key outside the locker. After a death, the bank opens the locker only through its claim process.'
        },
        { k: 'locker_joint', label: 'Joint hirer or nominee', ph: 'Sushila Devi, wife' },
        { k: 'locker_charge', label: 'Annual locker charge due', ph: 'April, ₹2,500' },
        { k: 'gold', label: 'Gold and jewellery', ph: 'SBI locker, one box, rough list' },
        {
          k: 'cash',
          label: 'Cash at home',
          ph: 'Bedroom almirah, top drawer',
          span: 2
        }
      ]
    },
    { kind: 'custom' }
  ]
};

export const property = {
  id: 'property',
  title: 'Property and land',
  lead: 'Add each flat, house, plot or piece of land. Note where the original papers are.',
  blocks: [
    { kind: 'list', key: 'properties' },
    {
      kind: 'grid',
      cols: 3,
      fields: [
        { k: 'property_tax', label: 'Property tax paid till', ph: '2026-27' },
        {
          k: 'mutation',
          label: 'Mutation done?',
          type: 'select',
          ph: 'Select answer',
          options: ['Yes', 'No', 'Not sure'],
          info: 'Mutation puts the property in the current owner name in the revenue records.'
        },
        {
          k: 'maintenance',
          label: 'Society maintenance',
          ph: '₹3,200 a month, paid by Anil'
        },
        {
          k: 'tenant',
          label: 'Tenant or caretaker',
          type: 'textarea',
          ph: 'Name, phone, rent, agreement date, who collects',
          span: 3
        }
      ]
    },
    { kind: 'custom' }
  ]
};

export const loans = {
  id: 'loans',
  title: 'Loans and credit cards',
  lead: 'Add each loan and credit card. Note any insurance on the loan.',
  blocks: [
    { kind: 'list', key: 'loans' },
    {
      kind: 'grid',
      cols: 2,
      fields: [
        { k: 'outflow', label: 'Total monthly outflow', ph: 'EMIs plus regular bills' },
        {
          k: 'credit_cards',
          label: 'Credit cards',
          ph: 'Bank, last 4 digits, where kept'
        },
        {
          k: 'loan_notes',
          label: 'Other loan notes',
          type: 'textarea',
          ph: 'Loan against property or gold, documents held by the lender',
          span: 2
        }
      ]
    },
    { kind: 'custom' }
  ]
};

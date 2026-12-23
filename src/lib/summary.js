/**
 * Build the first page from the form.
 *
 * A part is one of:
 *   { t: "plain text" }
 *   { s: "bold text" }
 *   { v: "a value from the form" }   empty text prints as a dotted line
 *
 * The builder is pure. Tests pass a fixed date.
 */

function trimmed(value) {
  return typeof value === 'string' ? value.trim() : '';
}

const text = (t) => ({ t });
const strong = (s) => ({ s });
const value = (v) => ({ v: trimmed(v) });

function firstRow(rows, keys) {
  const row = (rows || []).find(
    (item) => item && keys.some((key) => trimmed(item[key]))
  );
  if (!row) return '';
  return keys
    .map((key) => trimmed(row[key]))
    .filter(Boolean)
    .join(', ');
}

function firstPension(rows) {
  const row = (rows || []).find((item) => item && trimmed(item.idno));
  if (!row) return '';
  return [row.person, row.idno, row.bank]
    .map(trimmed)
    .filter(Boolean)
    .join(' · ');
}

function formatDate(date) {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);
}

import { effectiveMode } from './copy.js';

function buildTitle(get) {
  const names = [get('father_name'), get('mother_name')].filter(Boolean);
  return names.length ? names.join(' & ') : 'Emergency information';
}

function buildMeta(get, today, mode) {
  const preparedBy = mode === 'self' ? get('father_name') : get('prepared_by');
  return [
    text('For family, doctors and anyone who needs to help. Prepared by '),
    value(preparedBy),
    text('. Updated '),
    text(today)
  ];
}

function buildPersonBlock(title, keyPrefix, get) {
  return {
    title: get(`${keyPrefix}_name`) || title,
    lines: [
      [
        text('Born '),
        value(get(`${keyPrefix}_dob`)),
        text(' · Blood group '),
        value(get(`${keyPrefix}_blood`))
      ],
      [text('Conditions: '), value(get(`${keyPrefix}_conditions`))],
      [text('Allergies: '), value(get(`${keyPrefix}_allergies`))]
    ]
  };
}

function buildBlocks(get, contact, pension, mode) {
  const firstTitle = mode === 'self' ? 'You' : 'Person 1';
  return [
    {
      title: 'In an emergency',
      lines: [
        [
          text('Call '),
          strong('108'),
          text(' for an ambulance. Then call '),
          value(contact),
          text('. Go to '),
          value(get('hospital')),
          text('. Show the health insurance card.')
        ]
      ]
    },
    {
      title: 'Medical cover',
      lines: [
        [value(get('insurer')), text(' · Policy '), value(get('health_policy'))],
        [text('TPA helpline '), value(get('tpa'))]
      ]
    },
    buildPersonBlock(firstTitle, 'father', get),
    buildPersonBlock('Person 2', 'mother', get),
    {
      title: 'Main contact',
      lines: [
        [value(get('child_name')), text(' · '), value(get('child_city'))],
        [value(get('child_phone')), text(' · best time '), value(get('child_besttime'))]
      ]
    },
    {
      title: 'Money',
      lines: [
        [text('Bills paid from '), value(get('bill_bank'))],
        [text('Pension '), value(pension), text(' · life certificate in '), value(get('lifecert'))]
      ]
    },
    {
      title: 'Papers',
      lines: [
        [text('Originals kept at '), value(get('docs_at'))],
        [text('Will at '), value(get('will_at')), text(' · executor '), value(get('executor'))]
      ]
    },
    {
      title: 'This file',
      lines: [
        [text('Kept at '), value(get('file_at'))],
        [text('Digital copy '), value(get('file_digital'))]
      ]
    }
  ];
}

function buildActions(get, contact) {
  return [
    [text('Call '), strong('108'), text(" for an ambulance. Say the full address and the person's age.")],
    [text('Call '), value(contact), text('. Ask them to come to the house or the hospital.')],
    [
      text('Take the health insurance card from '),
      value(get('health_card_at')),
      text('. Add the medicine list and this file.')
    ],
    [text('Go to '), value(get('hospital')), text('. Show the insurance card at the desk.')],
    [text('Call '), value(get('child_name')), text(' on WhatsApp: '), value(get('child_phone')), text('.')]
  ];
}

export function buildSummary(form, lists, options = {}) {
  const safeForm = form && typeof form === 'object' ? form : {};
  const safeLists = lists && typeof lists === 'object' ? lists : {};
  const get = (key) => trimmed(safeForm[key]);
  const today = formatDate(options.today || new Date());
  const mode = effectiveMode(options.mode);
  const contact = firstRow(safeLists.contacts, ['name', 'relation', 'phone']);
  const pension = firstPension(safeLists.pensions);

  return {
    title: buildTitle(get),
    today,
    meta: buildMeta(get, today, mode),
    blocks: buildBlocks(get, contact, pension, mode),
    actions: buildActions(get, contact),
    fineprint:
      'This file does not contain passwords, PINs or OTPs. Keep printed copies in a safe place. Review it once a year.'
  };
}

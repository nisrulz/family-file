/** Yearly review, and a place for anything else. */

export const review = {
  id: 'review',
  title: 'Yearly review',
  lead:
    'Do this once a year, for example near Diwali or before your India trip. Tick each item and write the date.',
  keepEmpty: true,
  blocks: [
    { kind: 'list', key: 'review' },
    {
      kind: 'note',
      icon: 'info',
      text:
        'After the review, print a fresh copy and replace the old one. Tell the two people who keep a copy.'
    }
  ]
};

export const other = {
  id: 'other',
  title: 'Anything else',
  lead:
    'Every family is different. Use this page for details that do not fit the sections above. Nothing is too small.',
  blocks: [
    {
      kind: 'grid',
      cols: 2,
      fields: [
        {
          k: 'other_story',
          label: 'Anything a stranger should know',
          type: 'textarea',
          ph: 'A family custom, a daily habit, a person to avoid, a promise to keep',
          span: 2
        },
        {
          k: 'other_money',
          label: 'Money or property that is not in a standard account',
          type: 'textarea',
          ph: 'A loan to a friend, a family trust, a share in a business, gold with a relative',
          span: 2
        },
        {
          k: 'other_people',
          label: 'People who matter, and why',
          type: 'textarea',
          ph: 'A trusted neighbour, an estranged relative, a caretaker, a priest',
          span: 2
        }
      ]
    },
    { kind: 'list', key: 'extra' },
    {
      kind: 'note',
      icon: 'plus',
      text:
        'Each entry has a name, the details, and the place where the papers are kept.'
    }
  ]
};

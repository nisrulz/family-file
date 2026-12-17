import { afterEach, describe, expect, it } from 'vitest';
import { createApp, nextTick, reactive } from 'vue';
import FieldControl from '../../src/components/FieldControl.vue';
import ListBlock from '../../src/components/ListBlock.vue';
import CustomRows from '../../src/components/CustomRows.vue';
import SectionCard from '../../src/components/SectionCard.vue';
import StepCard from '../../src/components/StepCard.vue';
import BrandMark from '../../src/components/BrandMark.vue';
import { LISTS } from '../../src/data/lists.js';

const mounted = [];

function mount(component, props = {}) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const app = createApp(component, props);
  app.mount(container);
  const wrapper = {
    container,
    unmount() {
      app.unmount();
      container.remove();
    }
  };
  mounted.push(wrapper);
  return wrapper;
}

afterEach(() => {
  while (mounted.length) mounted.pop().unmount();
});

function find(wrapper, selector) {
  return wrapper.container.querySelector(selector);
}

function findAll(wrapper, selector) {
  return [...wrapper.container.querySelectorAll(selector)];
}

async function click(element) {
  element.click();
  await nextTick();
}

async function setValue(element, value) {
  element.value = value;
  element.dispatchEvent(new Event('input', { bubbles: true }));
  await nextTick();
}

describe('BrandMark', () => {
  it('shows only the tinted logo mark and project name', () => {
    const wrapper = mount(BrandMark);
    expect(find(wrapper, '.brand-mark-logo')).toBeTruthy();
    expect(find(wrapper, '.brand-mark-name').textContent).toBe('Family File');
    expect(find(wrapper, 'img')).toBeNull();
    expect(wrapper.container.firstElementChild.children).toHaveLength(2);
  });

  it('supports a large welcome size', () => {
    const wrapper = mount(BrandMark, { size: 'lg' });
    expect(wrapper.container.firstElementChild.classList.contains('brand-mark--lg')).toBe(true);
  });

  it('acts as a home button when clickable', async () => {
    let selected = 0;
    const wrapper = mount(BrandMark, {
      clickable: true,
      onSelect: () => {
        selected += 1;
      }
    });
    const root = wrapper.container.firstElementChild;
    expect(root.tagName).toBe('BUTTON');
    await click(root);
    expect(selected).toBe(1);
  });
});

describe('FieldControl', () => {
  const field = {
    k: 'father_name',
    label: 'Full name',
    ph: 'Ramesh Kumar',
    info: 'Use the name on Aadhaar.',
    type: 'text'
  };

  it('shows the label, the hint and a tooltip', () => {
    const wrapper = mount(FieldControl, { field, modelValue: '' });
    expect(find(wrapper, '.lbl').textContent).toBe('Full name');
    expect(find(wrapper, 'input').getAttribute('placeholder')).toBe('Ramesh Kumar');
    expect(find(wrapper, '.tip-btn')).toBeTruthy();
    expect(find(wrapper, '.tip-pop').textContent).toContain('Aadhaar');
  });

  it('emits the typed value', async () => {
    let value = '';
    const wrapper = mount(FieldControl, {
      field,
      modelValue: '',
      'onUpdate:modelValue': (next) => {
        value = next;
      }
    });
    await setValue(find(wrapper, 'input'), 'Ramesh');
    expect(value).toBe('Ramesh');
  });

  it('renders a select with a placeholder choice', () => {
    const selectField = {
      k: 'blood',
      label: 'Blood group',
      ph: 'Select blood group',
      type: 'select',
      options: ['A+', 'B+']
    };
    const wrapper = mount(FieldControl, { field: selectField, modelValue: '' });
    expect(find(wrapper, 'select')).toBeTruthy();
    const options = findAll(wrapper, 'option');
    expect(options).toHaveLength(3);
    expect(options[0].textContent.trim()).toBe('Select blood group');
  });

  it('renders a textarea for long answers', () => {
    const longField = {
      k: 'notes',
      label: 'Notes',
      ph: 'Anything else',
      type: 'textarea'
    };
    const wrapper = mount(FieldControl, { field: longField, modelValue: '' });
    expect(find(wrapper, 'textarea')).toBeTruthy();
  });
});

describe('ListBlock', () => {
  const def = LISTS.meds;

  it('adds and removes a row', async () => {
    const rows = reactive([]);
    const wrapper = mount(ListBlock, { listKey: 'meds', def, rows });
    await click(find(wrapper, '.add'));
    expect(rows).toHaveLength(1);

    await click(find(wrapper, '.row-del'));
    expect(rows).toHaveLength(0);
  });

  it('renders one placeholder for each column', () => {
    const wrapper = mount(ListBlock, { listKey: 'meds', def, rows: [] });
    expect(find(wrapper, '.row-head').textContent).toContain('Medicine');
    expect(find(wrapper, '.row-head').textContent).toContain('When');
  });
});

describe('CustomRows', () => {
  it('adds a label and a value', async () => {
    const rows = [];
    const wrapper = mount(CustomRows, { rows });
    await click(find(wrapper, '.custom-add'));
    expect(rows).toEqual([{ label: '', value: '' }]);
  });
});

describe('StepCard', () => {
  const step = {
    kind: 'form',
    id: 'test-1',
    chapterTitle: 'The basics',
    title: 'Person 1',
    lead: '',
    blocks: [],
    slice: null,
    person: 1,
    part: 1
  };

  it('uses the entered name instead of Person 1', () => {
    const model = { form: { father_name: 'Ramesh Kumar' }, lists: {}, custom: {} };
    const wrapper = mount(StepCard, { step, model });
    expect(find(wrapper, 'h1').textContent).toBe('Ramesh Kumar');
  });

  it('falls back to Person 1 before a name is entered', () => {
    const model = { form: { father_name: '' }, lists: {}, custom: {} };
    const wrapper = mount(StepCard, { step, model });
    expect(find(wrapper, 'h1').textContent).toBe('Person 1');
  });
});

describe('SectionCard', () => {
  const section = {
    id: 'test',
    title: 'Test section',
    blocks: [
      { kind: 'grid', cols: 2, fields: [{ k: 'thing', label: 'Thing', ph: 'Write it' }] },
      { kind: 'custom' }
    ]
  };

  it('edits the shared state through v-model', async () => {
    const model = { form: { thing: '' }, lists: {}, custom: { test: [] } };
    const wrapper = mount(SectionCard, { section, model, number: '01' });
    await setValue(find(wrapper, 'input'), 'Hello');
    expect(model.form.thing).toBe('Hello');
  });

  it('shows the section number and title for print', () => {
    const model = { form: { thing: '' }, lists: {}, custom: { test: [] } };
    const wrapper = mount(SectionCard, { section, model, number: '01' });
    expect(find(wrapper, 'h2').textContent).toContain('01');
    expect(find(wrapper, 'h2').textContent).toContain('Test section');
  });
});

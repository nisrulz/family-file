<template>
<template v-for="(block, index) in blocks" :key="index">
  <div
    v-if="block.kind === 'grid'"
    class="grid"
    :style="{ '--cols': String(block.cols || 2) }"
  >
    <FieldControl
      v-for="field in block.fields"
      :key="field.k"
      :field="field"
      :id-prefix="idPrefix"
      v-model="model.form[field.k]"
    />
  </div>

  <div v-else-if="block.kind === 'panes'" class="panes">
    <fieldset v-for="pane in block.panes" :key="pane.title" class="pane">
      <legend>{{ pane.title }}</legend>
      <div class="grid" :style="{ '--cols': String(pane.cols || 2) }">
        <FieldControl
          v-for="field in pane.fields"
          :key="field.k"
          :field="field"
          :span="pane.cols || 2"
          :id-prefix="idPrefix"
          v-model="model.form[field.k]"
        />
      </div>
    </fieldset>
  </div>

  <ListBlock
    v-else-if="block.kind === 'list'"
    :list-key="block.key"
    :def="lists[block.key]"
    :rows="model.lists[block.key]"
    :slice="slice && slice.listKey === block.key ? slice : null"
    :hide-title="!showListTitles"
  />

  <h3 v-else-if="block.kind === 'heading'" class="list-title">{{ block.text }}</h3>

  <div v-else-if="block.kind === 'note'" class="note">
    <span class="ico">
      <span class="icon" :class="'icon-' + noteIcon(block.icon)" aria-hidden="true"></span>
    </span>
    <div>{{ block.text }}</div>
  </div>

  <CustomRows
    v-else-if="block.kind === 'custom'"
    :rows="model.custom[sectionId]"
  />
</template>
</template>

<script>
/**
 * Render schema blocks. Used by the wizard page and by the print sheet.
 * The component does not own state. It writes to the shared model.
 */
import FieldControl from './FieldControl.vue';
import ListBlock from './ListBlock.vue';
import CustomRows from './CustomRows.vue';
import { LISTS } from '../data/lists.js';

const NOTE_ICONS = new Set(['info', 'wallet', 'scale', 'warning', 'plus']);

function noteIconName(icon) {
  return NOTE_ICONS.has(icon) ? icon : 'info';
}

export default {
  name: 'BlocksRenderer',
  components: { FieldControl, ListBlock, CustomRows },
  props: {
    blocks: { type: Array, required: true },
    model: { type: Object, required: true },
    sectionId: { type: String, required: true },
    slice: { type: Object, default: null },
    showListTitles: { type: Boolean, default: true },
    idPrefix: { type: String, default: '' }
  },
  computed: {
    lists() {
      return LISTS;
    }
  },
  methods: {
    noteIcon: noteIconName
  },
};
</script>

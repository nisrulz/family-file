<template>
<div class="list-block" :data-list="listKey">
  <h3 v-if="!hideTitle" class="list-title">{{ def.title }}</h3>
  <p v-if="def.lead" class="lead list-lead">{{ def.lead }}</p>

  <div v-if="showHead" class="row-head no-print" :style="{ gridTemplateColumns: def.tpl }">
    <span v-for="column in def.columns" :key="column.k" class="col-label">
      <span>{{ column.label }}</span>
      <InfoTip v-if="column.info" :text="column.info" />
    </span>
  </div>

  <div class="rows">
    <div
      v-for="(row, index) in visibleRows"
      :key="index"
      class="row"
      :class="{ 'is-empty': isEmpty(row) }"
      :style="{ gridTemplateColumns: def.tpl }"
    >
      <template v-for="column in def.columns" :key="column.k">
        <div v-if="column.fixed" class="cell cell-fixed">
          <span class="cell-static">{{ row[column.k] }}</span>
        </div>

        <label v-else-if="column.type === 'checkbox'" class="cell cell-check">
          <input type="checkbox" v-model="row[column.k]" :aria-label="column.label" />
        </label>

        <div v-else class="cell">
          <i class="pl">{{ column.label }}</i>
          <textarea
            v-if="column.type === 'textarea'"
            v-model="row[column.k]"
            rows="1"
            :aria-label="column.label"
            :placeholder="column.ph"
          ></textarea>
          <input
            v-else
            v-model="row[column.k]"
            :type="column.type || 'text'"
            :aria-label="column.label"
            :placeholder="column.ph"
          />
        </div>
      </template>

      <button
        v-if="canRemove"
        class="row-del no-print"
        type="button"
        aria-label="Remove row"
        @click="remove(row)"
      ><span class="icon icon-x" aria-hidden="true"></span></button>
    </div>
  </div>

  <button
    v-if="canAdd"
    class="add no-print"
    type="button"
    :disabled="atRowLimit"
    @click="add"
  >
    <span class="icon icon-plus" aria-hidden="true"></span>
    {{ def.add || 'Add row' }}
  </button>
</div>
</template>

<script>
/** A repeatable table, driven by a list definition. */
import InfoTip from './InfoTip.vue';
import { MAX_LIST_ROWS, blankRow } from '../lib/storage.js';
import { rowHasData } from '../lib/progress.js';

export default {
  name: 'ListBlock',
  components: { InfoTip },
  props: {
    listKey: { type: String, required: true },
    def: { type: Object, required: true },
    rows: { type: Array, required: true },
    slice: { type: Object, default: null },
    hideTitle: { type: Boolean, default: false }
  },
  computed: {
    showHead() {
      return this.def.columns.length > 1;
    },
    visibleRows() {
      if (!this.slice) return this.rows;
      return this.rows.slice(this.slice.start, this.slice.end);
    },
    canAdd() {
      return !this.def.noAdd && !this.slice;
    },
    canRemove() {
      return !this.def.noRemove && !this.slice;
    },
    atRowLimit() {
      return this.rows.length >= MAX_LIST_ROWS;
    }
  },
  methods: {
    add() {
      if (this.atRowLimit) return;
      this.rows.push(blankRow(this.def));
    },
    remove(row) {
      const index = this.rows.indexOf(row);
      if (index >= 0) this.rows.splice(index, 1);
    },
    isEmpty(row) {
      return !rowHasData(row, this.def.columns);
    }
  },
};
</script>

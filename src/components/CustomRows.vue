<template>
<div class="custom" :class="{ 'is-empty': isEmpty }">
  <div class="custom-head">
    <h3>Anything else in this section</h3>
    <p>For details that do not fit the boxes above. Add your own name and value.</p>
  </div>

  <div
    v-for="(row, index) in rows"
    :key="index"
    class="custom-row"
    :class="{ 'is-empty': !row.label && !row.value }"
  >
    <input v-model="row.label" :aria-label="'Your label, row ' + (index + 1)" placeholder="What is it? For example: family trust" />
    <textarea v-model="row.value" rows="1" :aria-label="'Your detail, row ' + (index + 1)" placeholder="What to know"></textarea>
    <button class="custom-del no-print" type="button" aria-label="Remove entry" @click="remove(index)">
      <span class="icon icon-x" aria-hidden="true"></span>
    </button>
  </div>

  <button class="custom-add no-print" type="button" :disabled="atRowLimit" @click="add">
    <span class="icon icon-plus" aria-hidden="true"></span>
    Add your own detail
  </button>
</div>
</template>

<script>
/** "Anything else in this section": your own label and value pairs. */
import { MAX_CUSTOM_ROWS } from '../lib/storage.js';

export default {
  name: 'CustomRows',
  props: {
    rows: { type: Array, required: true }
  },
  computed: {
    isEmpty() {
      return !this.rows.some((row) => row.label || row.value);
    },
    atRowLimit() {
      return this.rows.length >= MAX_CUSTOM_ROWS;
    }
  },
  methods: {
    add() {
      if (this.atRowLimit) return;
      this.rows.push({ label: '', value: '' });
    },
    remove(index) {
      this.rows.splice(index, 1);
    }
  },
};
</script>

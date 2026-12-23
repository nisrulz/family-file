<template>
<section class="card" :class="{ 'is-empty': isEmpty }" :id="section.id">
  <div class="card-head">
    <h2><span class="num">{{ number }}</span>{{ section.title }}</h2>
  </div>

  <div class="card-body">
    <p v-if="section.lead" class="lead">{{ section.lead }}</p>
    <BlocksRenderer
      :blocks="section.blocks"
      :model="model"
      :section-id="section.id"
      :lists="lists"
      id-prefix="print-"
    />
  </div>
</section>
</template>

<script>
/**
 * A full section. Used by the print sheet, not by the wizard.
 * The print stylesheet hides empty sections unless print-all is on.
 */
import BlocksRenderer from './BlocksRenderer.vue';
import { LISTS } from '../data/lists.js';
import { sectionHasData } from '../lib/progress.js';

export default {
  name: 'SectionCard',
  components: { BlocksRenderer },
  props: {
    section: { type: Object, required: true },
    model: { type: Object, required: true },
    number: { type: String, default: '' },
    lists: { type: Object, default: () => LISTS }
  },
  computed: {
    isEmpty() {
      return !sectionHasData(this.section, this.model, this.lists);
    }
  },
};
</script>

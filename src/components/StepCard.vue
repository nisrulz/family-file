<template>
<section class="wiz-card" :id="'step-' + step.id" :data-step="step.id">
  <header class="wiz-page-head">
    <div class="wiz-head-line">
      <p class="wiz-kicker">{{ step.chapterTitle }}</p>
      <p v-if="showMode" class="wiz-mode">
        Filling for: <strong>{{ answerLabel }}</strong>
        <button class="mode-change" type="button" @click="$emit('change-mode')">Change</button>
      </p>
    </div>
    <h1 tabindex="-1">{{ displayTitle }}</h1>
    <p v-if="step.lead" class="wiz-lead">{{ step.lead }}</p>
  </header>

  <div ref="body" class="wiz-body">
    <BlocksRenderer
      :blocks="step.blocks"
      :model="model"
      :section-id="step.sectionId"
      :slice="step.slice"
      :show-list-titles="false"
      :lists="lists"
    />
  </div>
</section>
</template>

<script>
/** One wizard page: a small part of one section, sized to fit the screen. */
import BlocksRenderer from './BlocksRenderer.vue';
import { LISTS } from '../data/lists.js';
import { modeAnswer } from '../lib/copy.js';

export default {
  name: 'StepCard',
  components: { BlocksRenderer },
  props: {
    step: { type: Object, required: true },
    model: { type: Object, required: true },
    mode: { type: String, default: '' },
    lists: { type: Object, default: () => LISTS }
  },
  emits: ['change-mode'],
  computed: {
    displayTitle() {
      if (!this.step.person) return this.step.title;
      const key = this.step.person === 1 ? 'father_name' : 'mother_name';
      const name = String(this.model.form[key] || '').trim();
      return name || this.step.title;
    },
    showMode() {
      return this.step.id === 'basics-1';
    },
    answerLabel() {
      return modeAnswer(this.mode);
    }
  },
  watch: {
    'step.id': {
      handler() {
        this.$nextTick(() => {
          if (this.$refs.body) this.$refs.body.scrollTop = 0;
        });
      }
    }
  },
};
</script>

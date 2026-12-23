<template>
<footer class="wiz-nav no-print" id="wizard-nav">
  <button
    class="btn big ghost"
    type="button"
    :disabled="!canBack"
    aria-keyshortcuts="Alt+B"
    @click="$emit('back')"
  >
    <span class="icon icon-arrow-left" aria-hidden="true"></span>
    Back
  </button>

  <div class="wiz-chapter">
    <span>{{ chapterLabel }}</span>
    <div class="wiz-bar" role="progressbar" :aria-valuenow="percent" aria-valuemin="0" aria-valuemax="100">
      <i :style="{ transform: 'scaleX(' + percent / 100 + ')' }"></i>
    </div>
  </div>

  <div class="wiz-nav-actions">
    <span class="wiz-save" :class="status" role="status" aria-live="polite">{{ statusLabel }}</span>
    <button
      class="btn big primary"
      type="button"
      :disabled="nextDisabled"
      :aria-label="nextLabel"
      aria-keyshortcuts="Alt+N Control+Enter Meta+Enter"
      @click="$emit('next')"
    >
      <span class="nav-long">{{ nextLabel }}</span>
      <span v-if="shortLabel !== nextLabel" class="nav-short">{{ shortLabel }}</span>
      <span class="icon" :class="'icon-' + nextIcon" aria-hidden="true"></span>
    </button>
  </div>
</footer>
</template>

<script>
/** Back, chapter progress and primary action in the fixed bottom bar. */
export default {
  name: 'WizardNav',
  props: {
    mode: { type: String, default: 'form' },
    canBack: { type: Boolean, default: true },
    chapterLabel: { type: String, default: '' },
    percent: { type: Number, default: 0 },
    status: { type: String, default: 'saved' },
    nextDisabled: { type: Boolean, default: false }
  },
  emits: ['back', 'next'],
  computed: {
    nextLabel() {
      if (this.mode === 'welcome') return 'Start';
      if (this.mode === 'who') return 'Continue';
      if (this.mode === 'review') return 'Print / Save PDF';
      return 'Next';
    },
    shortLabel() {
      return this.mode === 'review' ? 'Print' : this.nextLabel;
    },
    nextIcon() {
      return this.mode === 'review' ? 'printer' : 'arrow-right';
    },
    statusLabel() {
      if (this.status === 'saving') return 'Saving';
      if (this.status === 'error') return 'Not saved';
      return 'Saved';
    }
  },
};
</script>

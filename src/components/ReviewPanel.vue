<template>
<section class="wiz-card wiz-review" id="step-review">
  <p class="wiz-kicker">Finish</p>
  <h1 tabindex="-1">You are ready to print</h1>
  <p class="wiz-lead">
    Print the file now, or come back later. Your answers stay in this browser
    until you delete them.
  </p>

  <div class="review-stat">
    <strong>{{ percent }}%</strong>
    <span>{{ answered }} details filled</span>
  </div>

  <div class="review-actions">
    <button class="btn ghost" type="button" @click="$emit('export')"><span class="icon icon-download" aria-hidden="true"></span> Export a backup</button>
  </div>

  <div class="welcome-note">
    <strong>Empty chapters are left out.</strong>
    In the print dialog, choose <b>Save as PDF</b> and turn on
    <b>Background graphics</b>.
  </div>

  <p class="welcome-time">Use Back to check or change any answer.</p>
</section>
</template>

<script>
/** Last screen: print, export, or go back. */
export default {
  name: 'ReviewPanel',
  props: {
    percent: { type: Number, default: 0 },
    answered: { type: Number, default: 0 }
  },
  emits: ['export'],
};
</script>

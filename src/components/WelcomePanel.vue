<template>
<section class="wiz-card wiz-welcome" id="step-welcome">
  <p class="wiz-kicker">Start here</p>
  <h1 class="welcome-brand" tabindex="-1"><BrandMark size="lg" /></h1>
  <p class="wiz-byline">Everything your family needs to know, in one place.</p>
  <p class="wiz-lead">
    This page collects the details a family needs when something happens.
    Fill what you know. Skip what you do not know. You can come back later.
  </p>

  <ul class="welcome-list">
    <li><span class="welcome-num"><span class="icon icon-heart" aria-hidden="true"></span></span> Health, medicines and doctors</li>
    <li><span class="welcome-num"><span class="icon icon-file-text" aria-hidden="true"></span></span> Papers, money and insurance</li>
    <li><span class="welcome-num"><span class="icon icon-users" aria-hidden="true"></span></span> People to call, and your wishes</li>
  </ul>

  <div class="welcome-note">
    <strong>Private by design.</strong>
    Your answers stay in this browser. There is no account and no server.
    Print a copy when you are ready.
  </div>

  <p class="welcome-time">It takes about 20 minutes. Your answers save as you go.</p>

  <div class="welcome-actions">
    <button class="btn ghost" type="button" @click="$emit('examples')">
      <span class="icon icon-file-text" aria-hidden="true"></span>
      Examples
    </button>
    <button class="btn ghost" type="button" @click="$emit('import')">
      <span class="icon icon-upload" aria-hidden="true"></span>
      Import a backup
    </button>
  </div>
</section>
</template>

<script>
/** First screen. Explains the file in plain words. */
import BrandMark from './BrandMark.vue';

export default {
  name: 'WelcomePanel',
  components: { BrandMark },
  emits: ['examples', 'import'],
};
</script>

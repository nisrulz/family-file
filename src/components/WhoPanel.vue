<template>
<section class="wiz-card wiz-who" id="step-who">
  <header class="wiz-page-head">
    <p class="wiz-kicker">Start</p>
    <h1 tabindex="-1">Who are these details for?</h1>
    <p class="wiz-lead">
      This changes how the questions are worded. You can change it later in Settings.
    </p>
  </header>

  <div class="wiz-body">
    <div class="who-choices" role="radiogroup" aria-label="Who are these details for?">
      <label
        v-for="choice in choices"
        :key="choice.value"
        class="who-card"
        :class="{ 'is-selected': mode === choice.value }"
      >
        <input
          class="who-radio"
          type="radio"
          name="file-mode"
          :value="choice.value"
          :checked="mode === choice.value"
          @change="$emit('select', choice.value)"
        />
        <span class="who-icon">
          <span class="icon" :class="'icon-' + choice.icon" aria-hidden="true"></span>
        </span>
        <span class="who-text">
          <strong>{{ choice.title }}</strong>
          <span>{{ choice.description }}</span>
        </span>
        <span class="who-check" aria-hidden="true">
          <span class="icon icon-check"></span>
        </span>
      </label>
    </div>
  </div>
</section>
</template>

<script>
/** Second page: choose whether the file is about the filler or someone else. */
const CHOICES = [
  {
    value: 'self',
    icon: 'user',
    title: 'Myself',
    description: 'I am filling in my own details.'
  },
  {
    value: 'other',
    icon: 'users',
    title: 'Someone else',
    description: 'I am filling in details for a parent, spouse or relative.'
  }
];

export default {
  name: 'WhoPanel',
  props: {
    mode: { type: String, default: '' }
  },
  emits: ['select'],
  data() {
    return { choices: CHOICES };
  }
};
</script>

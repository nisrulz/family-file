<template>
<div v-if="open" class="menu no-print" @click.self="$emit('close')">
  <div class="menu-panel examples-panel" id="example-library" role="dialog" aria-modal="true" aria-labelledby="examples-title">
    <div class="menu-head">
      <div>
        <h2 id="examples-title">Example library</h2>
        <p class="menu-sub">Load a sample file or start fresh. Your preferences stay.</p>
      </div>
      <button class="btn ghost" type="button" @click="$emit('close')">Close</button>
    </div>

    <div class="examples-body">
      <article
        v-for="example in examples"
        :key="example.id"
        class="example-card"
        :class="{ 'is-reset': example.reset }"
        :aria-labelledby="'example-' + example.id"
      >
        <div class="example-text">
          <h3 :id="'example-' + example.id">{{ example.title }}</h3>
          <p>{{ example.description }}</p>
        </div>
        <button
          class="btn"
          :class="{ primary: example.primary }"
          type="button"
          :aria-label="example.reset ? 'Start fresh with a blank file' : 'Load example: ' + example.title"
          @click="$emit('load', example)"
        >
          <span class="icon" :class="example.reset ? 'icon-trash' : 'icon-file-text'" aria-hidden="true"></span>
          {{ example.reset ? 'Start fresh' : 'Load example' }}
        </button>
      </article>
    </div>
  </div>
</div>
</template>

<script>
/** Example library popup: blank reset and sample files. */
export default {
  name: 'ExampleLibrary',
  props: {
    open: { type: Boolean, default: false },
    examples: { type: Array, required: true }
  },
  emits: ['close', 'load'],
};
</script>

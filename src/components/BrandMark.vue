<template>
<component
  :is="clickable ? 'button' : 'span'"
  class="brand-mark"
  :class="'brand-mark--' + size"
  :type="clickable ? 'button' : null"
  :aria-label="clickable ? name + ', go to start page' : null"
  @click="select"
>
  <span class="brand-mark-logo" aria-hidden="true"></span>
  <strong class="brand-mark-name">{{ name }}</strong>
</component>
</template>

<script>
/** Tinted logo mark plus the project name. */
export default {
  name: 'BrandMark',
  props: {
    name: { type: String, default: 'Family File' },
    size: { type: String, default: 'md' },
    clickable: { type: Boolean, default: false }
  },
  emits: ['select'],
  methods: {
    select() {
      if (this.clickable) this.$emit('select');
    }
  },
};
</script>

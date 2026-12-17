<template>
<span class="tip" :class="{ 'is-open': open }">
  <button
    type="button"
    class="tip-btn"
    :aria-label="'More information: ' + text"
    :aria-expanded="String(open)"
    @click.stop="toggle"
    @blur="open = false"
  ><span class="icon icon-info" aria-hidden="true"></span></button>
  <span class="tip-pop" role="tooltip">{{ text }}</span>
</span>
</template>

<script>
/** A small "i" button with a tooltip. Works on hover and on keyboard focus. */
export default {
  name: 'InfoTip',
  props: {
    text: { type: String, required: true }
  },
  data() {
    return { open: false };
  },
  methods: {
    toggle() {
      this.open = !this.open;
    }
  },
};
</script>

<template>
<span>
  <template v-for="(part, index) in parts" :key="index">
    <b v-if="part.s">{{ part.s }}</b>
    <span v-else-if="'v' in part" class="fill" :class="{ blank: !part.v }">{{ part.v }}</span>
    <template v-else>{{ part.t }}</template>
  </template>
</span>
</template>

<script>
/** Render a line made of text, bold text and form values. */
export default {
  name: 'RichLine',
  props: {
    parts: { type: Array, required: true }
  },
};
</script>

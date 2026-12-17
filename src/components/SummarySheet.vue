<template>
<section class="card summary" id="summary">
  <div class="print-head">
    <b>Confidential · Family File</b>
    <span>Updated {{ summary.today }}</span>
  </div>

  <header class="sum-head">
    <p class="eyebrow">Emergency information</p>
    <h1>{{ summary.title }}</h1>
    <p class="sum-meta"><RichLine :parts="summary.meta" /></p>
  </header>

  <div class="sum-grid">
    <div v-for="block in summary.blocks" :key="block.title" class="blk">
      <h3>{{ block.title }}</h3>
      <p v-for="(line, index) in block.lines" :key="index">
        <RichLine :parts="line" />
      </p>
    </div>
  </div>

  <div class="first">
    <h3>If something happens, do this first</h3>
    <ol>
      <li v-for="(action, index) in summary.actions" :key="index">
        <RichLine :parts="action" />
      </li>
    </ol>
  </div>

  <p class="fineprint">{{ summary.fineprint }}</p>
</section>
</template>

<script>
/** Page 1: the short version that a stranger can use. */
import RichLine from './RichLine.vue';

export default {
  name: 'SummarySheet',
  components: { RichLine },
  props: {
    summary: { type: Object, required: true }
  },
};
</script>

<template>
<div v-if="open" class="menu no-print" @click.self="$emit('close')">
  <div class="menu-panel" id="chapter-menu" role="dialog" aria-modal="true" aria-labelledby="menu-title">
    <div class="menu-head">
      <div>
        <h2 id="menu-title">Content map</h2>
        <p class="menu-sub">{{ overall.done }} of {{ overall.total }} details filled</p>
      </div>
      <button class="btn ghost" type="button" @click="$emit('close')">Close</button>
    </div>

    <div class="menu-list">
      <section class="map-overview" aria-label="Readiness milestones">
        <div class="map-progress">
          <div class="map-progress-head">
            <span>Overall progress</span>
            <strong>{{ overall.percent }}%</strong>
          </div>
          <div class="wiz-bar" role="progressbar" :aria-valuenow="overall.percent" aria-valuemin="0" aria-valuemax="100">
            <i :style="{ transform: 'scaleX(' + overall.percent / 100 + ')' }"></i>
          </div>
        </div>

        <ul class="milestones">
          <li
            v-for="milestone in achievements"
            :key="milestone.id"
            class="milestone"
            :class="{ 'is-done': milestone.done }"
          >
            <span class="milestone-mark" aria-hidden="true">
              <span v-if="milestone.done" class="icon icon-check"></span>
            </span>
            <span class="milestone-text">
              <strong>{{ milestone.title }}</strong>
              <small>{{ milestone.description }}</small>
            </span>
            <span class="milestone-state">{{ milestone.done ? 'Done' : 'To do' }}</span>
          </li>
        </ul>
      </section>

      <h3 class="map-heading">Chapters</h3>
      <div class="map-chapters">
        <button
          v-for="chapter in chapters"
          :key="chapter.id"
          class="menu-item"
          type="button"
          :aria-current="chapter.id === currentId ? 'true' : null"
          @click="$emit('jump', chapter.index)"
        >
          <span class="menu-num">
            <span v-if="chapter.icon" class="icon" :class="'icon-' + chapter.icon" aria-hidden="true"></span>
            <template v-else>{{ chapter.num }}</template>
          </span>
          <span class="menu-name">{{ chapter.label }}</span>
          <span v-if="chapter.progress" class="menu-meta">
            <span class="menu-count">{{ chapter.progress.percent }}% · {{ chapter.status }}</span>
            <span class="menu-bar" aria-hidden="true">
              <i :style="{ transform: 'scaleX(' + chapter.progress.percent / 100 + ')' }"></i>
            </span>
          </span>
          <span v-else class="menu-count">{{ chapter.steps }} {{ chapter.steps === 1 ? 'page' : 'pages' }}</span>
        </button>
      </div>
    </div>
  </div>
</div>
</template>

<script>
/** Content map popup: chapter progress, milestones and chapter links. */
export default {
  name: 'ChapterMenu',
  props: {
    open: { type: Boolean, default: false },
    chapters: { type: Array, required: true },
    achievements: { type: Array, default: () => [] },
    overall: { type: Object, default: () => ({ total: 0, done: 0, percent: 0 }) },
    currentId: { type: String, default: '' }
  },
  emits: ['close', 'jump'],
};
</script>

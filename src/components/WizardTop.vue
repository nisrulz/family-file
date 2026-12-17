<template>
<header class="wiz-top no-print">
  <div class="wiz-brand" :class="{ 'is-empty': hideBrand }">
    <BrandMark v-if="!hideBrand" clickable @select="$emit('home')" />
  </div>

  <div class="wiz-tools">
    <div class="text-size" role="group" :aria-label="scaleLabel" :title="scaleLabel">
      <button
        class="tool"
        type="button"
        aria-label="Smaller text"
        :disabled="!canSmaller"
        @click="$emit('smaller')"
      >A−</button>
      <button
        class="tool"
        type="button"
        aria-label="Bigger text"
        :disabled="!canBigger"
        @click="$emit('bigger')"
      >A+</button>
    </div>
    <button
      class="tool"
      type="button"
      :aria-label="themeLabel"
      :title="themeLabel"
      @click="$emit('toggle-theme')"
    >
      <span class="icon" :class="theme === 'dark' ? 'icon-sun' : 'icon-moon'" aria-hidden="true"></span>
      <span class="label-long">{{ theme === 'dark' ? 'Light' : 'Dark' }}</span>
    </button>
    <button
      class="tool tool-menu"
      type="button"
      :aria-expanded="String(menuOpen)"
      aria-controls="chapter-menu"
      aria-keyshortcuts="Alt+C"
      @click="$emit('menu')"
    >
      <span class="icon icon-list" aria-hidden="true"></span>
      <span class="label-long">Contents</span>
      <span class="label-short">Menu</span>
    </button>
    <button
      class="tool tool-settings"
      type="button"
      aria-label="Settings"
      :aria-expanded="String(settingsOpen)"
      aria-controls="settings-menu"
      @click="$emit('settings')"
    >
      <span class="icon icon-sliders" aria-hidden="true"></span>
      <span class="label-long" aria-hidden="true">Settings</span>
    </button>
    <button class="tool tool-print" type="button" @click="$emit('print')">
      <span class="icon icon-printer" aria-hidden="true"></span>
      <span class="label-long">Print</span>
    </button>
  </div>
</header>
</template>

<script>
/** Quiet top bar: brand mark on the left, tools on the right. */
import BrandMark from './BrandMark.vue';

export default {
  name: 'WizardTop',
  components: { BrandMark },
  props: {
    hideBrand: { type: Boolean, default: false },
    scale: { type: Number, default: 1 },
    theme: { type: String, default: 'dark' },
    menuOpen: { type: Boolean, default: false },
    settingsOpen: { type: Boolean, default: false },
    canSmaller: { type: Boolean, default: true },
    canBigger: { type: Boolean, default: true }
  },
  emits: ['menu', 'settings', 'smaller', 'bigger', 'toggle-theme', 'print', 'home'],
  computed: {
    scaleLabel() {
      return 'Text size ' + Math.round(this.scale * 100) + '%.';
    },
    themeLabel() {
      return this.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    }
  },
};
</script>

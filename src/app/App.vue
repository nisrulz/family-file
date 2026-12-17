<template>
<div class="wiz-root">
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <WizardTop
    :hide-brand="step.kind === 'welcome'"
    :scale="textScale"
    :theme="theme"
    :menu-open="menuOpen"
    :settings-open="settingsOpen"
    :can-smaller="canSmaller"
    :can-bigger="canBigger"
    @menu="openMenu"
    @settings="openSettings"
    @smaller="changeTextScale(-1)"
    @bigger="changeTextScale(1)"
    @toggle-theme="toggleTheme"
    @print="printNow"
    @home="goTo(0)"
  />

  <p v-if="status === 'error'" class="storage-error no-print" role="alert">
    <span class="icon icon-warning" aria-hidden="true"></span>
    <span>Your browser blocked saving. Export a backup before you close this page.</span>
    <button class="btn danger" type="button" @click="exportJson">Export backup</button>
  </p>

  <main class="wiz-main" id="main-content" tabindex="-1">
    <WelcomePanel
      v-if="step.kind === 'welcome'"
      @examples="openExamples"
      @import="openImport"
    />

    <StepCard
      v-else-if="step.kind === 'form'"
      :step="step"
      :model="state"
    />

    <ReviewPanel
      v-else
      :percent="percent"
      :answered="answered"
      @export="exportJson"
    />
  </main>

  <WizardNav
    :mode="step.kind"
    :status="status"
    :can-back="canBack"
    :chapter-label="chapterLabel"
    :percent="wizardPercent"
    @back="goBack"
    @next="goNext"
  />

  <ChapterMenu
    :open="menuOpen"
    :chapters="contentMap.chapters"
    :achievements="contentMap.achievements"
    :overall="progress"
    :current-id="currentChapterId"
    @close="closeDialogs()"
    @jump="jumpTo"
  />

  <SettingsMenu
    :open="settingsOpen"
    :print-all="printAll"
    @close="closeDialogs()"
    @print="printNow"
    @export="exportJson()"
    @import="openImport"
    @examples="openExamples"
    @clear="clearAll"
    @toggle-print-all="setPrintAll"
  />

  <ExampleLibrary
    :open="examplesOpen"
    :examples="examples"
    @close="closeDialogs()"
    @load="loadExample"
  />
</div>

<div class="print-sheet" aria-hidden="true">
  <SummarySheet :summary="summary" />
  <SectionCard
    v-for="(section, index) in sections"
    :key="section.id"
    :section="section"
    :model="state"
    :number="String(index + 1).padStart(2, '0')"
  />
  <p class="foot">
    Printed from Family File. Keep one copy safe. Review it once a year.
  </p>
</div>

<input
  ref="file"
  type="file"
  accept="application/json,.json"
  hidden
  @change="onFile"
  @cancel="restoreDialogFocus"
/>
</template>

<script>
/** Root component: wizard, saving, printing and import/export. */
import WizardTop from '../components/WizardTop.vue';
import WizardNav from '../components/WizardNav.vue';
import StepCard from '../components/StepCard.vue';
import WelcomePanel from '../components/WelcomePanel.vue';
import ReviewPanel from '../components/ReviewPanel.vue';
import ChapterMenu from '../components/ChapterMenu.vue';
import SettingsMenu from '../components/SettingsMenu.vue';
import ExampleLibrary from '../components/ExampleLibrary.vue';
import SummarySheet from '../components/SummarySheet.vue';
import SectionCard from '../components/SectionCard.vue';

import { SECTIONS } from '../data/sections/index.js';
import { LISTS } from '../data/lists.js';
import { FILE_EXAMPLES } from '../data/examples.js';
import {
  loadState,
  saveState,
  clearState,
  createEmptyState,
  normalizeState,
  serializeBackup,
  parseBackup,
  getBrowserStorage,
  MAX_BACKUP_BYTES
} from '../lib/storage.js';
import {
  loadPrefs,
  savePrefs,
  initialTextScale,
  initialTheme,
  stepTextScale,
  findStepIndexByHash,
  MIN_TEXT_SCALE,
  MAX_TEXT_SCALE
} from '../lib/prefs.js';
import { buildSummary } from '../lib/summary.js';
import { computeProgress } from '../lib/progress.js';
import { buildContentMap } from '../lib/overview.js';
import { buildChapters, buildSteps } from '../lib/wizard.js';

const STEPS = buildSteps(SECTIONS, LISTS);
const CHAPTERS = buildChapters(STEPS, SECTIONS);
const INVALID_BACKUP_MESSAGE =
  'This file is not a valid backup. Pick the .json file you exported earlier.';
const THEME_COLORS = { dark: '#12161b', light: '#ffffff' };

function isEditableTarget(target) {
  if (!target || !target.tagName) return false;
  return (
    target.tagName === 'INPUT' ||
    target.tagName === 'TEXTAREA' ||
    target.tagName === 'SELECT' ||
    target.isContentEditable === true
  );
}

function resolveInitialStepIndex(prefs) {
  const fromHash = findStepIndexByHash(window.location.hash, STEPS);
  if (fromHash >= 0) return fromHash;
  const savedIndex = STEPS.findIndex((step) => step.id === prefs.stepId);
  return savedIndex >= 0 ? savedIndex : 0;
}

function backupFileName(date = new Date()) {
  return 'emergency-info-' + date.toISOString().slice(0, 10) + '.json';
}

function supportsFieldSizing() {
  return !!(
    window.CSS &&
    window.CSS.supports &&
    window.CSS.supports('field-sizing', 'content')
  );
}

function growTextarea(element) {
  element.style.height = 'auto';
  element.style.height = Math.max(element.scrollHeight, 40) + 'px';
}

function isTextareaElement(target) {
  return !!target && target.tagName === 'TEXTAREA';
}

export default {
  name: 'App',
  components: {
    WizardTop,
    WizardNav,
    StepCard,
    WelcomePanel,
    ReviewPanel,
    ChapterMenu,
    SettingsMenu,
    ExampleLibrary,
    SummarySheet,
    SectionCard
  },

  data() {
    const storage = getBrowserStorage();
    const state = loadState(storage, SECTIONS, LISTS);
    const prefs = loadPrefs(storage);

    return {
      state,
      sections: SECTIONS,
      steps: STEPS,
      examples: FILE_EXAMPLES,
      stepIndex: resolveInitialStepIndex(prefs),
      status: 'saved',
      menuOpen: false,
      settingsOpen: false,
      examplesOpen: false,
      dialogTrigger: null,
      skipUnloadSave: false,
      textScale: initialTextScale(prefs),
      theme: initialTheme(prefs),
      timer: null,
      progress: computeProgress(SECTIONS, LISTS, state)
    };
  },

  computed: {
    step() {
      return this.steps[this.stepIndex] || this.steps[0];
    },
    summary() {
      return buildSummary(this.state.form, this.state.lists);
    },
    percent() {
      return this.progress.percent;
    },
    answered() {
      return this.progress.done;
    },
    chapterLabel() {
      if (this.step.kind === 'welcome') return 'Start';
      if (this.step.kind === 'review') return 'Finish';
      return `Chapter ${this.step.chapter} of ${this.sections.length}`;
    },
    wizardPercent() {
      return Math.round(((this.stepIndex + 1) / this.steps.length) * 100);
    },
    canBack() {
      return this.stepIndex > 0;
    },
    canSmaller() {
      return this.textScale > MIN_TEXT_SCALE;
    },
    canBigger() {
      return this.textScale < MAX_TEXT_SCALE;
    },
    contentMap() {
      return buildContentMap(CHAPTERS, SECTIONS, LISTS, this.state);
    },
    currentChapterId() {
      if (this.step.kind === 'welcome') return 'welcome';
      if (this.step.kind === 'review') return 'finish';
      return this.step.sectionId || '';
    },
    printAll() {
      return this.state.printAll;
    }
  },

  watch: {
    state: {
      deep: true,
      handler() {
        this.progress = computeProgress(SECTIONS, LISTS, this.state);
        this.queueSave();
      }
    },
    stepIndex(index) {
      const step = this.steps[index];
      if (!step) return;
      this.updatePrefs({ stepId: step.id });
      if (window.location.hash !== '#step=' + step.id) {
        window.history.replaceState(null, '', '#step=' + step.id);
      }
      this.$nextTick(() => {
        const title = document.querySelector('.wiz-card h1');
        if (title) title.focus({ preventScroll: true });
      });
    }
  },

  mounted() {
    this.applyTextScale();
    this.applyTheme();
    this.syncPrintAllClass();
    window.addEventListener('beforeunload', this.saveBeforeUnload);
    window.addEventListener('beforeprint', this.growTextareas);
    window.addEventListener('keydown', this.onKeydown);
    window.addEventListener('hashchange', this.onHashChange);
    document.addEventListener('input', this.onTextareaInput);
    this.$nextTick(() => this.growTextareas());
  },

  beforeUnmount() {
    clearTimeout(this.timer);
    window.removeEventListener('beforeunload', this.saveBeforeUnload);
    window.removeEventListener('beforeprint', this.growTextareas);
    window.removeEventListener('keydown', this.onKeydown);
    window.removeEventListener('hashchange', this.onHashChange);
    document.removeEventListener('input', this.onTextareaInput);
  },

  methods: {
    onHashChange() {
      const index = findStepIndexByHash(window.location.hash, this.steps);
      if (index >= 0 && index !== this.stepIndex) this.stepIndex = index;
    },

    onKeydown(event) {
      if (event.key === 'Escape') {
        this.closeDialogs();
        return;
      }
      if (isEditableTarget(event.target)) return;
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        this.goNext();
        return;
      }
      if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.code === 'KeyB') {
        if (!this.canBack) return;
        event.preventDefault();
        this.goBack();
      } else if (event.code === 'KeyN') {
        event.preventDefault();
        this.goNext();
      } else if (event.code === 'KeyC') {
        event.preventDefault();
        this.openMenu();
      }
    },

    goTo(index) {
      this.stepIndex = Math.max(0, Math.min(this.steps.length - 1, index));
    },

    goNext() {
      if (this.step.kind === 'review') {
        this.printNow();
        return;
      }
      this.goTo(this.stepIndex + 1);
    },

    goBack() {
      this.goTo(this.stepIndex - 1);
    },

    jumpTo(index) {
      this.closeDialogs(false);
      this.goTo(index);
    },

    rememberDialogTrigger() {
      const active = document.activeElement;
      if (active && active.closest && active.closest('.menu-panel')) return;
      this.dialogTrigger = active;
    },

    focusDialog() {
      this.$nextTick(() => {
        const close = document.querySelector('.menu-panel .menu-head .btn');
        if (close) close.focus();
      });
    },

    setOpenDialog(name) {
      this.menuOpen = name === 'menu';
      this.settingsOpen = name === 'settings';
      this.examplesOpen = name === 'examples';
    },

    openDialog(name) {
      this.rememberDialogTrigger();
      this.setOpenDialog(name);
      this.focusDialog();
    },

    restoreDialogFocus() {
      const trigger = this.dialogTrigger;
      this.dialogTrigger = null;
      if (!trigger || trigger === document.body) return;
      this.$nextTick(() => {
        if (document.contains(trigger)) trigger.focus();
      });
    },

    closeDialogs(restoreFocus = true) {
      this.setOpenDialog(null);
      if (restoreFocus) {
        this.restoreDialogFocus();
      } else {
        this.dialogTrigger = null;
      }
    },

    openMenu() {
      this.openDialog('menu');
    },

    openSettings() {
      this.openDialog('settings');
    },

    openExamples() {
      this.openDialog('examples');
    },

    updatePrefs(patch) {
      const storage = getBrowserStorage();
      const prefs = loadPrefs(storage);
      savePrefs(storage, { ...prefs, ...patch });
    },

    applyTextScale() {
      document.documentElement.style.setProperty('--ts', String(this.textScale));
    },

    applyTheme() {
      document.documentElement.dataset.theme = this.theme;
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', THEME_COLORS[this.theme] || THEME_COLORS.dark);
    },

    changeTextScale(direction) {
      this.textScale = stepTextScale(this.textScale, direction);
      this.applyTextScale();
      this.updatePrefs({ textScale: this.textScale });
    },

    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light';
      this.applyTheme();
      this.updatePrefs({ theme: this.theme });
    },

    queueSave() {
      this.status = 'saving';
      clearTimeout(this.timer);
      this.timer = setTimeout(this.saveNow, 400);
    },

    saveBeforeUnload() {
      if (this.skipUnloadSave) return;
      this.saveNow();
    },

    saveNow() {
      clearTimeout(this.timer);
      const ok = saveState(getBrowserStorage(), this.state);
      this.status = ok ? 'saved' : 'error';
    },

    setPrintAll(value) {
      this.state.printAll = value;
      this.syncPrintAllClass();
    },

    syncPrintAllClass() {
      document.body.classList.toggle('print-all', !!this.state.printAll);
    },

    growTextareas() {
      if (supportsFieldSizing()) return;
      document.querySelectorAll('textarea').forEach(growTextarea);
    },

    onTextareaInput(event) {
      if (supportsFieldSizing()) return;
      if (!isTextareaElement(event.target)) return;
      growTextarea(event.target);
    },

    printNow() {
      this.saveNow();
      this.growTextareas();
      window.print();
    },

    exportJson() {
      const blob = new Blob([serializeBackup(this.state)], { type: 'application/json' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = backupFileName();
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        URL.revokeObjectURL(link.href);
        link.remove();
      }, 400);
    },

    openImport() {
      this.rememberDialogTrigger();
      this.setOpenDialog(null);
      this.$refs.file.click();
    },

    replaceState(nextState) {
      this.state = nextState;
      this.syncPrintAllClass();
      this.$nextTick(() => {
        this.saveNow();
        this.growTextareas();
      });
    },

    async onFile(event) {
      const input = event.target;
      const file = input.files && input.files[0];
      input.value = '';
      try {
        if (!file) return;
        if (file.size > MAX_BACKUP_BYTES) {
          window.alert(INVALID_BACKUP_MESSAGE);
          return;
        }
        const data = parseBackup(await file.text());
        this.replaceState(normalizeState(data, SECTIONS, LISTS));
      } catch (error) {
        window.alert(INVALID_BACKUP_MESSAGE);
      } finally {
        this.restoreDialogFocus();
      }
    },

    clearAll() {
      if (
        !window.confirm(
          'This deletes all answers saved in this browser. Export a backup first. Continue?'
        )
      ) {
        return;
      }
      this.skipUnloadSave = true;
      clearTimeout(this.timer);
      clearState(getBrowserStorage());
      window.location.reload();
    },

    loadExample(example) {
      this.closeDialogs(false);
      if (!example || typeof example.title !== 'string') return;
      if (example.reset) {
        this.resetFile();
        return;
      }
      if (
        !window.confirm(
          'This replaces what you typed with the example "' + example.title + '". Continue?'
        )
      ) {
        return;
      }

      const data = example.data || {};
      this.replaceState(
        normalizeState(
          {
            form: data.form,
            lists: data.lists,
            custom: data.custom,
            printAll: false
          },
          SECTIONS,
          LISTS
        )
      );
      this.goTo(1);
    },

    resetFile() {
      if (!window.confirm('This clears all answers and starts a fresh file. Continue?')) return;
      this.dialogTrigger = null;
      this.replaceState(createEmptyState(SECTIONS, LISTS));
      this.goTo(0);
    }
  },
};
</script>

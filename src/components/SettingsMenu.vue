<template>
<div v-if="open" class="menu no-print" @click.self="$emit('close')">
  <div class="menu-panel settings-panel" id="settings-menu" role="dialog" aria-modal="true" aria-labelledby="settings-title">
    <div class="menu-head">
      <div>
        <h2 id="settings-title">Settings</h2>
        <p class="menu-sub">Backups, printing and this device</p>
      </div>
      <button class="btn ghost" type="button" @click="$emit('close')">Close</button>
    </div>

    <div class="settings-body">
      <section class="settings-group">
        <h3><span class="icon icon-download" aria-hidden="true"></span> Backup</h3>
        <p>Keep a copy outside this browser. You can import it on another device.</p>
        <div class="settings-actions">
          <button class="btn ghost" type="button" @click="$emit('export')"><span class="icon icon-download" aria-hidden="true"></span> Export backup</button>
          <button class="btn ghost" type="button" @click="$emit('import')"><span class="icon icon-upload" aria-hidden="true"></span> Import backup</button>
          <button class="btn ghost" type="button" @click="$emit('examples')"><span class="icon icon-file-text" aria-hidden="true"></span> Example library</button>
        </div>
      </section>

      <section class="settings-group">
        <h3><span class="icon icon-printer" aria-hidden="true"></span> Print</h3>
        <div class="settings-actions">
          <button class="btn primary" type="button" @click="$emit('print')"><span class="icon icon-printer" aria-hidden="true"></span> Print / Save PDF</button>
        </div>
        <label class="menu-check">
          <input
            type="checkbox"
            :checked="printAll"
            @change="$emit('toggle-print-all', $event.target.checked)"
          />
          Print empty chapters as blank lines
        </label>
      </section>

      <section class="settings-group settings-danger">
        <h3><span class="icon icon-trash" aria-hidden="true"></span> Delete</h3>
        <p>This removes every answer from this browser. Export a backup first.</p>
        <button class="btn danger" type="button" @click="$emit('clear')"><span class="icon icon-trash" aria-hidden="true"></span> Delete all data</button>
      </section>

      <section class="settings-group">
        <h3><span class="icon icon-info" aria-hidden="true"></span> Keyboard shortcuts</h3>
        <ul class="shortcut-list">
          <li><span><kbd>Alt</kbd> + <kbd>N</kbd></span><span>Next step</span></li>
          <li><span><kbd>Ctrl/Cmd</kbd> + <kbd>Enter</kbd></span><span>Primary action</span></li>
          <li><span><kbd>Alt</kbd> + <kbd>B</kbd></span><span>Back</span></li>
          <li><span><kbd>Alt</kbd> + <kbd>C</kbd></span><span>Open content map</span></li>
          <li><span><kbd>Esc</kbd></span><span>Close a popup</span></li>
        </ul>
        <p>Shortcuts pause while you type in a field.</p>
      </section>

      <p class="menu-small">Your answers stay in this browser. Nothing is uploaded.</p>
    </div>
  </div>
</div>
</template>

<script>
/** Settings popup: backups, printing and the data on this device. */
export default {
  name: 'SettingsMenu',
  props: {
    open: { type: Boolean, default: false },
    printAll: { type: Boolean, default: false }
  },
  emits: ['close', 'export', 'import', 'examples', 'clear', 'print', 'toggle-print-all'],
};
</script>

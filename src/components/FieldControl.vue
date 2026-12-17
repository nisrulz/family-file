<template>
<div class="field" :style="style">
  <div class="field-head">
    <label class="lbl" :for="id">{{ field.label }}</label>
    <InfoTip v-if="field.info" :text="field.info" />
  </div>

  <textarea
    v-if="isTextarea"
    :id="id"
    :value="modelValue"
    :placeholder="field.ph"
    @input="update"
  ></textarea>

  <select
    v-else-if="isSelect"
    :id="id"
    :value="modelValue"
    :class="{ 'has-val': hasValue }"
    @change="update"
  >
    <option value="">{{ field.ph }}</option>
    <option v-for="option in options" :key="option.value" :value="option.value">
      {{ option.label }}
    </option>
  </select>

  <input
    v-else
    :id="id"
    :type="inputType"
    :value="modelValue"
    :placeholder="field.ph"
    :inputmode="field.inputmode || null"
    :class="{ 'has-val': hasValue }"
    @input="update"
  />

  <p v-if="field.hint" class="field-hint">{{ field.hint }}</p>
</div>
</template>

<script>
/**
 * One labelled field.
 *
 * The label is always visible. The placeholder (field.ph) shows an example, and
 * an optional short line (field.hint) sits under the control. A tooltip appears
 * when the field has `info`.
 */
import InfoTip from './InfoTip.vue';

export default {
  name: 'FieldControl',
  components: { InfoTip },
  props: {
    field: { type: Object, required: true },
    modelValue: { type: String, default: '' },
    span: { type: Number, default: 1 },
    idPrefix: { type: String, default: '' }
  },
  emits: ['update:modelValue'],
  computed: {
    id() {
      return this.idPrefix + 'field-' + this.field.k;
    },
    style() {
      return { '--span': String(this.field.span || this.span) };
    },
    isSelect() {
      return this.field.type === 'select';
    },
    isTextarea() {
      return this.field.type === 'textarea';
    },
    inputType() {
      return this.field.type || 'text';
    },
    options() {
      return (this.field.options || []).map((option) =>
        typeof option === 'string' ? { value: option, label: option } : option
      );
    },
    hasValue() {
      return String(this.modelValue || '').trim() !== '';
    }
  },
  methods: {
    update(event) {
      this.$emit('update:modelValue', event.target.value);
    }
  },
};
</script>

<template>
  <table
    :class="['table', classList]"
    :id="id"
  >
    <thead
      v-if="hasHeader"
      class="table__header"
    >
      <tr class="table__row">
        <th
          v-for="(cell, index) in props.header"
          :key="`thead-row-${getCellKey(cell, index)}`"
          :class="getHeaderCellClasses(cell, index)"
        >
          <slot
            :name="`header(${cell.alias || index})`"
            :item="cell"
            :index="index"
          >
            {{ cell.title }}
          </slot>
        </th>
      </tr>
    </thead>

    <tbody
      v-if="hasBody"
      class="table__body"
    >
      <tr
        v-for="(row, index) in props.body"
        :key="`tbody-row-${index}`"
        class="table__row"
      >
        <td
          v-for="(cell, subIndex) in row"
          :key="`tbody-cell-${getCellKey(cell, subIndex)}`"
          :class="getBodyCellClasses(cell, index)"
        >
          <slot
            :name="`body(${cell.alias || subIndex})`"
            :item="cell"
            :row="row"
            :index="subIndex"
            :rowIndex="index"
          >
            <span
              v-if="cell.html"
              v-html="cell.html"
            ></span>
            <template v-else>{{ cell.title }}</template>
          </slot>
        </td>
      </tr>
    </tbody>

    <tfoot
      v-if="hasFooter"
      class="table__footer"
    >
      <tr
        v-for="(row, index) in props.footer"
        :key="`tfoot-row-${index}`"
        class="table__row"
      >
        <td
          v-for="(cell, subIndex) in row"
          :key="`tfoot-cell-${getCellKey(cell, subIndex)}`"
          :class="getBodyCellClasses(cell, index)"
        >
          <slot
            name="footer"
            :item="{ cell }"
            :index="{ subIndex }"
          >
            <span
              v-if="cell.html"
              v-html="cell.html"
            ></span>
            <template v-else>{{ cell.title }}</template>
          </slot>
        </td>
      </tr>
    </tfoot>
  </table>
</template>

<script lang="ts" setup>
import { ITableProps, ICommonAttributes, ITableHeader } from '@/@types/components/ui/table'

import {
  withDefaults,
  defineProps,
  ref,
  computed,
  getCurrentInstance,
} from 'vue';

import '@/components/ui/TheTable/style.scss';

// [START] Props
const props = withDefaults(defineProps<ITableProps>(), {
  body: () => [],
});
// [END] Props

// [START] Variables
const instance = getCurrentInstance();
const uid = ref<number | undefined>(instance?.uid);
// [END] Variables

// [START] Computed
const classList = computed((): string => {
  return props.settings?.alias ? `table--${props.settings?.alias}` : '';
});

const id = computed((): string => {
  return `table-${props.settings?.id || uid.value}`;
});

const hasHeader = computed(() => props.header && props.header.length > 0);
const hasBody = computed(() => props.body && props.body.length > 0);
const hasFooter = computed(() => props.footer && props.footer.length > 0);
// [END] Computed

// [START] Methods
const getCellKey = (cell: ICommonAttributes, index: number) =>
  cell.alias || index;

const getHeaderCellClasses = (cell: ITableHeader, index: number) => {
  const { align, alias } = cell;
  const columnSettings = props.settings?.columns?.[index];

  const cellAlign = align || columnSettings?.align || 'left';
  const isBold = cell.bold || columnSettings?.bold || false;
  const aliasClass = alias ? `table__cell--${alias}` : '';

  return [
    `table__cell`,
    `table__cell--${cellAlign}`,
    { 'table__cell--bold': isBold },
    aliasClass,
  ];
};

const getBodyCellClasses = (cell: ICommonAttributes, index: number) => {
  const { align, alias } = cell;
  const columnSettings = props.settings?.columns?.[index];

  const cellAlign = align || columnSettings?.align || 'left';
  const aliasClass = alias ? `table__cell--${alias}` : '';

  return [`table__cell`, `table__cell--${cellAlign}`, aliasClass];
};
// [END] Methods
</script>

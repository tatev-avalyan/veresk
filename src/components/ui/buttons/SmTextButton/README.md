# Компонент SmTextButton

## Описание

`SmTextButton` - это компонент кнопки, которая выглядит, как текст, но имеер разные стили начертания в зависимости от переданого типа

**Типизация:** [src/@types/components/ui/buttons.ts](/src/@types/components/ui/buttons.ts)

## Использование

```Vue
<template>
  <sm-text-button
    :type="primary"
    @click="handleClick()"
  >
    Текстовая кнопка
  </sm-text-button>
</template>

<script lang="ts" setup>
const handleClick = () => {
  // Обработка события клика
}
</script>
```

## Props

| Параметр     | Тип          | Значение по умолчанию | Описание                                                                                                     |
|:-------------|--------------|:----------------------|:-------------------------------------------------------------------------------------------------------------|
| `nativeType` | `NativeType` | `button`              | Нативный тип кнопки. Допустимые значения: `button`, `submit`                                                 |
| `type`       | `ButtonType` | `primary`             | Тип стиля кнопки. Допустимые значения: `primary`, `secondary`, `error`, `text`, `success`, `warning`, `info` |
| `disabled`   | `boolean`    | `false`               | Состояние неактивной кнопки                                                                                  |
| `title`      | `Title`      | `null`                | Текстовое содержимое                                                                                         |
| `tabIndex`   | `number`     | `0`                   | Ключ для навигации по клавиатуре                                                                             |
| `ariaLabel`  | `AriaLabel`  | `null`                | Подсказка для скринридеров                                                                                   |

## Events

| Событие | Описание              |
|:--------|:----------------------|
| `click` | Возникает при нажатии |

## Slots

- `default`- Содержимое кнопки.

# Компонент SmIcon

## Описание

`SmIcon` - это компонент, который позволяет динамически отображать `SVG`-иконы на основе предоставленного имени иконы. Он предоставляет опции настройки размера и цвета.

## Использование:

```Vue
<template>
  <div>
    <sm-icon name="veresk" size="32" color="#352D27" />
  </div>
</template>

<script>
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue';

export default {
  components: {
    SmIcon,
  },
};
</script>
```

## Props

| Параметр | Тип      | Значение по умолчанию | Описание                         |
| :------- | :------- | :-------------------- | :------------------------------- |
| `name`   | `string` |                       | Имя `SVG`-иконы для отображения. |
| `size`   | `number` | `24`                  | Размер иконы (в пикселях).       |
| `color`  | `string` | `'currentColor'`      | Цвет иконы.                      |

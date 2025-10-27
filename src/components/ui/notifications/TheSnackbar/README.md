# Компонент TheSnackbar

## Описание

`TheSnackbar` - это компонент, который представляет собой всплывающее уведомление, отображаемое пользователю.

## Использование:

```Vue
<template>
  <TheSnackbar
    id="uniqueId"
    message="This is a Snackbar message."
    duration="5000"
    vertical
    :action="{ title: 'Action', handler: handleAction }"
    :showClose="true"
    @close="handleClose"
  />
</template>

<script setup>
import TheSnackbar from '@/components/ui/notifications/TheSnackbar/TheSnackbar.vue';

const handleAction = () => {
  // Ваш код
};

const handleClose = () => {
  // Ваш код
};
</script>
```

## Props

| Параметр    | Значение по умолчанию | Описание                                                                                                       |
| :---------- | :-------------------- | :------------------------------------------------------------------------------------------------------------- |
| `id`        |                       | Уникальный идентификатор. Доступные значения: `string`.                                                        |
| `message`   |                       | Текстовое сообщение, отображаемое внутри `Snackbar`. Доступные значения: `string`.                             |
| `duration`  |                       | Продолжительность отображения `Snackbar` в миллисекундах. Доступные значения: `number`.                        |
| `vertical`  |                       | Флаг, который определяет будет ли `Snackbar` вертикальным. Доступные значения: `true`, `false`.                |
| `action`    |                       | Действие, отображаемое в виде кнопки. Содержит текстовое описание `title` и обработчик события `handler`.      |
| `showClose` |                       | Флаг, который определяет, будет ли отображаться кнопка закрытия Snackbar. Доступные значения: `true`, `false`. |

## Events

| Событие | Описание                                                                       |
| :------ | :----------------------------------------------------------------------------- |
| `close` | Событие изменения значения ввода. Событие, вызываемое при закрытии `Snackbar`. |

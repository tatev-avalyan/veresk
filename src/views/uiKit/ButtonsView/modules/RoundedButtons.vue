<template>
  <h2 class="uikit__title">Круглые кнопки</h2>
  <p class="uikit__prop">Расположение: <code>@/components/ui/buttons/RoundedButton</code></p>
  <p class="uikit__prop">Использование:</p>
  <pre class="uikit__code">{{ `
    <RoundedButtons
      type="primary"
    >
      <sm-icon name="Chat" />
    </RoundedButtons>
  ` }}</pre>

  <div class="buttons__grid">
    <div class="buttons__cell">
      <p class="buttons__cell-title">Chat primary</p>

      <RoundedButton type="primary">
        <sm-icon
          name="Chat"
          size="20"
        />
      </RoundedButton>
    </div>
    <div class="buttons__cell">
      <p class="buttons__cell-title">PIN secondary</p>

      <RoundedButton type="secondary">
        1
      </RoundedButton>
    </div>
    <div class="buttons__cell">
      <p class="buttons__cell-title">Finger</p>

      <RoundedButton type="text">
        <sm-icon
          name="Fingerprint"
          size="40"
          class="buttons__pin-finger"
        />
      </RoundedButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import RoundedButton from '@/components/ui/buttons/RoudedButton/RoudedButton.vue'
import SmIcon from '@/components/ui/SmIcon/SmIcon.vue'
</script>
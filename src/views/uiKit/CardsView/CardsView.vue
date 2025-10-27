<template>
  <h2 class="uikit__subtitle">Права доступа</h2>
  <div class="cards">
    <div class="cards__column-wrap">
      <div class="cards__column">
        <ManageAccess />
      </div>
    </div>

    <div class="cards__column-wrap">
      <div class="cards__column">
        <HistoryAccess />
      </div>
    </div>

    <div class="cards__column-wrap">
      <div class="cards__column">
        <CameraList />
      </div>
    </div>

    <div class="cards__column-wrap">
      <div class="cards__column">
        <AccessList />
      </div>
    </div>
  </div>
  
  <br>

  <h2 class="uikit__subtitle">Оплата</h2>
  <div class="cards">
    <div class="cards__column-wrap">
      <div class="cards__column">
        <PayAll />
      </div>
    </div>

    <div class="cards__column-wrap">
      <div class="cards__column">
        <PayIdentList />
      </div>
    </div>

    <div class="cards__column-wrap">
      <div class="cards__column">
        <ReceiptsList />
      </div>
    </div>
  </div>

  <h2 class="uikit__subtitle">Показания</h2>
  <div class="cards">
    <div class="cards__column-wrap">
      <div class="cards__column">
        <PaymentNotificationCard />
      </div>
    </div>
    <div class="cards__column-wrap">
      <div class="cards__column">
        <MetersNotificationCard />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import '@/views/uiKit/CardsView/style.scss'
import ManageAccess from '@/views/uiKit/CardsView/modules/ManageAccess.vue'
import HistoryAccess from '@/views/uiKit/CardsView/modules/HistoryAccess.vue';
import CameraList from '@/views/uiKit/CardsView/modules/CameraList.vue';
import AccessList from '@/views/uiKit/CardsView/modules/AccessList.vue';
import PayAll from '@/views/uiKit/CardsView/modules/PayAll.vue';
import PayIdentList from '@/views/uiKit/CardsView/modules/PayIdentList.vue';
import ReceiptsList from '@/views/uiKit/CardsView/modules/ReceiptsList.vue';
import PaymentNotificationCard from '@/views/uiKit/CardsView/modules/PaymentNotificationCard.vue';
import MetersNotificationCard from '@/views/uiKit/CardsView/modules/MetersNotificationCard.vue';
</script>
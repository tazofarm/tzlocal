<!-- src/features/auth/pages/LoginPage.vue -->
<!-- 역할: /login에서 보여주는 임시 로그인 화면(베이스용) -->

<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>로그인</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <h2>로그인입니다.</h2>
      <p>베이스 확인용 화면입니다.</p>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue';
</script>
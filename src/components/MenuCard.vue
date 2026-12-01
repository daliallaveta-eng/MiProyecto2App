<template>
    <div class="menu-card"
        :style="{borderTop: `5px solid ${item.color}`}">
        <ion-icon 
             :icon="item.icono"
             :style="{color: item.color}"/>

        <span :style="{color: item.color}">
            {{ item.nombre }}
        </span>
    </div>
</template>
<script setup lang="ts">
import { IonIcon } from '@ionic/vue';
import { defineProps } from 'vue';
defineProps({
    item: {
        type: Object,
        required: true
    }
})
</script>
<style scoped>
.menu-card {
  aspect-ratio: 1;
  
  background-color:  #ffffff;
  border-radius: 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  display: flex;
   flex-direction: column;
   justify-content: center;
  align-items: center;

  cursor: pointer;
  transition: transform 0.2s ;
}
.menu-card:hover {
  transform: scale(1.10);
}
.menu-card ion-icon {
  text-align: center;
  font-size: 48px;
  margin-bottom: 8px;
  font-weight: bold;
  background-color: #ffffff;
  border-radius: 50%;
}
.menu-card span {
  text-align: center;
  font-size: 16px;
  font-weight: bold;
  background-color:  #ffffff;
}


</style>
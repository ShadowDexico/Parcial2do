<template>
  <div :class="['card-milla', vencida ? 'roja' : '']">
    <h4>{{ milla.concepto }}</h4>
    <p>Millas: {{ milla.millas }}</p>
    <p>Acumulación: {{ milla.fechaAcumulacion }}</p>
    <p>Vencimiento: {{ milla.fechaVencimiento }}</p>
    <p v-if="vencida">Millas vencidas</p>
  </div>
</template>

<script>
export default {
  props: ["milla"],
  computed: {
    vencida() {
      return new Date(this.milla.fechaVencimiento) < new Date()
    }
  }
}
</script>

<style>
.card-milla {
  background: #eee;
  padding: 10px;
  border-radius: 8px;
}
.roja {
  background: #f8d7da;
  color: #721c24;
}
</style>

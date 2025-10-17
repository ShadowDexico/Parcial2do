<template>
  <div>
    <NavBar />
    <h2>Millas acumuladas</h2>
    <div class="grid">
      <CardMillas
        v-for="milla in millas"
        :key="milla.id"
        :milla="milla"
      />
    </div>
  </div>
</template>

<script>
import CardMillas from "@/components/CardMillas.vue"

export default {
  components: {  CardMillas },
  data() {
    return { millas: [] }
  },
  mounted() {
    const cedula = this.$route.params.id
    this.axios.get(`https://cobuses.com.co/APIV2/model/parcial.php?dato=getmillasxcedula&cedula=${cedula}`)
      .then(r => { this.millas = Array.isArray(r.data) ? r.data : [r.data] })
  }
}
</script>

<style>
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  padding: 20px;
}
</style>

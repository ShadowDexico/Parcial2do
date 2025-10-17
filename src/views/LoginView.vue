<template>
  <div class="login">
    <div class="card">
      <h2>Iniciar sesión</h2>
      <input v-model="cedula" type="text" placeholder="Cedula" />
      <input v-model="clave" type="password" placeholder="Contraseña" toggleMask />
      <Button @click="login">Ingresar </Button>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return { cedula: "", clave: "" }
  },
  methods: {
    login() {
      if (this.clave === "123456") {
        this.$router.push({ name: "MillasView", params: { id: this.cedula } })
      }
    }
  }
}
</script>

<style>
.login {
  background: #a9d6e5;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
.card {
  background: white;
  padding: 30px;
  border-radius: 10px;
  width: 300px;
  text-align: center;
  box-shadow: 0 0 10px rgba(0,0,0,0.2);
}
</style>

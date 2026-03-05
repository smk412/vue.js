<script setup>
import { RouterLink, RouterView } from "vue-router";
</script>

<template>
  <h1>You did it!</h1>
  <p><RouterLink to="/watch">watch</RouterLink> |</p>
  <p><RouterLink to="/lifecycle">lifecycle</RouterLink> |</p>
  <p><RouterLink to="/parentComp">parentComp</RouterLink> |</p>
  <p><RouterLink to="/todo">todo</RouterLink> |</p>
  <p><RouterLink to="/slot">slot</RouterLink> |</p>
  <RouterView />
</template>

<style scoped></style>

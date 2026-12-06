<template>
  <v-card class="mx-auto">
    <v-img :src="rocket_image" height="300" cover>
      <template v-slot:error>
        <v-img
          class="mx-auto"
          height="300"
          max-width="500"
          src="https://picsum.photos/500/300?image=232"
        ></v-img>
      </template>
    </v-img>

    <v-card-item>
      <v-card-title>{{ rocket_name }}</v-card-title>

      <v-card-subtitle>{{ subtitle }}</v-card-subtitle>
    </v-card-item>

    <v-card-text class="text-medium-emphasis text-trucate">
      <div>{{ description }}</div>
    </v-card-text>
  </v-card>
</template>

<script lang="ts" setup>
defineProps({
  rocket_image: String,
  rocket_name: String,
  subtitle: String,
  description: String,
})
</script>

<template>
  <v-sheet class="d-flex justify-center" min-height="95vh">
    <v-container>
      <v-row v-if="isPending">
        <v-col cols="12">
          <v-skeleton-loader
            class="border"
            type="image, article"
          ></v-skeleton-loader>
        </v-col>
      </v-row>

      <div
        v-else-if="isRejected"
        class="align-self-center pa-5"
      >
        <div class="text-headline-medium mb-5">
          <h2 class="text-display-2">{{ error }}</h2>
        </div>
        <v-btn
          size="large"
          @click.lazy="refresh"
          v-if="isRejected"
        >Retry</v-btn>
      </div>

      <rocket-item
        v-else-if="isFulfilled && rocket"
        :rocket-name="rocket.full_name"
        :rocket-image="rocket.image_url"
        :description="rocket.description"
        :family="rocket.family"
        :launch-cost="rocket.launch_cost"
        :country="rocket.manufacturer?.country_code"
        :first-flight="rocket.maiden_flight"
        type-display="detail"
        :img-props="{ height: '75vh' }"
      ></rocket-item>
    </v-container>
  </v-sheet>
</template>

<script lang="ts" setup>
import { useRoute } from "vue-router";
import { RocketItem, useRocketDetail } from "@/features/rockets";

definePage({
  meta: { title: "Rocket Details" }
});

const route = useRoute("rocket-id");

const {
  rocket,
  isPending,
  isFulfilled,
  isRejected,
  error,
  refresh
} = useRocketDetail(() => Number(route.params.id))
</script>

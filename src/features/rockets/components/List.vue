<template>
  <v-data-iterator
    :items="dataStore"
    :items-per-page="itemsPerPage"
    :loading="isPending"
    :search="search"
  >
    <template #no-data>
      <v-container class="text-center align-center pa-5">
        <div class="text-headline-medium mb-5">
          <h2 v-if="!isError">No items available yet</h2>
          <h2 v-else>
            {{ errorText }}
          </h2>
        </div>
        <v-btn size="large" @click="retry">Retry</v-btn>
      </v-container>
    </template>

    <template v-slot:header>
      <div class="d-flex align-center justify-space-between pa-2 mb-5">
        <h1 class="text-headline-medium font-weight-bold">
          <div class="text-truncate">
            Rocket List
          </div>
        </h1>

        <v-text-field
          v-model.lazy="search"
          density="comfortable"
          placeholder="Search"
          prepend-inner-icon="mdi-magnify"
          variant="solo"
          clearable
          hide-details
          max-width="300px"
          :disabled="!dataStore.length"
        ></v-text-field>

        <v-btn
          :id="idActivatorTarget"
          width="204"
        >Create Rocket</v-btn>
      </div>
    </template>

    <template v-slot:default="{ items }">
      <v-row>
        <v-col
          v-for="(item, i) in items"
          :key="i"
          cols="12"
          sm="6"
          xl="3"
        >
          <Item
            :rocket-id="item.raw.id"
            :rocket-image="item.raw.image_url"
            :rocket-name="item.raw.full_name"
            :description="item.raw.description"
            :family="item.raw.family"
            :launch-cost="item.raw.launch_cost"
            :country="item.raw.manufacturer?.country_code"
            :first-flight="item.raw.maiden_flight"
            :card-props="{ to: `/rockets/${item.raw.id}` }"
            :img-props="{ height: 300 }"
          />
        </v-col>
      </v-row>
    </template>

    <template v-slot:loader>
      <v-row>
        <v-col
          v-for="(_, k) in [0,1,2,3]"
          :key="k"
          cols="12"
          sm="6"
          xl="3"
        >
          <v-skeleton-loader
            class="border"
            type="image, article"
          ></v-skeleton-loader>
        </v-col>
      </v-row>
    </template>

    <template v-slot:footer="{
      page,
      pageCount,
      prevPage,
      nextPage
    }">
      <div class="d-flex align-center justify-center pa-4">
        <v-btn
          :disabled="page === 1"
          density="comfortable"
          icon="mdi-arrow-left"
          variant="tonal"
          rounded
          @click="prevPage"
        ></v-btn>

        <div class="mx-2 text-body-small">
          Page {{ page }} of {{ pageCount }}
        </div>

        <v-btn
          :disabled="page >= pageCount"
          density="comfortable"
          icon="mdi-arrow-right"
          variant="tonal"
          rounded
          @click="nextPage"
        ></v-btn>
      </div>
    </template>
  </v-data-iterator>
</template>

<script lang="ts" setup>
import { shallowRef } from "vue";
import type { Rocket } from "../types/rocket.types";
import Item from "./Item.vue";

const { itemsPerPage = 6, idActivatorTarget = "create-rocket" } = defineProps<{
  dataStore: Rocket[]
  itemsPerPage: number
  isPending: boolean
  isError: boolean
  errorText?: string | null
  retry: () => void,
  idActivatorTarget?: string
}>();

const search = shallowRef("");
</script>

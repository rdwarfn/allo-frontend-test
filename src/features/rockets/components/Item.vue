<template>
  <v-card class="mx-auto" v-bind="cardProps">
    <v-img :src="rocketImage" cover v-bind="imgProps">
      <template v-slot:error>
        <v-img
          class="mx-auto"
          v-bind="imgProps"
          src="https://picsum.photos/780/400?random=1"
        ></v-img>
      </template>
    </v-img>

    <template v-if="isListType">
      <v-card-item>
        <v-card-title>{{ rocketName }}</v-card-title>

        <v-card-subtitle>{{ family }}</v-card-subtitle>
      </v-card-item>

      <v-card-text class="text-medium-emphasis text-trucate">
        <div class="text-truncate">{{ description }}</div>
      </v-card-text>
    </template>

    <v-table class="text-body-small" density="compact" v-else>
      <tbody>
        <tr align="right">
          <th>Rocket Name:</th>
          <td>{{ rocketName }}</td>
        </tr>

        <tr align="right">
          <th>Description:</th>
          <td>{{ description }}</td>
        </tr>

        <tr align="right">
          <th>Cost Per Launch:</th>
          <td>{{ launchCost }}</td>
        </tr>

        <tr align="right">
          <th>Country:</th>
          <td>{{ country }}</td>
        </tr>

        <tr align="right">
          <th>First Flight:</th>
          <td>{{ firstFlight }}</td>
        </tr>
      </tbody>
    </v-table>
  </v-card>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';

const { typeDisplay = "list", rocketId } = defineProps<{
  rocketId?: number
  rocketImage?: string
  rocketName?: string
  description: string
  family: string

  // detail
  isDetail?: boolean
  launchCost?: string
  country?: string
  firstFlight?: string

  typeDisplay?: "list" | "detail"
  cardProps?: object
  imgProps?: object
}>();

const isListType = computed(() => typeDisplay === "list");
</script>

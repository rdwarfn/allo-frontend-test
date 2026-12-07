<template>
  <v-sheet>
    <v-container>
      <rocket-list
        :data-store="rockets"
        :items-per-page="6"
        :is-pending="isPending"
        :is-error="isRejected"
        :error-text="error?.message"
        :retry="refresh"
        id-activator-target="create-rocket"
      />
    </v-container>

    <rocket-modal-create-form
      activator-target-id="#create-rocket"
    ></rocket-modal-create-form>
  </v-sheet>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import {
  useRocketList,
  RocketListParams,
  RocketList,
  RocketModalCreateForm
} from "@/features/rockets";

const params = ref(RocketListParams);

const {
  rockets,
  totalCount,
  isPending,
  isFulfilled,
  isRejected,
  error,
  refresh
} = useRocketList(params)
</script>

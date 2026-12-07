<template>
  <v-dialog :activator="activatorTargetId" min-width="340">
    <template #default="{ isActive }">
      <v-form @submit="handleSubmit">
        <v-card
          prepend-icon="mdi-rocket"
          title="Create Rocket"
        >
          <!-- <v-file-upload
            title="Drag and Drop Here"
            divider-text="or choose locally"
            browse-text="Local"
            icon="mdi-upload"
            v-model="fileUpload"
            filter-by-type="image/*"
            label="Image Rocket"
          ></v-file-upload> -->

          <v-card-text>
            <v-row dense>
              <v-col cols="12" md="4" sm="6">
                <v-text-field
                  label="Name"
                  v-model="form.name"
                  clearable
                  clear-icon="mdi-close-circle"
                ></v-text-field>
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-text-field
                  label="Full Name"
                  v-model="form.full_name"
                  clearable
                  clear-icon="mdi-close-circle"
                ></v-text-field>
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-text-field
                  label="Family"
                  v-model="form.family"
                  clearable
                  clear-icon="mdi-close-circle"
                ></v-text-field>
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-text-field
                  label="Variant"
                  v-model="form.variant"
                  clearable
                  clear-icon="mdi-close-circle"
                ></v-text-field>
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-textarea
                  label="Description"
                  v-model="form.description"
                  clearable
                  clear-icon="mdi-close-circle"
                ></v-textarea>
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-switch
                  label="Active"
                  v-model="form.active"
                  true-icon="mdi-check"
                  false-icon="mdi-close"
                ></v-switch>
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-switch
                  label="Reusable"
                  v-model="form.reusable"
                  true-icon="mdi-check"
                  false-icon="mdi-close"
                ></v-switch>
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-number-input
                  label="Min Stage"
                  v-model="form.min_stage"
                  clearable
                  clear-icon="mdi-close-circle"
                  control-variant="stacked"
                ></v-number-input>
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-number-input
                  label="Max Stage"
                  v-model="form.max_stage"
                  clearable
                  clear-icon="mdi-close-circle"
                  control-variant="stacked"
                ></v-number-input>
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-number-input
                  label="Length"
                  v-model="form.length"
                  clearable
                  clear-icon="mdi-close-circle"
                  control-variant="stacked"
                ></v-number-input>
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-number-input
                  label="Diameter"
                  v-model="form.diameter"
                  clearable
                  clear-icon="mdi-close-circle"
                  control-variant="stacked"
                ></v-number-input>
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-number-input
                  label="Lauch Mass"
                  v-model="form.launch_mass"
                  clearable
                  clear-icon="mdi-close-circle"
                  control-variant="stacked"
                ></v-number-input>
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-number-input
                  label="LEO Capacity"
                  v-model="form.leo_capacity"
                  clearable
                  clear-icon="mdi-close-circle"
                  control-variant="stacked"
                ></v-number-input>
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-number-input
                  label="GTO Capacity"
                  v-model="form.gto_capacity"
                  clearable
                  clear-icon="mdi-close-circle"
                  control-variant="stacked"
                ></v-number-input>
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-number-input
                  label="TO Thrust"
                  v-model="form.to_thrust"
                  clearable
                  clear-icon="mdi-close-circle"
                  control-variant="stacked"
                ></v-number-input>
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-text-field
                  label="Wiki URL"
                  v-model="form.wiki_url"
                  clearable
                  clear-icon="mdi-close-circle"
                  hint="https://wikipedia.org"
                  persistent-hint
                ></v-text-field>
              </v-col>

              <v-col cols="12" md="4" sm="6">
                <v-number-input
                  label="Manufacturer ID"
                  v-model="form.manufacturer_id"
                  clearable
                  clear-icon="mdi-close-circle"
                ></v-number-input>
              </v-col>
            </v-row>
          </v-card-text>

          <v-divider></v-divider>

          <v-card-actions>
            <v-spacer></v-spacer>

            <v-btn
              text="Close"
              variant="plain"
              @click="handleClose(() => { isActive.value = false })"
            ></v-btn>

            <v-btn
              text="Submit"
              variant="tonal"
              color="primary"
              type="submit"
              @click="isActive.value = false"
            ></v-btn>
          </v-card-actions>
        </v-card>
      </v-form>
    </template>
  </v-dialog>
</template>

<script lang="ts" setup>
import { reactive } from "vue";
import { useRocketStore } from "../stores/useRocketStore";
import type { CreateRocketPayload } from "../types/rocket.types";
import { useLocalImageUpload } from "@/composables/useImageUpload";
import type { SubmitEventPromise } from "vuetify";

const { activatorTargetId = "create-rocket" } = defineProps<{
  activatorTargetId?: string
}>();

const { addRocket } = useRocketStore();

const createInitForm = (function(): CreateRocketPayload {
  return {
    name: '',
    full_name: '',
    family: 'Falcon',
    variant: '',
    description: '',
    active: true,
    reusable: true,
    min_stage: 2,
    max_stage: 2,
    length: 70,
    diameter: 3.65,
    launch_mass: 549,
    leo_capacity: 22800,
    gto_capacity: 8300,
    to_thrust: 7607,
    image_url: "https://bad.src/not/valid",
    wiki_url: 'https://wikipedia.org',
    manufacturer_id: 121,
  }
})();

const form = reactive<CreateRocketPayload>(createInitForm);

function resetForm() {
  Object.assign(form, createInitForm);
}

function handleClose(callback?: () => void) {
  resetForm();
  callback && callback();
}

function handleSubmit(e: SubmitEventPromise) {
  e.preventDefault();
  const createdRocket = addRocket({ ...form });
  console.log("*** createdRocket : ", createdRocket);
  handleClose();
}
</script>

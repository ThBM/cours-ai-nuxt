<script lang="ts" setup>
import { Chat } from "@ai-sdk/vue";

const chat = new Chat({});

const input = ref("");

const onSubmit = () => {
  chat.sendMessage({
    text: input.value,
  });
  input.value = "";
};
</script>

<template>
  <UDashboardGroup>
    <UDashboardPanel class="p-4">
      <template #body>
        <UChatMessages :messages="chat.messages" />
      </template>
      <template #footer>
        <UChatPrompt v-model="input" @submit="onSubmit">
          <UChatPromptSubmit
            :status="chat.status"
            @stop="chat.stop()"
            @reload="chat.regenerate()"
          />
        </UChatPrompt>
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>

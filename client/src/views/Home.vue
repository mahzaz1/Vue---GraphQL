<template>
  <div
    class="flex flex-col items-center min-h-screen bg-gray-50 pt-16 p-4 w-full"
  >
    <!-- Main Content Card -->
    <div
      class="bg-white p-6 rounded-xl shadow-lg w-full max-w-5xl border border-gray-100 mt-8"
    >
      <!-- Header -->
      <h2
        class="text-3xl font-bold mb-8 text-center text-gray-800 flex items-center justify-center"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
          class="w-7 h-7 mr-3 text-indigo-600"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
          />
        </svg>
        Registered Users
      </h2>

      <!-- No Users State (Only shown if static 'users' array is empty) -->
      <div
        v-if="users.length === 0"
        class="text-center py-10 text-gray-500 bg-gray-50 rounded-lg"
      >
        <p>No user data defined for display.</p>
      </div>

      <!-- User List (Grid/Table Design) -->
      <div v-else class="space-y-4">
        <!-- Header Row (Visible on larger screens) -->
        <div
          class="hidden md:grid grid-cols-10 gap-4 font-semibold text-gray-700 pb-3 border-b border-gray-200"
        >
          <div class="col-span-1">ID</div>
          <div class="col-span-3">Name</div>
          <div class="col-span-3">Email</div>
          <div class="col-span-1 text-center">Age</div>
          <div class="col-span-2 text-center">Status</div>
        </div>

        <!-- User Items -->
        <router-link
          :to="`/user/${user.id}`"
          v-for="user in users"
          :key="user.id"
          class="p-4 bg-gray-50 rounded-lg shadow-sm hover:shadow-md transition duration-150 border-l-4 border-indigo-500 grid grid-cols-1 md:grid-cols-10 gap-2 md:gap-4 items-center"
        >
          <!-- ID -->
          <div
            class="col-span-1 text-sm text-gray-500 hidden md:block truncate"
          >
            {{ user.id }}
          </div>

          <!-- Name -->
          <div class="col-span-3 font-semibold text-gray-800 truncate">
            {{ user.name }}
          </div>
          <div class="col-span-3 font-medium text-sm text-gray-600 break-words">
            {{ user.email }}
          </div>

          <!-- Age -->
          <div
            class="col-span-1 text-center text-sm md:text-base font-mono text-gray-800"
          >
            <span class="md:hidden font-medium text-gray-500 mr-1">Age:</span>
            {{ user.age }}
          </div>

          <!-- Married Status -->
          <div class="col-span-2 text-center">
            <span
              :class="[
                'inline-flex items-center px-3 py-1 text-xs font-medium rounded-full',
                user.isMarried
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800',
              ]"
            >
              {{ user.isMarried ? "Married" : "Single" }}
            </span>
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, onUnmounted } from "vue";
import apolloClient from "../apolloClient";
import { gql } from "@apollo/client/core";

// Hardcoded static data for display design purposes

const users = ref([]);
const GET_USERS = gql`
  query {
    getUsers {
      id
      email
      name
      age
      isMarried
    }
  }
`;

let subscription;

onMounted(() => {
  subscription = apolloClient
    .watchQuery({
      query: GET_USERS,
      fetchPolicy: "cache-and-network",
    })
    .subscribe({
      next: ({ data }) => {
        users.value = data.getUsers;
      },
      error: (err) => console.error("Error:", err),
    });
});

onUnmounted(() => {
  if (subscription) subscription.unsubscribe();
});


onMounted(async () => {
  try {
    const { data } = await apolloClient.query({
      query: GET_USERS,
    });
    users.value = data.getUsers;
  } catch (err) {
    console.log("Errors", error);
  }
});
</script>

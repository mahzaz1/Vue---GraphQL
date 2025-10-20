<template>
  <div class="flex justify-center items-center min-h-screen bg-gray-50 p-4">
    <!-- Main Detail Card -->
    <div
      class="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg border border-gray-100"
    >
      <!-- Header with Icon -->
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
            d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.493 7.493 0 0 0-5.982 2.975m11.963 0a8.966 8.966 0 0 1-5.982 2.725 8.966 8.966 0 0 1-5.982-2.725M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
          />
        </svg>
        User Profile Details
      </h2>

      <!-- Details List Section -->
      <div v-if="user" class="space-y-6">
        <!-- Name -->
        <div class="border-b pb-4 border-gray-100">
          <p
            class="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-1"
          >
            Name
          </p>
          <p class="text-2xl font-bold text-gray-900">{{ user?.name }}</p>
        </div>

        <!-- Email -->
        <div class="border-b pb-4 border-gray-100">
          <p
            class="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-1"
          >
            Email Address
          </p>
          <p class="text-lg text-gray-700 font-mono">{{ user?.email }}</p>
        </div>

        <!-- ID and Age (Side-by-Side) -->
        <div class="grid grid-cols-2 gap-6">
          <div class="border-b pb-4 border-gray-100">
            <p
              class="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-1"
            >
              Age
            </p>
            <p class="text-xl text-gray-800">{{ user?.age }}</p>
          </div>
          <div class="border-b pb-4 border-gray-100">
            <p
              class="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-1"
            >
              User ID
            </p>
            <p class="text-sm text-gray-500 font-mono break-all">
              {{ user?.id }}
            </p>
          </div>
        </div>

        <!-- Married Status (Badge) -->
        <div>
          <p
            class="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-2"
          >
            Marital Status
          </p>
          <span
            :class="[
              'inline-flex items-center px-4 py-2 text-sm font-bold rounded-full transition duration-150 shadow-md',
              user?.isMarried
                ? 'bg-green-100 text-green-800'
                : 'bg-yellow-100 text-yellow-800',
            ]"
          >
            <svg
              v-if="user?.isMarried"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              class="w-5 h-5 mr-2"
            >
              <path
                d="M9.653 16.915l-.005-.005-1.163-.113a9.927 9.927 0 0 1-3.641-1.895A6.75 6.75 0 0 1 2.25 9.75v-6a.75.75 0 0 1 1.079-.676l9.214 4.598a.75.75 0 0 1 0 1.352l-9.214 4.598A.75.75 0 0 1 2.25 15.75v-6a5.25 5.25 0 0 0 5.207 4.981l1.166.111.004.005a7.5 7.5 0 0 0 5.928-13.434l-.391-.194a2.25 2.25 0 0 1 0-3.921l.39-.194a7.5 7.5 0 0 0 6.007 13.513c.005-.001.009-.001.014-.002l.142.014a6.75 6.75 0 0 1-5.92 10.147l-.142-.014Z"
              />
            </svg>
            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              class="w-5 h-5 mr-2"
            >
              <path
                fill-rule="evenodd"
                d="M10 2a.75.75 0 0 1 .75.75v6.5a.75.75 0 0 1-1.5 0v-6.5A.75.75 0 0 1 10 2ZM5.28 7.22a.75.75 0 0 0-1.06 1.06L7.5 11.56l-3.28 3.28a.75.75 0 1 0 1.06 1.06l3.812-3.813a.75.75 0 0 0 0-1.06L5.28 7.22ZM15.812 11.56l-3.813 3.812a.75.75 0 1 0 1.06 1.06l3.28-3.28a.75.75 0 1 0-1.06-1.06Z"
                clip-rule="evenodd"
              />
            </svg>
            {{ user?.isMarried ? "Married" : "Single" }}
          </span>
        </div>
      </div>
      <div v-else class="text-center text-gray-500 font-medium py-6">
        No user found
      </div>

      <!-- Back Button Placeholder -->
      <div class="mt-8 pt-6 border-t border-gray-100">
        <button
          @click="$router.push('/')"
          class="w-full bg-indigo-50 text-indigo-700 font-semibold py-2.5 rounded-lg hover:bg-indigo-100 transition duration-200"
        >
          &larr; Back to User List
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
import apolloClient from "../apolloClient";
import { gql } from "@apollo/client/core";

const userId = route.params.id;
const user = ref({});

const GET_USER_BY_ID = gql`
  query GetUserById($id: ID!) {
    getUserById(id: $id) {
      id
      name
      email
      age
      isMarried
    }
  }
`;

onMounted(async () => {
  try {
    const res = await apolloClient.query({
      query: GET_USER_BY_ID,
      variables: { id: userId },
    });
    console.log("user.value", res);
    user.value = res.data?.getUserById;
  } catch (error) {
    console.error("Error fetching user details:", error);
  }
});
</script>

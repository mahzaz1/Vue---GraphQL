<template>
  <div class="flex justify-center items-center min-h-screen bg-gray-50 p-4">
    <div
      class="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm border border-gray-100"
    >
      <h2 class="text-3xl font-bold mb-6 text-center text-gray-800">
        Welcome Back
      </h2>

      <form @submit.prevent="login" class="space-y-6">
        <input
          v-model="email"
          type="email"
          placeholder="Email Address"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 placeholder-gray-500"
        />
        <input
          v-model="password"
          type="password"
          placeholder="Enter Password"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 placeholder-gray-500"
        />
        <button
          type="submit"
          class="w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-lg hover:bg-indigo-700 transition duration-200 shadow-md"
        >
          Log In
        </button>
      </form>

      <p
        v-if="user"
        class="text-green-600 text-center mt-4 p-2 bg-green-50 rounded-lg border border-green-200"
      >
        Welcome back, **{{ user.name }}**!
      </p>

      <p class="mt-6 text-center text-sm text-gray-600">
        Don’t have an account?
        <router-link
          to="/signup"
          class="text-indigo-600 hover:text-indigo-700 font-medium transition duration-150"
        >
          Sign up
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { ref } from "vue";
import apolloClient from "../apolloClient";
import { gql } from "@apollo/client/core";

const email = ref("");
const password = ref("");
const user = ref(null);
const router = useRouter();

const LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      id
      name
      email
    }
  }
`;

async function login() {
  try {
    const res = await apolloClient.mutate({
      mutation: LOGIN,
      variables: { email: email.value, password: password.value },
    });

    user.value = res.data.login;
    if (user.value) {
      router.push("/"); // or "/dashboard"
    }
  } catch (error) {
    console.error("Login error:", error);
  }
}
</script>

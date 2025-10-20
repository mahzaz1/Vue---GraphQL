<template>
  <div class="flex justify-center items-center min-h-screen bg-gray-50 p-4">
    <div
      class="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm border border-gray-100"
    >
      <h2 class="text-3xl font-bold mb-6 text-center text-gray-800">
        Create Account
      </h2>

      <form @submit.prevent="signup" class="space-y-4">
        <input
          v-model="email"
          type="email"
          placeholder="Email"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 placeholder-gray-500"
        />

        <input
          v-model="name"
          placeholder="Name"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 placeholder-gray-500"
        />
        <input
          v-model.number="age"
          type="number"
          placeholder="Age"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 placeholder-gray-500"
        />
        <input
          v-model="password"
          type="password"
          placeholder="Password"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 placeholder-gray-500"
        />

        <div class="flex items-center pt-2">
          <input
            v-model="isMarried"
            type="checkbox"
            id="married"
            class="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          />
          <label
            for="married"
            class="ml-2 block text-sm font-medium text-gray-700"
            >Married</label
          >
        </div>

        <button
          type="submit"
          class="w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-lg hover:bg-indigo-700 transition duration-200 shadow-md mt-4"
        >
          Sign Up
        </button>
      </form>

      <p class="mt-6 text-center text-sm text-gray-600">
        Already have an account?
        <router-link
          to="/login"
          class="text-indigo-600 hover:text-indigo-700 font-medium transition duration-150"
        >
          Log in
        </router-link>
      </p>

      <p
        v-if="message"
        class="text-green-600 text-center mt-4 p-2 bg-green-50 rounded-lg border border-green-200"
      >
        {{ message }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import apolloClient from "../apolloClient";
import { gql } from "@apollo/client/core";
import { useRouter } from "vue-router";

const router = useRouter();

const name = ref("");
const age = ref("");
const email = ref("");
const password = ref("");
const isMarried = ref(false);
const message = ref("");

const SIGNUP = gql`
  mutation CreateUser(
    $name: String!
    $age: Int!
    $isMarried: Boolean!
    $email: String!
    $password: String!
  ) {
    createUser(
      name: $name
      age: $age
      isMarried: $isMarried
      email: $email
      password: $password
    ) {
      id
      name
      email
    }
  }
`;

async function signup() {
  const variables = {
    name: name.value,
    age: age.value,
    isMarried: isMarried.value,
    email: email.value,
    password: password.value,
  };

  try {
    const res = await apolloClient.mutate({
      mutation: SIGNUP,
      variables: variables,
    });

    const data = res.data;
    message.value = `User created: ${data.createUser.name}`;
    if (data.createUser.name) {
      router.push("/");
    }
  } catch (error) {
    console.log("Error", error);
  }
}
</script>

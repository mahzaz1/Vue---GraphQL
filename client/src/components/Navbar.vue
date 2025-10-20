<template>
  <header class="bg-indigo-800 shadow-xl w-full sticky top-0 z-10">
    <div
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center"
    >
      <!-- Left Side: Home Link -->
      <div class="flex items-center space-x-4">
        <router-link
          to="/"
          class="text-2xl font-extrabold text-white tracking-wide hover:text-indigo-200 transition duration-200"
        >
          AuthApp
        </router-link>

      </div>

      <!-- Right Side: Auth Links -->
      <div class="flex items-center space-x-3">
        <router-link
          to="/login"
          class="flex items-center px-4 py-2 rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 font-semibold transition duration-200 shadow-md"
        >
          Login
        </router-link>

        <router-link
          to="/signup"
          class="flex items-center px-4 py-2 rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 font-semibold transition duration-200 shadow-md"
        >
          Signup
        </router-link>

        <button
          class="px-4 py-2 rounded-lg text-white bg-red-500 hover:bg-red-600 font-medium transition duration-200"
        >
          Clear Cache
        </button>
      </div>
    </div>
  </header>
</template>

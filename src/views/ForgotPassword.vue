<template>
  <div class="flex flex-col justify-center items-center h-full px-8">
    <div class="w-full max-w-md">
      <!-- Header -->
      <div class="space-y-2 mb-10">
        <h1 class="text-[#013C61] font-semibold text-3xl leading-10">
          Reset Password
        </h1>
        <p class="text-[#013C61]">
          Don’t have an account?
          <router-link
            to="/signup-step-1"
            class="text-green-500 font-medium hover:underline"
          >
            Sign up
          </router-link>
        </p>
      </div>

      <!-- Reset Form -->
      <form
        @submit.prevent="handleLogin"
        class="bg-white shadow-md rounded-2xl p-8 space-y-6"
      >
        <!-- Email -->
        <div>
          <label for="email" class="block text-gray-700 text-sm font-medium"
            >Email</label
          >
          <div class="relative mt-1">
            <input
              type="email"
              id="email"
              v-model="formData.email"
              placeholder="josh.bakery@gmail.com"
              required
              class="w-full border border-gray-300 rounded-lg px-4 py-2 pr-10 text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <img
              :src="atIcon"
              alt="email icon"
              class="absolute right-3 top-2.5 w-5 opacity-60"
            />
          </div>
        </div>

        <!-- Back and Recover -->
        <div class="flex justify-between items-center pt-2">
          <router-link
            to="/login"
            class="text-green-500 text-sm font-medium hover:underline"
          >
            Back to Login
          </router-link>

          <MyButton
            type="submit"
            variant="primary" size="md"
          >
            Recover
          </MyButton>
        </div>

        <!-- Error -->
        <p
          v-if="errorMessage"
          class="text-red-500 italic text-sm text-center mt-2"
        >
          {{ errorMessage }}
        </p>
      </form>
    </div>
  </div>
</template>

<script>
import atIcon from "../assets/icons/at.png";

export default {
  name: "ForgotPassword",
  data() {
    return {
      atIcon,
      formData: {
        email: "",
      },
      errorMessage: "",
    };
  },
  methods: {
    handleReset() {
      if (!this.formData.email) {
        this.errorMessage = "Please fill in your email.";
        return;
      }
      this.errorMessage = "";
      localStorage.setItem("userData", JSON.stringify(this.formData));
      this.$router.push("/login");
    },
  },
};
</script>



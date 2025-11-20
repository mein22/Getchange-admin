<template>
  <div class="flex flex-col justify-center h-full">
    <div class="w-full max-w-md mx-auto">
      <!-- Header -->
      <h1 class="text-2xl font-bold text-gray-800 mb-1">
        Create your free account
      </h1>
      <p class="text-sm text-gray-600 mb-6">
        Already registered?
        <router-link
          to="/login"
          class="text-green-600 hover:underline font-medium"
        >
          Sign in
        </router-link>
      </p>

      <!-- Form -->
      <form
        @submit.prevent="goToNext"
        class="bg-white rounded-xl shadow-md p-6 space-y-5"
      >
        <!-- Name Row -->
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm text-gray-700 mb-1">First Name</label>
            <input
              v-model="form.firstName"
              type="text"
              placeholder="Joshua"
              required
              class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label class="block text-sm text-gray-700 mb-1">Last Name</label>
            <input
              v-model="form.lastName"
              type="text"
              placeholder="Bakare"
              required
              class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        <!-- Email -->
        <div>
          <label class="block text-sm text-gray-700 mb-1">Email</label>
          <input
            v-model="form.email"
            type="email"
            placeholder="josh.bakery@gmail.com"
            required
            class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <!-- Password -->
        <div>
          <label class="block text-sm text-gray-700 mb-1">Password</label>
          <input
            v-model="form.password"
            type="password"
            placeholder="Enter password"
            required
            class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <!-- Button -->
        <div class="flex justify-end">
          <MyButton
            type="submit"
            variant="primary" size="lg"
          >
            Continue
          </MyButton>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: "SignupStepOne",
  data() {
    return {
      form: {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
      },
    };
  },
  methods: {
    goToNext() {
      localStorage.setItem("signupStepOne", JSON.stringify(this.form));
      this.$router.push("/signup-step-2");
    },
  },
};
</script>

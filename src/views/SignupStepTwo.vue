<template>
  <div class="flex flex-col justify-center items-center p-8">
    <div class="w-full max-w-md">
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

      <form
        @submit.prevent="finishSignup"
        class="bg-white shadow-md rounded-2xl p-6 md:p-8 space-y-5"
      >
        <!-- Business name -->
        <div>
          <label class="block text-sm text-gray-600 mb-1 font-medium">
            Business Name
          </label>
          <input
            v-model="form.business"
            type="text"
            placeholder="Josh Bakery Ventures"
            required
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <!-- Business Address -->
        <div>
          <label class="block text-sm text-gray-600 mb-1 font-medium">
            Business Address
          </label>
          <input
            v-model="form.address"
            type="text"
            placeholder="62, Bode Thomas, Surulere, Lagos"
            required
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <!-- Phone Number -->
        <div>
          <label class="block text-sm text-gray-700 mb-1">Phone Number</label>
          <input
            v-model="form.phone"
            type="tel"
            placeholder="+234 801 234 5678"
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
            Finish
          </MyButton>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: "SignupStepTwo",
  data() {
    return {
      form: {
        business: "",
        address: "",
        phone: "",
      },
    };
  },
  methods: {
    finishSignup() {
      const stepOneData =
        JSON.parse(localStorage.getItem("signupStepOne")) || {};
      const allData = { ...stepOneData, ...this.form };
      console.log("User Signup Data:", allData);
      localStorage.removeItem("signupStepOne");
      this.$router.push("/signup-success");
    },
  },
};
</script>





















<!-- <template>
  <div class="min-h-screen grid md:grid-cols-2 bg-gray-50">
    <
    <div class="relative hidden md:block">
      <img
        src="../assets/img/Bitmap2.png"
        alt="Signup Background"
        class="object-cover w-full h-full"
      />

     
      <div
        class="absolute inset-0 bg-black/40 flex flex-col justify-end text-white p-10 items-center mb-24"
      >
        <h2 class="text-2xl font-semibold mb-2">No Hazzles</h2>
        <p class="text-sm text-gray-200 mb-6 max-w-sm text-center">
          Lorem ipsum dolor sit amet, consectetur <br> adipiscing elit, sed do
          eiusmod.
        </p>

        <div class="flex space-x-2">
          <span class="w-2 h-2 bg-green-500 rounded-full"></span>
          <span class="w-2 h-2 bg-white/60 rounded-full"></span>
        </div>
      </div>
    </div>

    
    <div class="flex flex-col justify-center items-center p-8 mt-16">
      <div class="w-full max-w-md">
        <h1 class="text-2xl font-bold text-gray-800 mb-1">
          Create your free account
        </h1>
        <p class="text-sm text-gray-600 mb-6">
          Already registered?
          <router-link
            to="/login"
            class="text-green-600 hover:underline font-medium"
            >Sign in</router-link
          >
        </p>

        <form
          @submit.prevent="finishSignup"
          class="bg-white shadow-md rounded-2xl p-6 md:p-8 space-y-5"
        >
         
          <div>
            <label
              for="business"
              class="block text-sm text-gray-600 mb-1 font-medium"
              >Business Name</label
            >
            <input
              id="business"
              v-model="form.business"
              type="text"
              placeholder="Josh Bakery Ventures"
              required
              class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          
          <div>
            <label
              for="address"
              class="block text-sm text-gray-600 mb-1 font-medium"
              >Business Address</label
            >
            <input
              v-model="form.address"
              type="text"
              placeholder="62, Bode Thomas, Surulere, Lagos"
              required
              class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

      
          <div>
            <label class="block text-sm text-gray-700 mb-1">Phone Number</label>
            <input
              v-model="form.phone"
              type="tel"
              placeholder="+234 801 234 5678"
              required
              class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

        
           <div class="flex justify-end">
          <button
            type="submit"
            class="w-1/2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition duration-200"
          >
            Finish
          </button>
          </div>
        </form>
      </div>
      
      <Footer
        class="w-full px-1 py-1 mt-184 flex items-center justify-between text-gray-500 bg-white space-y-2"
      >
        <p>
          By signing up, you agree to our
          <a href="#" class="text-green-600 hover:underline">Terms</a> and
          <a href="#" class="text-green-600 hover:underline">Privacy Policy</a>
        </p>
        <p class="text-gray-500">© 2019 Tinylabs. All rights reserved.</p>
      </Footer>
    </div>
  </div>
</template>

<script>
export default {
  name: "SignupStepTwo",
  data() {
    return {
      form: {
        business: "",
        address: "",
        phone: "",
      },
    };
  },

  methods: {
    finishSignup() {
      const stepOneData =
        JSON.parse(localStorage.getItem("signupStepOne")) || {};
      const allData = { ...stepOneData, ...this.form };

      // Here you can send data to API later
      console.log("User Signup Data:", allData);

      // Clear localStorage
      localStorage.removeItem("signupStepOne");

      // Go to success page
      this.$router.push("/signup-success");
    },
  },
};
</script> -->
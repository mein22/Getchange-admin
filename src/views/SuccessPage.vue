<template>
  <div class="flex flex-col justify-center items-center p-8">
    <div class="w-full max-w-md text-center">
      <div class="bg-white shadow-md rounded-2xl p-10">
        <h1 class="text-2xl font-bold text-gray-800 mb-3">
          Great to have you onboard
        </h1>
        <p class="text-sm text-gray-600 mb-8">
          We just mailed you a confirmation link to
          <span class="font-medium text-gray-800">josh.bakery@gmail.com</span>.
          Complete registration by following the link.
        </p>

        <router-link
          to="/dashboard"
        >
         <MyButton
            type="submit"
            variant="primary" size="lg"
          >
            Dashboard 
          </MyButton>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "SuccessPage",
};
</script>








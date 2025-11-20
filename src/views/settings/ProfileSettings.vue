<template>
  <div class="flex gap-12 items-start">
    <!-- Profile Upload Section -->
    <div
      class="flex items-center justify-center w-24 h-24 bg-[#6A7E8A] rounded-full cursor-pointer"
    >
      <p class="text-[#FFFFFF80] text-xs text-center px-2">Click to upload</p>
    </div>

    <!-- Profile Form -->
    <form class="py-4 w-[60%]" @submit.prevent="saveProfile">
      <div class="space-y-8">
        <div>
          <p class="text-[#013C61] font-medium mb-1">First Name</p>
          <input
            v-model="firstName"
            class="w-full outline-none text-[#013C61] pr-8 text-lg font-normal border-b border-[#E6E7EB]"
            type="text"
            placeholder="Enter first name"
          />
        </div>

        <div>
          <p class="text-[#013C61] font-medium mb-1">Last Name</p>
          <input
            v-model="lastName"
            class="w-full outline-none text-[#013C61] pr-8 text-lg font-normal border-b border-[#E6E7EB]"
            type="text"
            placeholder="Enter last name"
          />
        </div>

        <div>
          <p class="text-[#013C61] font-medium mb-1">Email</p>
          <input
            v-model="email"
            class="w-full outline-none text-[#013C61] pr-8 text-lg font-normal border-b border-[#E6E7EB]"
            type="email"
            placeholder="Enter email"
          />
        </div>
      </div>

      <div class="flex justify-end">
        <MyButton
          type="submit"
          variant="primary" size="lg"
        >
          Save Changes
        </MyButton>
      </div>
    </form>
  </div>
</template>

<script>
export default {
  name: "Profile",
  data() {
    return {
      firstName: "",
      lastName: "",
      email: "",
    };
  },
  methods: {
    saveProfile() {
      // connect this to an API in future
      console.log("Profile saved:", {
        firstName: this.firstName,
        lastName: this.lastName,
        email: this.email,
      });
      alert("Profile saved successfully!");
    },
  },
};
</script>

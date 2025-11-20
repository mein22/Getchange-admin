<template>
  <div class="flex gap-12 items-start">
    <!-- Profile Form -->
    <form class="py-8 px-50 w-full" @submit.prevent="saveProfile">
      <div class="space-y-8">
        <div>
          <input
            v-model="formData.oldPassword"
            class="w-full outline-none text-[#013C61] pr-8 text-lg font-normal border-b border-[#E6E7EB]"
            type="password"
            placeholder="Old password"
          />
        </div>

        <div>
          <input
              v-model="formData.newPassword"
              required
            class="w-full outline-none text-[#013C61] pr-8 text-lg font-normal border-b border-[#E6E7EB]"
            type="password"
            placeholder="New Password"
          />
        </div>

        <div>
          <input
            v-model="formData.newPassword"
            class="w-full outline-none text-[#013C61] pr-8 text-lg font-normal border-b border-[#E6E7EB]"
            type="password"
            placeholder="Confirm Password"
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
      formData: {
        oldPassword: "",
        newPassword: "",
      },
    };
  },
  methods: {
    saveProfile() {
      // connect this to an API in future
      console.log("Profile saved:", {
        oldPassword: this.oldPassword,
        newPassword: this.newPassword,
      });
      alert("Profile saved successfully!");
    },
  },
};
</script>

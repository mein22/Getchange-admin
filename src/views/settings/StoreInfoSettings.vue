<template>
<div class="flex gap-12 items-start">
    <form class="py-4 px-50 w-full" @submit.prevent="saveProfile">
      <div class="space-y-8">
        <div>
          <p class="text-[#013C61] font-medium mb-1">Businness Name</p>
          <input
            v-model="businnessName"
            class="w-full outline-none text-[#013C61] pr-8 text-lg font-normal border-b border-[#E6E7EB]"
            type="text"
            placeholder="Josh Bakery Ventures"
          />
        </div>

        <div>
          <p class="text-[#013C61] font-medium mb-1">Businness Address</p>
          <input
            v-model="businnessAddress"
            class="w-full outline-none text-[#013C61] pr-8 text-lg font-normal border-b border-[#E6E7EB]"
            type="text"
            placeholder="Enter last name"
          />
        </div>

        <div>
          <p class="text-[#013C61] font-medium mb-1">Phone Number</p>
          <input
            v-model="number"
            class="w-full outline-none text-[#013C61] pr-8 text-lg font-normal border-b border-[#E6E7EB]"
            type="phone-number"
            placeholder="Enter Phone Number"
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
      businnessName: "",
      businnessAddress: "",
      number: "",
    };
  },
  methods: {
    saveProfile() {
      // connect this to an API in future
      console.log("Profile saved:", {
        businnessName: this.businnessName,
        businessAddress: this.businessAddress,
        phoneNumber: this.phoneNumber,
      });
      alert("Profile saved successfully!");
    },
  },
};
</script>

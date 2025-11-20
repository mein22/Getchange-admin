<template>
  <div class="bg-white rounded-md shadow-sm p-6">
    <!-- Tabs -->
    <div class="flex space-x-26 border-b border-gray-200">
      <RouterLink
        v-for="tab in tabs"
        :key="tab.name"
        :to="tab.route"
        class="relative pb-2 text-sm font-semibold"
        :class="{
          'text-[#013C61]': isActive(tab.route),
          'text-gray-500': !isActive(tab.route),
        }"
      >
        {{ tab.name }}
        <span
          v-if="isActive(tab.route)"
          class="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#2BDA53] rounded-full"
        ></span>
      </RouterLink>
    </div>

    <!-- Subpage -->
    <div class="pt-6">
      <RouterView />
    </div>
  </div>
</template>

<script>
export default {
  name: "SettingsPage",
  data() {
    return {
      tabs: [
        { name: "Profile", route: "/settings/profile" },
        { name: "Password", route: "/settings/password" },
        { name: "Store Information", route: "/settings/store-info" },
        { name: "Billing Information", route: "/settings/billing" },
        { name: "Invoice History", route: "/settings/invoices" },
      ],
    };
  },
  methods: {
    isActive(route) {
      return this.$route.path === route;
    },
  },
};
</script>

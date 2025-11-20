<template>
  <div
    class="bg-[#FFFFFF] pl-6 w-full pr-20 h-20 text-center flex justify-between items-center space-x-6 relative"
  >
    <img :src="getchange" alt="getchange-logo" />

    <div class="flex items-center space-x-3 relative">
      <div class="size-10 rounded-full bg-[#6A7E8A]"></div>

      <span class="text-sm font-medium text-[#013C61]">
        Hi, {{ displayName }}
      </span>

      <!-- Arrow Dropdown Toggle -->
      <div class="relative">
        <img
          :src="arrowdown"
          alt="arrow"
          class="cursor-pointer"
          @click="toggleDropdown"
        />

        <!-- Dropdown Menu -->
        <div
          v-if="isDropdownVisible"
          class="absolute right-0 top-full mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
        >
          <div
            v-for="(item, index) in dropdowns"
            :key="index"
            @click="handleDropdown(item)"
            class="flex items-center space-x-3 px-4 py-2 hover:bg-gray-100 cursor-pointer"
          >
            <img :src="item.src" alt="icon" class="w-4 h-4" />
            <span>{{ item.label }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<script>
import getchange from "../assets/icons/getchange.png";
import arrowdown from "../assets/icons/arrow-down.png";
import logoutIcon from "../assets/icons/log-out.png";
import walletIcon from "../assets/icons/wallet.png"; 
import settingsIcon from "../assets/icons/settings.png"; 

export default {
  name: "DashboardHeader",
  data() {
    return {
      getchange,
      arrowdown,
      isDropdownVisible: false,
      user: null,
      dropdowns: [
        { src: walletIcon, label: "Wallet History", action: "history" },
        { src: settingsIcon, label: "Settings", action: "settings" },
        { src: logoutIcon, label: "Logout", action: "logout" },
      ],
    };
  },
  computed: {
    displayName() {
      if (this.user?.email) {
        return this.user.email.split("@")[0];
      }
      return "Guest";
    },
  },
  created() {
    const userData = localStorage.getItem("userData");
    if (userData) {
      this.user = JSON.parse(userData);
    }
  },
  methods: {
    toggleDropdown() {
      this.isDropdownVisible = !this.isDropdownVisible;
    },
    handleDropdown(item) {
      switch (item.action) {
        case "logout":
          this.logout();
          break;
        case "history":
          this.$router.push("/history");
          break;
        case "settings":
          this.$router.push("/settings");
          break;
      }
      this.isDropdownVisible = false;
    },
    logout() {
      localStorage.removeItem("userData");
      this.$router.push("/login");
    },
  },
};
</script>

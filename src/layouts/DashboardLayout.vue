<template>
  <div class="flex bg-gray-200 min-h-screen">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Main content area -->
    <div class="flex-1 flex flex-col">
      <!-- Header -->
      <Header />

      <!-- Dashboard + Widget -->
      <div class="flex flex-row w-full h-full px-12 mt-16 ml-12 gap-6">
        <!-- Dashboard content -->
        <div class="flex-1 bg-white rounded-md shadow-sm p-6 overflow-auto">
          <RouterView />
        </div>

        <!-- Getchange Widget -->
        <div v-if="$route.path === '/dashboard'" class="w-[350px]">
          <GetchangeWidget />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Sidebar from "../components/Sidebar.vue";
import Header from "../components/Header.vue";
import GetchangeWidget from "../components/GetchangeWidget.vue";

export default {
  name: "DashboardLayout",
  components: {
    Sidebar,
    Header,
    GetchangeWidget,
  },
};
</script>



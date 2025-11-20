<template>
  <div class="flex bg-gray-200 min-h-screen">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Main content area -->
    <div class="flex-1 flex flex-col">
      <!-- Header -->
      <Header />

      <!-- Settings content -->
      <div class="flex flex-col w-full h-full px-50 mt-16 ml-12">
        <RouterView /> 
      </div>
    </div>
  </div>
</template>

<script>
import Sidebar from "../components/Sidebar.vue";
import Header from "../components/Header.vue";

export default {
  name: "SettingsLayout",
  components: { Sidebar, Header },
};
</script>

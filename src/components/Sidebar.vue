<template>
  <div class="h-screen w-20 bg-[#FFFFFF] pt-40">
    <div class="space-y-20">
      <RouterLink
        v-for="route in routes"
        :key="route.path"
        :to="route.path"
        class="flex flex-col items-center justify-center border-l-4"
        :class="isActive(route.path) ? 'border-l-[#2BDA53]' : 'border-l-transparent'"
      >
        <component
          class="size-6 transition-colors duration-200"
          :is="route.icon"
          :style="{ color: isActive(route.path) ? '#2BDA53' : '#013C61' }"
        />
      </RouterLink>
    </div>
  </div>
</template>

<script>
import HomeIcon from '../components/icons/HomeIcon.vue'
import PeopleIcon from '../components/icons/PeopleIcon.vue'
import CardIcon from '../components/icons/CardIcon.vue'

export default {
  name: "Sidebar",
  data() {
    return {
      routes: [
        { path: '/dashboard', icon: HomeIcon, },
        { path: '/employee', icon: PeopleIcon, },
        { path: '/cards', icon: CardIcon, },
      ]
    }
  },
  methods: {
    isActive(path) {
      return this.$route.path === path
    }
  }
}
</script>


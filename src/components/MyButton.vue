<template>
  <button
    :class="[
      'rounded-md font-semibold transition duration-200 ease-in-out focus:outline-none',
      variantClass,
      sizeClass,
    ]"
    :type="type"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script>
export default {
  name: "MyButton",
  props: {
    variant: {
      type: String,
      default: "primary", 
    },
    size: {
      type: String,
      default: "md", 
    },
    type: {
      type: String,
      default: "button",
    },
  },
  computed: {
    variantClass() {
      switch (this.variant) {
        case "primary":
          return "bg-[#2BDA53] text-white hover:bg-[#27c84c]";
        case "secondary":
          return "bg-[#013C61] text-white hover:bg-[#002a44]";
        case "outline":
          return "border border-[#013C61] text-[#013C61] bg-transparent hover:bg-[#013C61] hover:text-white";
        default:
          return "";
      }
    },
    sizeClass() {
      switch (this.size) {
        case "sm":
          return "py-1 px-3 text-sm w-15 h-15";
        case "md":
          return "py-2 px-4 text-base";
        case "lg": 
          return "w-[210px] py-2 text-lg";
        default: 
          return "";
      }
    },
  },
};
</script>


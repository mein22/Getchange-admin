<template>
  <div class="flex flex-col w-full h-full px-50 mt-16 ml-12">
    <div class="space-y-4">
        <div class="flex justify-between items-center">
          <p class="px-4 text-[#013C61] font-bold">All Transactions</p>
          <div class="flex items-center justify-center gap-2">
            <p><span class="border border-[#013C611A] px-1">1</span> of 8</p>
            <img class="w-4 h-4 mt-1 cursor-pointer" :src="arrowLeft" />
            <img class="w-4 h-4 mt-1 cursor-pointer" :src="arrowRight" />
          </div>
        </div>

        <div class="pl-4 space-y-2">
          <!-- Table Header -->
          <div class="w-full  text-[#013C61] grid grid-cols-6 font-semibold">
            <p>#</p>
            <p>DESCRIPTION</p>
            <p>DATE</p>
            <p>TIME</p>
            <p>STAFF</p>
            <p>AMOUNT</p>
          </div>

          <!-- Table Rows -->
          <div
            v-for="n in 6"
            :key="n"
            class="w-full text-[#6A7E8A] grid grid-cols-6 py-2 bg-slate-50 rounded-sm"
          >
            <p>{{ n }}</p>
            <p>Top for 081359491**</p>
            <p>06 Aug 2019</p>
            <p>12:24PM</p>
            <p>Admin</p>
            <p>NGN300.00</p>
          </div>
        </div>
      </div>
  </div>
</template>

<script>
    export default {
        name: "WalletHistory",
        
    }
</script>


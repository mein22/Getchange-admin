<template>
  <div class="relative w-full h-full px-8 py-8">
    <!-- Top up Modal -->
    <div
      v-if="topUpModal"
      class="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
    >
      <div
        class="bg-white p-8 rounded-lg h-[380px] w-[450px] shadow-md relative"
      >
        <button
          class="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-lg"
          @click="closeTopUpModal"
        >
          &times;
        </button>
        <h3 class="text-lg font-semibold text-[#013C61] md-6">
          Top up your store wallet
        </h3>

        <form @submit="coontrolTopUp">
          <div class="space-y-6 pt-6">
            <!-- Amount -->
            <div>
              <input
                v-model="amount"
                type="text"
                placeholder="Enter Amount"
                class="w-full border-b border-gray-300 outline-none py-1 text-sm"
              />
            </div>

            <!-- Card Number -->
            <div>
              <input
                v-model="cardNumber"
                type="text"
                placeholder="Card Number"
                class="w-full border-b border-gray-300 outline-none py-1 text-sm"
              />
            </div>

            <!-- Expiry + CVV -->
            <div class="grid grid-cols-2 gap-4">
              <input
                v-model="expiryDate"
                type="text"
                placeholder="Expiry Date (MM/YY)"
                class="w-full border-b border-gray-300 outline-none py-1 text-sm"
              />
              <input
                v-model="cvv"
                type="text"
                placeholder="CVV"
                class="w-full border-b border-gray-300 outline-none py-1 text-sm"
              />
            </div>

            <!-- Checkbox and Button -->
            <div class="flex justify-between items-center pt-4">
              <label class="flex items-center space-x-2 text-sm">
                <input type="checkbox" />
                <span>Use saved debit card</span>
              </label>

              <MyButton type="submit" variant="primary" size="md">
                Create Wallet
              </MyButton>
            </div>
          </div>
        </form>
      </div>
    </div>

    <!-- OTP Modal -->
    <div
      v-if="openOtpModal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <div
        class="bg-white p-10 rounded-lg h-[380px] w-[450px] shadow-md relative"
      >
        <!-- Close Button -->
        <button
          @click="closeOtpModal"
          class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl"
        >
          &times;
        </button>

        <!-- Back Button -->
        <button
          @click="closeOtpModal"
          class="flex items-center space-x-2 text-[#2BDA53] mb-6"
        >
          <img src="../assets/icons/back-right-arrow.png" class="w-4 h-4" />
          <span>Back</span>
        </button>

        <!-- Title -->
        <h2 class="text-center text-[#013C61] text-xl font-bold mb-8">
          Kindly enter customer unique IOU<br />code to validate their voucher
        </h2>

        <!-- OTP boxes -->
        <div class="flex justify-center gap-4 mb-4">
          <input
            v-for="n in 6"
            :key="n"
            maxlength="1"
            class="w-12 h-12 border border-gray-300 rounded-md text-center text-xl outline-none"
            v-model="otp[n - 1]"
          />
        </div>

        <!-- Error message -->
        <p class="text-center text-sm text-red-500">
          Error: code not associated with customer's phone number
        </p>
      </div>
    </div>

    <!-- History Modal -->
    <div
      v-if="historyModal"
      class="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
    >
      <div class="bg-white w-[650px] p-8 rounded-lg shadow-lg relative">
        <!-- Close Button -->
        <button
          class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl"
          @click="closeHistoryModal"
        >
          &times;
        </button>

        <!-- Phone Number div -->
        <div
          class="bg-[#2BDA53] text-white text-center text-2xl font-bold py-4 rounded-md mb-6"
        >
          {{ phoneNumber }}
        </div>

        <!-- Table -->
        <div>
          <div class="grid grid-cols-3 font-semibold text-[#013C61] mb-3">
            <p>DESCRIPTION</p>
            <p>DATE</p>
            <p>STATUS</p>
          </div>

          <div
            v-for="(item, i) in historyData"
            :key="i"
            class="grid grid-cols-3 items-center text-sm text-gray-700 py-2"
          >
            <p>{{ item.description }}</p>
            <p>{{ item.date }}</p>

            <p
              :class="[
                'px-2 py-1 rounded-sm text-white text-xs w-fit',
                item.statusColor,
              ]"
            >
              {{ item.status }}
            </p>
          </div>
           <select class="border border-gray-300 rounded px-2 py-1 text-xs">
              <option>Change status</option>
              <option>Redeemed</option>
              <option>Pending</option>
            </select>
        </div>
      </div>
    </div>

    <!-- Page Content -->
    <div class="space-y-6 transition duration-200">
      <!-- Wallet Info -->
      <div
        class="flex items-center bg-slate-50 p-4 text-[#013C61] justify-between rounded-md shadow-sm"
      >
        <p class="font-semibold">Store Wallet</p>
        <div class="flex space-x-1 items-center">
          <img class="w-2.5 h-2.5 mt-1" :src="naira" alt="naira icon" />
          <p class="font-semibold text-2xl">2,500</p>
        </div>
        <MyButton variant="primary" size="lg" @click="openTopUpModal">
          Top up wallet
        </MyButton>
      </div>

      <!-- Total Disbursed -->
      <div
        class="flex items-center bg-slate-50 p-4 text-[#013C61] justify-between rounded-md shadow-sm"
      >
        <p class="font-semibold">Total Disbursed</p>
        <div class="flex space-x-1 pr-6">
          <img class="w-2.5 h-2.5 mt-1" :src="naira" alt="naira icon" />
          <p class="font-semibold text-2xl">2,500</p>
        </div>
        <MyButton variant="outline" size="lg" @click="openHistoryModal">
          View History
        </MyButton>
      </div>

      <!-- Recent Activities -->
      <div class="space-y-4">
        <div class="flex justify-between items-center">
          <p class="px-4 text-[#013C61] font-semibold">Recent Activities</p>
          <div class="flex items-center justify-center gap-2">
            <p><span class="border border-[#013C611A] px-1">1</span> of 8</p>
            <img class="w-4 h-4 mt-1 cursor-pointer" :src="arrowLeft" />
            <img class="w-4 h-4 mt-1 cursor-pointer" :src="arrowRight" />
          </div>
        </div>

        <div class="pl-4 space-y-2">
          <!-- Table Header -->
          <div class="w-full text-[#013C61] grid grid-cols-6 font-semibold">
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
            <p>Wallet top up</p>
            <p>06 Aug 2019</p>
            <p>12:24PM</p>
            <p>Admin</p>
            <p>NGN2000.00</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import naira from "../assets/icons/naira.png";
import arrowLeft from "../assets/icons/arrow-left.png";
import arrowRight from "../assets/icons/arrow-right.png";

export default {
  name: "Dashboard",
  data() {
    return {
      naira,
      arrowLeft,
      arrowRight,
      otp: ["", "", "", "", "", ""],
      topUpModal: false,
      openOtpModal: false,
      amount: "",
      cardNumber: "",
      expiryDate: "",
      cvv: "",
      historyModal: false,
      phoneNumber: "08012345678",

      historyData: [
        {
          description: "NGN65 Airtime",
          date: "08 Aug, 2019",
          status: "Redeemed as airtime",
          statusColor: "bg-red-500",
        },
        {
          description: "SAM***G (NGN5000)",
          date: "06 Aug, 2019",
          status: "Change status",
          statusColor: "bg-yellow-500",
        },
        {
          description: "BIM***R (NGN1000)",
          date: "06 Aug, 2019",
          status: "Redeemed as voucher",
          statusColor: "bg-red-500",
        },
        {
          description: "NGN70 Airtime",
          date: "06 Aug, 2019",
          status: "Redeemed as airtime",
          statusColor: "bg-red-500",
        },
        {
          description: "NGN30 Airtime",
          date: "06 Aug, 2019",
          status: "Redeemed as airtime",
          statusColor: "bg-red-500",
        },
      ],
    };
  },
  methods: {
    openTopUpModal() {
      this.topUpModal = true;
    },
    closeTopUpModal() {
      this.topUpModal = false;
    },
    coontrolTopUp() {
      this.topUpModal = false;
      this.openOtpModal = true;
    },
    closeOtpModal() {
      this.openOtpModal = false;
    },
    openHistoryModal() {
      this.historyModal = true;
    },
    closeHistoryModal() {
      this.historyModal = false;
    }
  },
};
</script>




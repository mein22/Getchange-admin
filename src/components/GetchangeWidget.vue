<template>
  <div class="w-full space-y-4 bg-[#013C61] p-4 rounded-md">
    <p class="text-white text-sm mt-2">GETCHANGE WIDGET</p>

    <div class="flex gap-4 pt-2 text-[#FFFFFF80]">
      <p class="mt-2">Amount</p>
      <div class="w-full flex flex-col">
        <input
          class="w-full text-white outline-none bg-transparent border-b border-b-[#FFFFFF6A]"
          type="text"
          v-model="amount"
        />

        <div class="flex justify-between my-4">
          <div
            v-for="option in options"
            :key="option"
            class="flex items-center space-x-2"
          >
            <div
              @click="selectedOption = option"
              :class="[
                'flex items-center justify-center size-3 border rounded-full',
                { 'bg-[#2BDA53]': selectedOption === option },
              ]"
            >
              <p
                :class="[
                  'size-1.5 rounded-full',
                  {
                    'bg-[#2BDA53]': selectedOption === option,
                    'bg-transparent': selectedOption !== option,
                  },
                ]"
              ></p>
            </div>
            <p>{{ option }}</p>
          </div>
        </div>
      </div>
    </div>

    <div>
      <input
        class="w-full text-white text-3xl outline-none bg-transparent"
        type="text"
        v-model="calculator"
        readonly
      />
    </div>
  </div>

  <!-- calculator -->
  <div class="w-full border-b-2 border-b-[#013C611A]">
    <div class="grid grid-cols-4 text-[#013C61]">
      <button
        v-for="(key, index) in keys"
        :key="index"
        class="w-full h-[65px] text-xl"
        :class="{ 'bg-[#2BDA5333]': isOperator(key) }"
        @click="handleKeyClick(key)"
      >
        <img
          v-if="key === 'DEL'"
          :src="Delete"
          alt="delete icon"
          class="mx-auto"
        />
        <span v-else>{{ key }}</span>
      </button>
    </div>
  </div>

  <!-- buttons -->
  <div class="flex items-center justify-center gap-4 flex-col mt-8">
    <MyButton variant="outline" size="lg" @click="openIouSuccess"
      >Query</MyButton
    >
    <MyButton variant="primary" size="lg" @click="openRechargeSuccess"
      >Generate</MyButton
    >
  </div>

  <!-- IOU Success modal -->
  <div
    v-if="showIouSuccessModal"
    class="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
  >
    <div
      class="bg-white p-8 rounded-lg shadow-md w-[400px] h-[300px] text-center pt-24"
    >
      <h3 class="text-lg font-semibold text-[#013C61] mb-5">
        IOU Voucher reedemed successfully
      </h3>
      <MyButton variant="primary" size="sm" @click="closeIou"><img src="../assets/icons/Verify-Icon.png" alt=""></MyButton>
    </div>
  </div>

  <!-- Recharge Successful Modal -->
  <div
    v-if="showRechargeSuccessModal"
    class="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
  >
    <div
      class="bg-white p-8 rounded-lg shadow-md w-[400px] h-[300px] text-center pt-24"
    >
      <h3 class="text-lg font-semibold text-[#013C61] mb-5">
        Recharge Successful
      </h3>
      <p>The transfer of NGN200 to 08012345678 was successful</p>
      <MyButton variant="primary" size="sm" @click="closeRecharge">OK</MyButton>
    </div>
  </div>
</template>

<script>
import Delete from "../assets/icons/delete.png";

export default {
  data() {
    return {
      Delete,
      amount: "",
      calculator: "",
      options: ["Airtime", "IOU Voucher"],
      selectedOption: "Airtime",
      keys: ["C", "<", ">", "DEL", 1, 2, 3, "*", 4, 5, 6, "#", 7, 8, 9, 0],
      showIouSuccessModal: false,
      showRechargeSuccessModal: false,
    };
  },

  watch: {
    amount(value) {
      this.amount = value.replace(/[^0-9]/g, "");
    },
    calculator(value) {
      this.calculator = value.replace(/[^0-9]/g, "");
    },
  },

  methods: {
    handleKeyClick(key) {
      if (key === "C") {
        // Clear all
        this.calculator = "";
      } else if (key === "DEL") {
        // Delete last character
        this.calculator = this.calculator.slice(0, -1);
      } else if (typeof key === "number") {
        // Add number to calculator
        this.calculator += key.toString();
      }
    },
    isOperator(key) {
      // highlight operator buttons with green background
      return ["C", "<", ">", "*", "#", "DEL", 0].includes(key);
    },
    openIouSuccess() {
      this.showIouSuccessModal = true;
    },
    openRechargeSuccess() {
      this.showRechargeSuccessModal = true;
    },
    closeIou() {
      this.showIouSuccessModal = false;
    },
    closeRecharge() {
      this.showRechargeSuccessModal = false;
    },
  },
};
</script>

<template>
  <div class="flex flex-col p-8 bg-gray-100 min-h-screen">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-lg font-semibold text-[#013C61]">Debit Cards</h2>
      <MyButton variant="primary" size="lg" @click="openAddCardModal"
        >Add New</MyButton
      >
    </div>

    <!-- Cards List -->
    <div class="grid grid-cols-3">
      <div
        v-for="(card, index) in cards"
        :key="index"
        class="bg-white w-[280px] h-[180px] rounded-lg shadow p-4 mb-4"
      >
        <p class="text-sm text-gray-500 mb-4">
          **** **** **** {{ card.cardNumber.slice(-4) }}
        </p>

        <div class="flex justify-between items-center">
          <div>
            <p class="text-xs text-gray-400">Card Holder</p>
            <p class="text-sm font-semibold text-[#013C61]">Joshua Bakare</p>
            <p class="text-xs text-gray-400 mt-1">{{ card.expiryDate }}</p>
          </div>

          <img
            src="../assets/icons/mastercard.png"
            alt="mastercard"
            class="w-10 h-10"
          />
        </div>
      </div>
    </div>

    <!-- Add Card Modal -->
    <div
      v-if="showAddCardModal"
      class="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
    >
      <div class="bg-white p-8 rounded-lg w-[400px] shadow-md relative">
        <button
          class="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-lg"
          @click="closeAddCardModal"
        >
          &times;
        </button>
        <h3 class="text-lg font-semibold text-[#013C61] mb-6">
          Add a debit card
        </h3>

        <form @submit.prevent="handleAddCard">
          <div class="space-y-6">
            <input
              v-model="cardNumber"
              type="text"
              placeholder="Card Number"
              class="w-full border-b border-gray-300 outline-none py-1 text-sm"
            />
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

          <div class="flex justify-center mt-8">
            <MyButton type="submit" variant="primary" size="lg"
              >Add Card</MyButton
            >
          </div>
        </form>
      </div>
    </div>

    <!-- Success Modal -->
    <div
      v-if="showSuccessModal"
      class="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
    >
      <div
        class="bg-white p-8 rounded-lg shadow-md w-[400px] h-[300px] text-center pt-24"
      >
        <h3 class="text-lg font-semibold text-[#013C61] mb-5">
          Card added successfully!
        </h3>
        <MyButton variant="primary" size="sm" @click="closeSuccessModal"
          >OK</MyButton
        >
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      showAddCardModal: false,
      showSuccessModal: false,
      cardNumber: "",
      expiryDate: "",
      cvv: "",
      cards: [],
    };
  },
  methods: {
    openAddCardModal() {
      this.showAddCardModal = true;
    },
    closeAddCardModal() {
      this.showAddCardModal = false;
    },
    handleAddCard() {
      // Add card only here
      this.cards.push({
        cardNumber: this.cardNumber,
        expiryDate: this.expiryDate,
        cvv: this.cvv,
      });

      // Clear inputs
      this.cardNumber = "";
      this.expiryDate = "";
      this.cvv = "";

      // Switch modals
      this.showAddCardModal = false;
      this.showSuccessModal = true;
    },
    closeSuccessModal() {
      this.showSuccessModal = false;
    },
  },
};
</script>

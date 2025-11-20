<template>
  <div class="flex justify-between items-start">
    <h1 class="text-lg font-bold">Employees</h1>
    <!-- Add New Button -->
    <MyButton variant="primary" size="md" @click="addNewModal">
      Add New
    </MyButton>
  </div>
  <div class="w-full p-6 bg-[#F8FAFC] min-h-screen">
    <!-- Header Section -->
    <div class="bg-white rounded-lg shadow-sm p-6">
      <div class="flex justify-between items-start">
        <div>
          <h2 class="text-[#013C61] text-lg font-bold">Josh Bakery Ventures</h2>
        </div>
        <p class="text-[#013C61] text-sm">62, Bode Thomas, Surulere, Lagos</p>
      </div>

      <!-- Actions Row -->
      <div class="flex items-center justify-between mt-6">
        <div class="flex items-center gap-3">
          <!-- Role Filter -->
          <select
            v-model="selectedRole"
            class="border border-[#E6E7EB] rounded-[4px] px-3 py-2 text-[#013C61] outline-none"
          >
            <option value="">Change role</option>
            <option value="Admin">Admin</option>
            <option value="Staff">Staff</option>
          </select>

          <!-- Change Button -->
          <MyButton variant="primary" size="md"> Change </MyButton>

          <!-- Search -->
          <div
            class="flex items-center border border-[#E6E7EB] rounded-[4px] px-3 py-2"
          >
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Enter staff name here..."
              class="outline-none text-sm text-[#013C61] w-[200px]"
            />
            <img src="../assets/icons/search.png" alt="search-icon" />
          </div>
        </div>

        <div class="flex items-center justify-center gap-2">
          <p><span class="border border-[#013C61] px-1">1</span> of 2</p>
          <img
            class="w-4 h-4 mt-1 cursor-pointer"
            src="../assets/icons/arrow-left.png"
          />
          <img
            class="w-4 h-4 mt-1 cursor-pointer"
            src="../assets/icons/arrow-right.png"
          />
        </div>
      </div>

      <!-- Table -->
      <div class="mt-8">
        <EmployeeTable
          :employees="filteredEmployees"
          @delete="deleteEmployee"
        />
      </div>
    </div>
  </div>

  <!-- Add New Modal -->
  <div
    v-if="addNew"
    class="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
  >
    <div class="bg-white p-8 rounded-lg shadow-lg relative w-[400px] h-[355px]">
      <!-- Close Button -->
      <button
        class="absolute top-5 right-5 text-gray-400 hover:text-gray-600 text-2xl"
        @click="closeAddNewModal"
      >
        &times;
      </button>

      <!-- Title -->
      <h3 class="text-xl font-bold text-[#013C61] text-center">
        Add a new member of your team
      </h3>

      <!-- Form -->
      <form @submit.prevent="submitNewMember">
        <div class="space-y-10">
          <!-- Email -->
          <div class="pt-4">
            <input
              v-model="email"
              type="email"
              placeholder="Email"
              class="w-full border-b border-gray-300 outline-none py-2 text-sm"
            />
          </div>

          <!-- Phone Number -->
          <div>
            <input
              v-model="phone"
              type="text"
              placeholder="Phone Number"
              class="w-full border-b border-gray-300 outline-none py-2 text-sm"
            />
          </div>

          <!-- Assign Role -->
          <div>
            <select
              placeholder="assign role"
              v-model="newRole"
              class="w-full border-b border-gray-300 outline-none py-2 text-sm bg-transparent"
            >
              <option value="">Assign Role</option>
              <option value="Admin">Admin</option>
              <option value="Staff">Staff</option>
            </select>
          </div>

          <!-- Submit Button -->
          <div class="flex justify-end">
            <MyButton variant="primary" size="md" type="submit">
              Send Invite
            </MyButton>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import EmployeeTable from "../components/EmployeeTable.vue";

export default {
  name: "Employees",
  components: { EmployeeTable },
  data() {
    return {
      selectedRole: "",
      searchQuery: "",
      addNew: false,
      email: "",
      phone: "",
      newRole: "",
      employees: [
        {
          id: 1,
          firstName: "Joshua",
          lastName: "Bakare",
          email: "josh.bakery@gmail.com",
          phone: "+2348012345678",
          role: "Admin",
        },
        {
          id: 2,
          firstName: "Jane",
          lastName: "Clement",
          email: "josh.bakery@gmail.com",
          phone: "+2348012345678",
          role: "Staff",
        },
        {
          id: 3,
          firstName: "Hannah",
          lastName: "Johnson",
          email: "josh.bakery@gmail.com",
          phone: "+2348012345678",
          role: "Staff",
        },
        {
          id: 4,
          firstName: "John",
          lastName: "Ngoka",
          email: "josh.bakery@gmail.com",
          phone: "+2348012345678",
          role: "Staff",
        },
        {
          id: 5,
          firstName: "Omotayo",
          lastName: "Adeleke",
          email: "josh.bakery@gmail.com",
          phone: "+2348012345678",
          role: "Staff",
        },
        {
          id: 6,
          firstName: "Gloria",
          lastName: "Amadi",
          email: "josh.bakery@gmail.com",
          phone: "+2348012345678",
          role: "Staff",
        },
      ],
    };
  },
  computed: {
    filteredEmployees() {
      return this.employees.filter((emp) => {
        const matchesRole =
          this.selectedRole === "" || emp.role === this.selectedRole;
        const matchesSearch =
          emp.firstName
            .toLowerCase()
            .includes(this.searchQuery.toLowerCase()) ||
          emp.lastName.toLowerCase().includes(this.searchQuery.toLowerCase());
        return matchesRole && matchesSearch;
      });
    },
  },
  methods: {
    deleteEmployee(id) {
      this.employees = this.employees.filter((emp) => emp.id !== id);
    },
    addNewModal() {
      this.addNew = true;
    },
    closeAddNewModal() {
      this.addNew = false;
    },
    submitNewMember() {
  if (!this.email || !this.phone || !this.newRole) {
    alert("Please fill all fields");
    return;
  }

  // handle real submission here
  console.log({
    email: this.email,
    phone: this.phone,
    role: this.newRole,
  });

  this.closeAddNewModal();
}
  },
};
</script>

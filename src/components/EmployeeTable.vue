<template>
  <table class="w-full border-collapse mt-2">
    <thead>
      <tr class="text-left text-[#013C61] border-b border-[#E6E7EB]">
        <th class="py-3 px-2"><input type="checkbox" /></th>
        <th class="py-3 px-2 text-sm">FIRST NAME</th>
        <th class="py-3 px-2 text-sm">LAST NAME</th>
        <th class="py-3 px-2 text-sm">EMAIL</th>
        <th class="py-3 px-2 text-sm">PHONE</th>
        <th class="py-3 px-2 text-sm">ROLE</th>
        <th class="py-3 px-2 text-sm"></th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="employee in employees"
        :key="employee.id"
        class="border-b border-[#E6E7EB] hover:bg-[#F9FAFB] text-[#013C61]"
      >
        <td class="py-3 px-2">
          <input type="checkbox" />
        </td>
        <td class="py-3 px-2 text-sm">{{ employee.firstName }}</td>
        <td class="py-3 px-2 text-sm">{{ employee.lastName }}</td>
        <td class="py-3 px-2 text-sm">{{ employee.email }}</td>
        <td class="py-3 px-2 text-sm">{{ employee.phone }}</td>
        <td class="py-3 px-2 text-sm">{{ employee.role }}</td>
        <td class="py-3 px-2 text-center">
          <button @click="openDeleteModal(employee)">
            <img src="../assets/icons/trash.png" alt="">
          </button>
        </td>
      </tr>
    </tbody>
  </table>

  <!-- Delete Modal -->
   <div
      v-if="showModal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <div class="bg-white p-8 rounded-lg w-[400px] h-[300px] shadow-lg text-center">
        <h2 class="text-xl font-semibold text-[#013C61] mb-3">Delete Employee</h2>

        <p class="text-gray-600 mb-6">
          Are you sure you want to delete <br />
          <span class="font-medium">
            {{ selectedEmployee?.firstName }} {{ selectedEmployee?.lastName }}
          </span>?
        </p>

        <div class="flex justify-center gap-6 pt-14">
          <MyButton
            variant="outline"
            size="md"
            @click="showModal = false"
          >
            No, Cancel
          </MyButton>

          <MyButton
            variant="primary"
            size="md"
            @click="confirmDelete"
          >
            Yes, Delete
          </MyButton>
        </div>
      </div>
    </div>

</template>

<script>
export default {
  name: "EmployeeTable",

  props: {
    employees: {
      type: Array,
      required: true,
    },
  },

  data() {
    return {
      showModal: false,
      selectedEmployee: null,
    };
  },

  methods: {
    openDeleteModal(employee) {
      this.selectedEmployee = employee;
      this.showModal = true;
    },

    confirmDelete() {
      this.$emit("delete", this.selectedEmployee.id);
      this.showModal = false;
      this.selectedEmployee = null;
    },
  },
};
</script>

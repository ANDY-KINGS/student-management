import { ref } from 'vue';
import api from '../services/api';
import { toast } from 'vue3-toastify';

export function useStudents() {
    const students = ref([]);
    const loading = ref(false);
    const pagination = ref({});

    const fetchStudents = async (page = 1, search = '') => {
        loading.value = true;
        try {
            const response = await api.get(`/students?page=${page}&search=${search}`);
            students.value = response.data.data;
            pagination.value = {
                current_page: response.data.current_page,
                last_page: response.data.last_page,
                total: response.data.total
            };
        } catch (error) {
            toast.error('Failed to load students');
        } finally {
            loading.value = false;
        }
    };

    const addStudent = async (student) => {
        try {
            await api.post('/students', student);
            toast.success('Student added successfully!');
            return { success: true };
        } catch (error) {
            if (error.response?.status === 422) {
                return { success: false, errors: error.response.data.errors };
            }
            toast.error(error.response?.data?.message || 'Failed to add student');
            return { success: false };
        }
    };

    const updateStudent = async (id, student) => {
        try {
            await api.put(`/students/${id}`, student);
            toast.success('Student updated successfully!');
            return { success: true };
        } catch (error) {
            if (error.response?.status === 422) {
                return { success: false, errors: error.response.data.errors };
            }
            toast.error(error.response?.data?.message || 'Failed to update student');
            return { success: false };
        }
    };

    const deleteStudent = async (id) => {
        if (!confirm('Are you sure you want to delete this student?')) return false;
        try {
            await api.delete(`/students/${id}`);
            toast.success('Student deleted successfully!');
            return true;
        } catch (error) {
            toast.error('Failed to delete student');
            return false;
        }
    };

    return {
        students,
        loading,
        pagination,
        fetchStudents,
        addStudent,
        updateStudent,
        deleteStudent
    };
}

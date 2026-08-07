import axiosInstance from "../utils/axiosConfig";

const authService = {
    // Authenticate credentials
    login: async (email, password) => {
        const response = await axiosInstance.post("/auth/login", { email, password });
        return response.data;
    },

    googleLogin: async (credential) => {
        const response = await axiosInstance.post("/auth/google-login", { credential });
        return response.data;
    },

    // Register user account details
    register: async (name, email, password, phone) => {
        const response = await axiosInstance.post("/auth/register", { name, email, password, phone });
        return response.data;
    },

    // Fetch user profile settings
    getProfile: async () => {
        const response = await axiosInstance.get("/auth/profile");
        return response.data;
    },

    // Update user profile metadata settings
    updateProfile: async (profileData) => {
        const response = await axiosInstance.put("/auth/profile", profileData);
        return response.data;
    },

    // Modify user passwords
    changePassword: async (currentPassword, newPassword) => {
        const response = await axiosInstance.put("/auth/change-password", { currentPassword, newPassword });
        return response.data;
    },

    // Upload profile image file using Multer (Unit 6 FSD-2)
    uploadImage: async (formData) => {
        const response = await axiosInstance.post("/upload", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
        return response.data;
    }
};

export default authService;

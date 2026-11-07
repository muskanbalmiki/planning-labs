// const API_URL = "http://localhost:5000/api";

// export const getServices = async () => {
//     try {
//         const response = await fetch(`${API_URL}/services`);

//         if (!response.ok) {
//             throw new Error("Failed to fetch services");
//         }

//         return await response.json();
//     } catch (error) {
//         console.error("Services API Error:", error);
//         throw error;
//     }
// };

// Backend address (no "/api" at the end).
// On your computer it uses localhost. On the live site it uses VITE_API_URL.
export const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// All API calls use this
export const API_URL = `${BASE_URL}/api`;

// For uploaded images and videos:
// "/uploads/abc.jpg" -> "https://your-backend.com/uploads/abc.jpg"
// Full links and normal project images are left as they are.
export const mediaUrl = (u = "") =>
    typeof u === "string" && u.startsWith("/uploads") ? BASE_URL + u : u;

export const getServices = async () => {
    try {
        const response = await fetch(`${API_URL}/services`);

        if (!response.ok) {
            throw new Error("Failed to fetch services");
        }

        return await response.json();
    } catch (error) {
        console.error("Services API Error:", error);
        throw error;
    }
};
import axios from "axios"

const api=axios.create({
    baseURL:process.env.REACT_BACKEND_URL || "http://localhost:5001"
})
// users
export const googleAuth = (code) => api.get(`/user/google?code=${encodeURIComponent(code)}`);

// comment

export const CommentAdd = (code) => api.post(`/comment/:id`);
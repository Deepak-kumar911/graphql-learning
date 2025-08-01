export const loginTokenKey = "token"
export const getToken = (key) => localStorage.getItem(key)
export const setToken = (key,value) => localStorage.setItem(key,value)
export const removeToken = (key) => localStorage.removeItem(key)
import React, { createContext, useContext, useState } from 'react'

export const AuthContext = createContext()

export default function AuthProvider({ children }) {
  const initalAuthuser = localStorage.getItem("Users")
  const [authuser, setAuthuser] = useState(
    initalAuthuser && initalAuthuser !== "undefined"
      ? JSON.parse(initalAuthuser)
      : undefined
  )

  return (
    <AuthContext.Provider value={[authuser, setAuthuser]}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

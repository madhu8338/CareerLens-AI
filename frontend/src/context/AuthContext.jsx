
import {
  createContext,
  useContext,
  useState
} from "react";

import {
  loginUser,
  getProfile
} from "../services/api";

const AuthContext = createContext(null);


export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);


  const login = async (credentials) => {

    const response = await loginUser(credentials);

    const profile = await getProfile(response.data.token);

    const userData = {

      ...response.data,

      ...profile.data,

      token: response.data.token,

      role: profile.data?.role
        || response.data?.role
        || "USER"

    };

    setUser(userData);

    return userData;

  };


  const logout = () => {

    setUser(null);

  };


  return (

    <AuthContext.Provider
      value={{
        user,
        login,
        logout
      }}
    >

      {children}

    </AuthContext.Provider>

  );

}


export function useAuth() {

  return useContext(AuthContext);

}

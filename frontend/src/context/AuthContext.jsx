import React, {
  createContext,
  useEffect,
  useState
} from "react";
import axios from "axios";

export const AuthDataContext = createContext();

const AuthContext = ({ children }) => {
  const serverUrl = "http://localhost:6003";

  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const getCurrentUser = async () => {
    try {
      const response = await axios.get(
        `${serverUrl}/api/auth/current-user`,
        {
          withCredentials: true,
        }
      );

      setUserData(response.data);

    } catch (error) {
      console.log(
        "Current User Error:",
        error.response?.data?.message || error.message
      );

      setUserData(null);

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCurrentUser();
  }, []);

  const value = {
    serverUrl,
    userData,
    setUserData,
    loading,
    getCurrentUser,
  };

  return (
    <AuthDataContext.Provider value={value}>
      {children}
    </AuthDataContext.Provider>
  );
};

export default AuthContext;
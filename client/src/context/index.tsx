"use client";

import { useState, useEffect, useContext, createContext, ReactNode } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { toast } from "react-toastify";
import { useRouter, usePathname } from "next/navigation";
import { Auth } from "../interface";


// Define the type for GlobalContext
interface GlobalContextType {
  screenSize: number;
  auth: Auth;
  setAuth: React.Dispatch<React.SetStateAction<Auth>>;
  verifyToken: (token: string) => Promise<boolean | undefined>;
}

// Create the GlobalContext
const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

// Define Props for GlobalStateProvider
interface GlobalStateProviderProps {
  children: ReactNode;
}

export const GlobalStateProvider = ({ children }: GlobalStateProviderProps) => {
  const router = useRouter();
  const pathname = usePathname();


  // Auth state
  const [auth, setAuth] = useState<Auth>({
    user: null,
    token: "",
  });

  const [authInitialized, setAuthInitialized] = useState(false);

  useEffect(() => {
    axios.defaults.headers.common["Authorization"] = `Bearer ${auth?.token}`;
  }, [auth.token]);

  // Screen size state
  const [screenSize, setScreenSize] = useState<number>(
    typeof window !== "undefined" ? window.innerWidth : 0
  );

  useEffect(() => {
    const handleResize = () => {
      setScreenSize(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Verify token function
  async function verifyToken(token: string): Promise<boolean | undefined> {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/auth/verify-token`,
        {
          accessToken: token,
        }
      );

      if (!response.data.verified) {
        toast.error("Please login again");
        console.log("Token is invalid or expired.");
        return false;
      }
      console.log(true);
      return true;
    } catch (error: any) {
      console.error("Error verifying token:", error.message);
      return false;
    }
  }

  useEffect(() => {
    const data = localStorage.getItem("auth");
    if (data) {
      const parsedData = JSON.parse(data);
      setAuth({ user: parsedData.user, token: parsedData.token });
    }
    setAuthInitialized(true);
  }, []);

  useEffect(() => {
    const handleTokenVerification = async () => {
      if (!auth.token) return;

      const verified = await verifyToken(auth?.token);
      console.log(verified);
      if (!verified) {
        localStorage.removeItem("auth");
        setAuth({ user: null, token: "" });
      } else if (pathname === "/login") {
        router.replace("/");
      }
    };

    if (authInitialized && auth?.user) {
      handleTokenVerification();
    } else if (authInitialized && !auth?.user) {
      if (pathname === "/profile") {
        router.replace("/login");
      };
      return;
    }
  }, [auth?.user, auth?.token, authInitialized]);





  //!------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------>



  //!------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------>






  return (
    <GlobalContext.Provider
      value={{
        screenSize,
        auth,
        setAuth,
        verifyToken
      }}
    >
      {children}
      <ToastContainer />
    </GlobalContext.Provider>
  );
};

// Custom hook to use GlobalState
export const useGlobalState = (): GlobalContextType => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error("useGlobalState must be used within a GlobalStateProvider");
  }
  return context;
};
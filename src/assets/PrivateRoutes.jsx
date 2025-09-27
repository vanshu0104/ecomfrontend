import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { useAuth } from "../context/auth";

function PrivateRoutes() {
  const [ok, setOk] = useState(false);
  const [auth, setAuth] = useAuth();

  useEffect(() => {
    let authCheck = () => {
      fetch(`https://ecommback-wmlf.onrender.com/auth/userauth`, {
        headers: {
          authorization: auth?.token,
        },
      }).then((res1) => {
        res1.json().then((res2) => {
          console.log(res2);
          if (res1.ok) {
            setOk(true);
          } else {
            setOk(false);
          }
        });
      });
    };
    if (auth?.token) authCheck();
  }, [auth?.token]);
  return ok ? <Outlet /> : null;
}

export default PrivateRoutes;

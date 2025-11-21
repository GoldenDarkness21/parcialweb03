import { useState } from 'react';
import { setUserAuth } from '../store/userAuthSlice';

const useAuth = () => {
  const [userAuth, setUserAuth] = useState({
    name: '',
    role: 'customer',
  });

  const updateAuth = (name, role) => {
    setUserAuth({ name, role });
  };

  return {
    userAuth,
    updateAuth,
  };
};

export default useAuth;
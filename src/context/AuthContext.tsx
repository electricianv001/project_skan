import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { getAccountInfo, type AccountInfo } from '../api';

interface AuthState {
  isLoggedIn: boolean;
  token: string | null;
  accountInfo: AccountInfo | null;
  accountLoading: boolean;
}

interface AuthContextType extends AuthState {
  login: (token: string, expire: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('accessToken'));
  const [expire, setExpire] = useState<string | null>(() => localStorage.getItem('tokenExpire'));
  const [accountInfo, setAccountInfo] = useState<AccountInfo | null>(null);
  const [accountLoading, setAccountLoading] = useState(false);

  const isLoggedIn = !!token && !!expire && new Date(expire) > new Date();

  useEffect(() => {
    if (isLoggedIn) {
      // TODO: remove test mock before production
      if (token === 'test-token') {
        setAccountInfo({ eventFiltersInfo: { usedCompanyCount: 7, companyLimit: 50 } });
        return;
      }
      // END test mock
      setAccountLoading(true);
      getAccountInfo()
        .then((info) => setAccountInfo(info))
        .catch(() => setAccountInfo(null))
        .finally(() => setAccountLoading(false));
    } else {
      setAccountInfo(null);
    }
  }, [isLoggedIn]);

  const login = (accessToken: string, expireDate: string) => {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('tokenExpire', expireDate);
    setToken(accessToken);
    setExpire(expireDate);
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('tokenExpire');
    setToken(null);
    setExpire(null);
    setAccountInfo(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, token, accountInfo, accountLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

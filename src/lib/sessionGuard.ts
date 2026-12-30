import axios, {
  isAxiosError,
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";
import { sessionExpired } from "@/features/auth/memberSlice";
import { sweetErrorHandling } from "@/lib/sweetAlert";
import { getApiErrorMessage, isUnauthorizedError } from "@/lib/utils/apiError";
import { markSessionError } from "@/lib/utils/sessionErrors";
import { store } from "@/store";

// Login and signup: a 401 is about the typed data. Logout: see memberSlice
const IGNORED_PATHS = ["/member/login", "/member/signup", "/member/logout"];

// The login each request was sent with; requests of guests are not in here
const loginOfRequest = new WeakMap<InternalAxiosRequestConfig, number>();

function rememberLogin(config: InternalAxiosRequestConfig) {
  const { user, loginNumber } = store.getState().member;
  const isIgnored = IGNORED_PATHS.some((path) => config.url?.endsWith(path));
  if (user && !isIgnored) loginOfRequest.set(config, loginNumber);
  return config;
}

// Only the first 401 of a login gets here: sessionExpired starts a new number
function endLogin(err: AxiosError) {
  store.dispatch(sessionExpired());
  void sweetErrorHandling(new Error(getApiErrorMessage(err)));
}

function checkLogin(err: unknown) {
  if (!isAxiosError(err) || !isUnauthorizedError(err) || !err.config) return;
  const loginNumber = loginOfRequest.get(err.config);
  if (loginNumber === undefined) return; // sent by a guest

  markSessionError(err);
  if (loginNumber === store.getState().member.loginNumber) endLogin(err);
}

// The backend can end a login at any time (expired, blocked, password changed
// on another device): a 401 then logs the customer out here too
export function startSessionGuard() {
  axios.interceptors.request.use(rememberLogin);
  axios.interceptors.response.use(undefined, (err: unknown) => {
    checkLogin(err);
    return Promise.reject(err);
  });
}

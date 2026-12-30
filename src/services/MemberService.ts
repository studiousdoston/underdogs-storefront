import axios from "axios";

import type {
  LoginInput,
  Member,
  MemberInput,
  ProfileChanges,
} from "../lib/types/member";

const serverApi = import.meta.env.VITE_SERVER_API as string;

class MemberService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  //! ------- signup -------
  public async signup(input: MemberInput): Promise<Member> {
    try {
      const url = `${this.path}/member/signup`;
      const result = await axios.post(url, input, { withCredentials: true });
      return result.data.member;
    } catch (err) {
      console.log("ERROR, signup:", err);
      throw err;
    }
  }

  //! ------- login -------
  public async login(input: LoginInput): Promise<Member> {
    try {
      const url = `${this.path}/member/login`;
      const result = await axios.post(url, input, { withCredentials: true });
      return result.data.member;
    } catch (err) {
      console.log("ERROR, login:", err);
      throw err;
    }
  }

  //! ------- getMe -------
  public async getMe(): Promise<Member> {
    try {
      const url = `${this.path}/member/me`;
      const result = await axios.get(url, { withCredentials: true });
      return result.data.member;
    } catch (err) {
      console.log("ERROR, getMe:", err);
      throw err;
    }
  }

  //! ------- updateProfile -------
  public async updateProfile(changes: ProfileChanges): Promise<Member> {
    try {
      const url = `${this.path}/member/profile`;
      const result = await axios.patch(url, changes, { withCredentials: true });
      return result.data.member;
    } catch (err) {
      console.log("ERROR, updateProfile:", err);
      throw err;
    }
  }

  //! ------- uploadPhoto -------
  public async uploadPhoto(photo: File): Promise<Member> {
    try {
      const url = `${this.path}/member/profile/photo`;
      const body = new FormData();
      body.append("memberImage", photo);
      const result = await axios.put(url, body, { withCredentials: true });
      return result.data.member;
    } catch (err) {
      console.log("ERROR, uploadPhoto:", err);
      throw err;
    }
  }

  //! ------- deletePhoto -------
  public async deletePhoto(): Promise<Member> {
    try {
      const url = `${this.path}/member/profile/photo`;
      const result = await axios.delete(url, { withCredentials: true });
      return result.data.member;
    } catch (err) {
      console.log("ERROR, deletePhoto:", err);
      throw err;
    }
  }

  //! ------- logout -------
  public async logout(): Promise<void> {
    try {
      const url = `${this.path}/member/logout`;
      await axios.post(url, {}, { withCredentials: true });
    } catch (err) {
      console.log("ERROR, logout:", err);
      throw err;
    }
  }
}

export default MemberService;

import type { MemberType, MemberStatus } from "../enums/member.enum";

export interface Member {
  _id: string;
  memberType: MemberType;
  memberStatus: MemberStatus;
  memberNick: string;
  memberPhone?: string;
  memberEmail: string;
  memberPassword?: string;
  memberAddress?: string;
  memberDescription?: string;
  memberImage?: string;
  memberPoints: number;
  createdAt: string;
  updatedAt: string;
}
export interface MemberInput {
  memberType?: MemberType;
  memberStatus?: MemberStatus;
  memberNick: string;
  memberEmail: string;
  memberPassword: string;
  memberAddress?: string;
  memberDescription?: string;
  memberImage?: string;
  memberPoints?: number;
}

export interface LoginInput {
  memberEmail: string;
  memberPassword: string;
}

// PATCH /member/profile: only the sent fields change
export interface ProfileChanges {
  memberNick?: string;
  memberPhone?: string; // empty removes the phone
}

// PATCH /member/password
export interface PasswordChange {
  currentPassword: string;
  newPassword: string;
}

export interface MemberUpdateInput {
  _id: string;
  memberType?: MemberType;
  memberStatus?: MemberStatus;
  memberNick?: string;
  memberPhone?: string;
  memberPassword?: string;
  memberAddress?: string;
  memberDescription?: string;
  memberImage?: string;
}

import { GENDER, SYS_ROLE, USER_AGENT } from "../enum/enum";


export interface IUser {

    firstName: string;
    LastName: string;
    fullName ?: string;
    email: string;
    password: string;
    credentialUpdatedAt: Date;
    phoneNumber ?: string;
    role: SYS_ROLE;
    gender: GENDER;
    userAgent: USER_AGENT;
    otp?:string;
    otpExpiry?:Date

}

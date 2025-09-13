import { GENDER } from "../../utils/common/enum/enum";

export interface registerDTO {


    fullName?: string;
    email: string;
    password: string;
    phoneNumber?: string;
    gender: GENDER;


}
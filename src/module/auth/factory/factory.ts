import { SYS_ROLE, USER_AGENT } from "../../../utils/common/enum/enum";
import { generateHash } from "../../../utils/hash/hash";
import { generateExpiryDate, generateOTP } from "../../../utils/OTP/otp";
import { User } from "../entity";
import { registerDTO } from './../auth.dto';

export class AuthFactoryService{

   async register(registerDTO:registerDTO){

        const user =  new User();
        
        user.fullName = registerDTO.fullName as string
        user.email = registerDTO.email
        user.password = await generateHash(registerDTO.password)
        user.phoneNumber = registerDTO.phoneNumber as string;
        user.otp = generateOTP();
        user.otpExpiry = generateExpiryDate(5*60*60*1000) as unknown as Date ;
        user.credentialUpdatedAt = Date.now() as unknown as Date;
        user.gender = registerDTO.gender;
        user.role = SYS_ROLE.user;
        user.userAgent = USER_AGENT.local;

        return user;
    }
}
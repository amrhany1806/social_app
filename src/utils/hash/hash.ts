import bcrypt from "bcryptjs";

export const generateHash = async (plantext: string) => {

    return await bcrypt.hash(plantext, 10)


}


export const compareHash = async (password: string, hashPassword: string) => {

    return await bcrypt.compare(password, hashPassword)
}
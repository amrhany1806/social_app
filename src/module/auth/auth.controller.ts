import { Router } from "express";

import authService from "./auth.service";
import { isValid } from "../../middleware";
import * as authValidation from "./auth.validation"


const router = Router();
router.post("/register",isValid(authValidation.registerSchema), authService.register)

export default router
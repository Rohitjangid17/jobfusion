import type { LoginPayload, LoginResponse } from "../../modules/auth/auth.interface";
import { commonService } from "./common.service";

export const authService = {
    login: (payload: LoginPayload): Promise<LoginResponse> =>
        commonService.post<LoginResponse>("/auth/login", payload),
};
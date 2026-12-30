import type { LoginPayload, LoginResponse } from "./auth.interface";
import { commonService } from "../../core/services/common.service";

export const authService = {
    login: (payload: LoginPayload): Promise<LoginResponse> =>
        commonService.post<LoginResponse>("/auth/login", payload),
};
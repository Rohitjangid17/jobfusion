import { commonService } from "../../core/services/common.service"
import type { AdminPayload, AdminResponse } from "./superadmin.interface"

export const superAdminService = {
    createAdmin: (payload: AdminPayload): Promise<AdminResponse> => commonService.post<AdminResponse>("/admins", payload),
    getAdmins: (): Promise<AdminResponse> => commonService.get<AdminResponse>("/admins"),
    deleteAdmin: (admin_id: string): Promise<AdminResponse> => commonService.delete<AdminResponse>(`/admins/${admin_id}`)
}
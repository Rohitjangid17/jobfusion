import { Button, Card, Form, Input, message } from "antd";
import { AppstoreOutlined, LockOutlined, MailOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import type { LoginPayload, LoginResponse } from "../auth.interface";
import { useMutation } from "@tanstack/react-query";
import { authService } from "../../../core/services/auth.service";
import axios from "axios";
import { ERROR_MESSAGE } from "../../../shared/constant";

const Login = () => {
    const navigate = useNavigate();

    const { mutate, isPending } = useMutation({
        mutationKey: ["auth", "login"],
        mutationFn: authService.login,

        onSuccess: (response: LoginResponse) => {
            const { accessToken, refreshToken } = response?.data ?? {};

            localStorage.setItem("accessToken", accessToken);
            localStorage.setItem("refreshToken", refreshToken);

            message.success(response.message ?? "Login successful")

            if (response.data?.user?.role === "super-admin") {
                navigate("/superadmin/dashboard");
            } else if (response.data?.user?.role === "admin") {
                navigate("/admin/dashboard");
            } else if (response.data?.user?.role === "recruiter") {
                navigate("/recruiter/dashboard");
            } else if (response.data?.user?.role === "candidate") {
                navigate("/candidate/dashboard");
            }
        },
        onError: (error) => axios.isAxiosError(error) ? message.error(error.response?.data?.message ?? "Login failed. Please try again.") : message.error(ERROR_MESSAGE),
    });

    const userLogin = (values: LoginPayload) => {
        mutate(values);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 p-6">
            <Card className="w-full max-w-md rounded-3xl shadow-xl" classNames={{
                body: "!p-8",
            }}>
                <div className="flex items-center justify-center gap-2.5 mb-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#635BFF] text-white shadow-lg shadow-indigo-200">
                        <AppstoreOutlined className="text-xl" />
                    </div>

                    <span className="text-[23px] font-bold tracking-tight text-gray-900">
                        Job<span className="text-[#635BFF]">Fusion</span>
                    </span>
                </div>

                <Form layout="vertical" onFinish={userLogin} autoComplete="off">
                    <Form.Item label="Email" name="email" rules={[
                        {
                            required: true,
                            message: "Please enter your email",
                        },
                        {
                            type: "email",
                            message: "Please enter a valid email",
                        },
                    ]}>
                        <Input size="large" prefix={<MailOutlined />} placeholder="Enter your email" />
                    </Form.Item>

                    <Form.Item label="Password" name="password" rules={[
                        {
                            required: true,
                            message: "Please enter your password",
                        },
                    ]}>
                        <Input.Password size="large" prefix={<LockOutlined />} placeholder="Enter your password" />
                    </Form.Item>

                    <div className="flex justify-between items-center mb-4">
                        <Button type="link" className="!p-0 !text-[#0052CC]" onClick={() => navigate("/auth/forgot-password")}>
                            Forgot Password?
                        </Button>
                    </div>

                    <Button htmlType="submit" size="large" loading={isPending} disabled={isPending} block className="!bg-[#0052CC] !text-white !rounded-[20px] !px-4 !py-2 !shadow-none">
                        Login
                    </Button>
                </Form>
            </Card>
        </div>
    );
};

export default Login;
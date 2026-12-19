import { Button, Card, Checkbox, Form, Input, Tabs } from "antd";
import { AppstoreOutlined, LockOutlined, MailOutlined, } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();

    const handleLogin = (values: { email: string, password: string }, role: string) => {
        console.log(role, values);
    };

    const renderLoginForm = (role: string) => (
        <Form layout="vertical" onFinish={(values) => handleLogin(values, role)} autoComplete="off">
            <Form.Item label="Email" name="email" rules={[
                {
                    required: true,
                    message: "Please enter your email",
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

            <div className="flex justify-between items-center mb-6">
                <Checkbox className="checkbox">Remember me</Checkbox>

                <Button type="link" className="!p-0 !text-[#0052CC]" onClick={() => navigate('/auth/forgot-password')}>
                    Forgot Password?
                </Button>
            </div>

            <Button htmlType="submit" size="large" block className="!bg-[#0052CC] !text-white !rounded-[20px] !px-4 !py-2 !shadow-none">
                Login as {role}
            </Button>
        </Form>
    );

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 p-6">
            <Card
                className="w-full max-w-md rounded-3xl shadow-xl"
                styles={{
                    body: {
                        padding: 32,
                    },
                }}
            >
                <div className="flex items-center justify-center gap-2.5 mb-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#635BFF] text-white shadow-lg shadow-indigo-200">
                        <AppstoreOutlined className="text-xl" />
                    </div>

                    <span className="text-[23px] font-bold tracking-tight text-gray-900">
                        Job<span className="text-[#635BFF]">Fusion</span>
                    </span>
                </div>

                <Tabs
                    centered
                    defaultActiveKey="recruiter"
                    className="tab"
                    items={[
                        {
                            key: "recruiter",
                            label: "Recruiter",
                            children: renderLoginForm("Recruiter"),
                        },
                        {
                            key: "candidate",
                            label: "Candidate",
                            children: renderLoginForm("Candidate"),
                        },
                        {
                            key: "admin",
                            label: "Admin",
                            children: renderLoginForm("Admin"),
                        },
                        {
                            key: "super-admin",
                            label: "Super Admin",
                            children: renderLoginForm("Super Admin"),
                        },
                    ]}
                />
            </Card>
        </div>
    );
};

export default Login;
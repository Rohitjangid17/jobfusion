
import {
    DeleteOutlined,
    DownloadOutlined,
    EyeOutlined,
    FileExcelOutlined,
    FilePdfOutlined,
    MoreOutlined,
    SearchOutlined,
    EditOutlined,
    KeyOutlined,
    UserSwitchOutlined,
    PlusOutlined,
} from "@ant-design/icons";

import {
    Avatar,
    Button,
    Dropdown,
    Form,
    Input,
    message,
    Modal,
    Select,
    Spin,
    Table,
    Tag,
    Tooltip,
} from "antd";

import type { MenuProps } from "antd";
import type {
    Admin,
    AdminPayload,
    AdminResponse,
} from "../superadmin.interface";

import { useEffect, useState } from "react";
import { superAdminService } from "../superadmin.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { ERROR_MESSAGE } from "../../../shared/constant";

const Admins = () => {
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    const queryClient = useQueryClient();
    const [form] = Form.useForm<AdminPayload>();

    // Get Admin List
    const {
        data: response,
        isPending,
        isError,
        error,
    } = useQuery({
        queryKey: ["admins"],
        queryFn: superAdminService.getAdmins,
        staleTime: 5 * 60 * 1000,
    });

    const admins: Admin[] = response?.data?.admins ?? [];

    useEffect(() => {
        if (response) {
            message.success(response.message ?? "Admins fetched successfully");
        }
    }, [response]);

    useEffect(() => {
        if (isError) {
            const errorMessage = axios.isAxiosError(error)
                ? error.response?.data?.message ?? "Failed to fetch admins"
                : ERROR_MESSAGE;

            message.error(errorMessage);
        }
    }, [isError, error]);

    // Create Admin
    const {
        mutate: createAdminMutation,
        isPending: isCreating,
    } = useMutation({
        mutationKey: ["admins", "create"],
        mutationFn: superAdminService.createAdmin,

        onSuccess: (response: AdminResponse) => {
            message.success(response.message ?? "Admin created successfully");

            form.resetFields();
            setIsModalOpen(false);

            queryClient.invalidateQueries({
                queryKey: ["admins"],
            });
        },

        onError: (error) =>
            axios.isAxiosError(error)
                ? message.error(
                    error.response?.data?.message ?? "Admin creation failed. Please try again."
                )
                : message.error(ERROR_MESSAGE),
    });

    const handleCreateAdmin = (values: AdminPayload) => {
        createAdminMutation(values);
    };

    // Delete Admin
    const {
        mutate: deleteAdminMutation,
        isPending: isDeleting,
    } = useMutation({
        mutationKey: ["admins", "delete"],
        mutationFn: superAdminService.deleteAdmin,

        onSuccess: (response: AdminResponse) => {
            message.success(response.message ?? "Admin deleted successfully");

            queryClient.invalidateQueries({
                queryKey: ["admins"],
            });
        },

        onError: (error) =>
            axios.isAxiosError(error)
                ? message.error(
                    error.response?.data?.message ?? "Admin deletion failed"
                )
                : message.error(ERROR_MESSAGE),
    });

    // Confirm Delete
    const handleDeleteAdmin = (record: Admin) => {
        Modal.confirm({
            title: "Delete Admin",
            content: `Are you sure you want to delete ${record.name}?`,
            okText: "Delete",
            cancelText: "Cancel",
            okButtonProps: {
                danger: true,
            },
            onOk: () => {
                deleteAdminMutation(record.id);
            },
        });
    };

    // Export Items
    const exportItems: MenuProps["items"] = [
        {
            key: "csv",
            icon: <FileExcelOutlined />,
            label: "CSV",
        },
        {
            key: "pdf",
            icon: <FilePdfOutlined />,
            label: "PDF",
        },
    ];

    // Action Items
    const actionItems = (record: Admin): MenuProps["items"] => [
        {
            key: "view",
            icon: <EyeOutlined />,
            label: "View",
        },
        {
            key: "edit",
            icon: <EditOutlined />,
            label: "Edit",
        },
        {
            key: "password",
            icon: <KeyOutlined />,
            label: "Reset Password",
        },
        {
            key: "status",
            icon: <UserSwitchOutlined />,
            label: record.is_active ? "Deactivate" : "Activate",
        },
        {
            key: "delete",
            icon: <DeleteOutlined />,
            label: "Delete",
            danger: true,
        },
    ];

    // Export Functions
    const exportAdminCsv = () => {
        console.log("Export Admins CSV");
    };

    const exportAdminPdf = () => {
        console.log("Export Admins PDF");
    };

    // Table Columns
    const columns = [
        {
            title: "Admin",
            dataIndex: "name",
            key: "name",
            render: (name: string) => (
                <div className="flex items-center gap-3">
                    <Avatar className="!bg-[#E8F0FF] !text-[#0052CC]">
                        {name?.charAt(0)}
                    </Avatar>

                    <div className="min-w-0">
                        <Tooltip title={name}>
                            <span className="block max-w-[170px] cursor-pointer truncate font-medium text-[#0F172A]">
                                {name}
                            </span>
                        </Tooltip>
                    </div>
                </div>
            ),
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
            render: (email: string) => (
                <Tooltip title={email}>
                    <span className="block max-w-[220px] cursor-pointer truncate">
                        {email}
                    </span>
                </Tooltip>
            ),
        },
        {
            title: "Role",
            dataIndex: "role",
            key: "role",
            render: (role: Admin["role"]) => {
                const roleColor: Record<Admin["role"], string> = {
                    admin: "blue",
                    moderator: "purple",
                };

                return (
                    <Tag color={roleColor[role]} className="!rounded-full">
                        {role}
                    </Tag>
                );
            },
        },
        {
            title: "Last Login",
            dataIndex: "lastLogin",
            key: "lastLogin",
        },
        {
            title: "Status",
            dataIndex: "is_active",
            key: "is_active",
            render: (status: Admin["is_active"]) => (
                <Tag
                    color={status ? "green" : "default"}
                    className="!rounded-full"
                >
                    {status ? "Active" : "Inactive"}
                </Tag>
            ),
        },
        {
            title: "Actions",
            key: "actions",
            align: "center" as const,
            width: 80,
            render: (_: unknown, record: Admin) => (
                <Dropdown
                    trigger={["click"]}
                    placement="bottomRight"
                    menu={{
                        items: actionItems(record),
                        onClick: ({ key }) => {
                            if (key === "view") {
                                console.log("View", record);
                            } else if (key === "edit") {
                                console.log("Edit", record);
                            } else if (key === "password") {
                                console.log("Reset Password", record);
                            } else if (key === "status") {
                                console.log("Change Status", record);
                            } else if (key === "delete") {
                                handleDeleteAdmin(record);
                            }
                        },
                    }}
                >
                    <Button
                        type="text"
                        icon={<MoreOutlined />}
                        className="!border-none !shadow-none"
                    />
                </Dropdown>
            ),
        },
    ];

    return (
        <>
            <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Input
                        placeholder="Search admins"
                        prefix={<SearchOutlined className="text-slate-400" />}
                        className="w-auto !rounded-xl !border !border-solid !border-[#D1D6DC] !shadow-none"
                        size="middle"
                        allowClear
                    />

                    <Select
                        placeholder="Role"
                        className="w-32 !rounded-xl !border !border-solid !border-[#D1D6DC] !shadow-none"
                        size="middle"
                        allowClear
                        options={[
                            { label: "Admin", value: "admin" },
                            { label: "Moderator", value: "moderator" },
                        ]}
                    />

                    <Select
                        placeholder="Status"
                        className="w-32 !rounded-xl !border !border-solid !border-[#D1D6DC] !shadow-none"
                        size="middle"
                        allowClear
                        options={[
                            { label: "Active", value: "active" },
                            { label: "Inactive", value: "inactive" },
                        ]}
                    />
                </div>

                <div className="flex items-center gap-4">
                    <Button
                        icon={<PlusOutlined />}
                        className="!rounded-[20px] !bg-[#0052CC] !px-4 !py-2 !text-white !shadow-none"
                        onClick={() => setIsModalOpen(true)}
                    >
                        Add Admin
                    </Button>

                    <Dropdown
                        trigger={["click"]}
                        menu={{
                            items: exportItems,
                            onClick: ({ key }) =>
                                key === "csv"
                                    ? exportAdminCsv()
                                    : exportAdminPdf(),
                        }}
                    >
                        <Button
                            className="!rounded-full !border !border-solid !border-[#D1D6DC] !bg-white !px-4 !py-2 !text-[#0F172A] !shadow-none"
                            title="Export"
                            icon={<DownloadOutlined />}
                        />
                    </Dropdown>
                </div>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-[0px_4px_32px_0px_#98A2B31F]">
                <Table
                    columns={columns}
                    dataSource={admins}
                    rowKey="id"
                    loading={{
                        spinning: isPending || isDeleting,
                        indicator: <Spin size="large" />,
                    }}
                    showHeader={admins.length > 0}
                    scroll={{ y: "calc(100vh - 319px)" }}
                    pagination={{
                        pageSize: 10,
                        placement: ["bottomEnd"],
                    }}
                    className="table"
                />
            </div>

            {/* Create Admin Modal */}
            <Modal
                title="Create Admin"
                open={isModalOpen}
                onCancel={() => {
                    if (!isCreating) {
                        setIsModalOpen(false);
                        form.resetFields();
                    }
                }}
                width={450}
                closable={!isCreating}
                mask={{ closable: false }}
                footer={[
                    <Button
                        key="cancel"
                        onClick={() => {
                            setIsModalOpen(false);
                            form.resetFields();
                        }}
                        className="!rounded-xl"
                        disabled={isCreating}
                    >
                        Cancel
                    </Button>,

                    <Button
                        key="submit"
                        type="primary"
                        loading={isCreating}
                        disabled={isCreating}
                        onClick={() => form.submit()}
                        className="!rounded-xl !bg-[#0052CC] !shadow-none"
                    >
                        Add Admin
                    </Button>,
                ]}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleCreateAdmin}
                    autoComplete="off"
                    className="py-4"
                >
                    <Form.Item
                        label="Name"
                        name="name"
                        rules={[
                            {
                                required: true,
                                message: "Please enter admin name",
                            },
                        ]}
                    >
                        <Input
                            size="middle"
                            placeholder="Enter admin name"
                            className="w-full !rounded-xl !border !border-solid !border-[#D1D6DC] !shadow-none"
                        />
                    </Form.Item>

                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            {
                                required: true,
                                message: "Please enter admin email",
                            },
                            {
                                type: "email",
                                message: "Please enter a valid email",
                            },
                        ]}
                    >
                        <Input
                            size="middle"
                            type="email"
                            placeholder="Enter admin email"
                            className="w-full !rounded-xl !border !border-solid !border-[#D1D6DC] !shadow-none"
                        />
                    </Form.Item>

                    <Form.Item
                        label="Password"
                        name="password"
                        rules={[
                            {
                                required: true,
                                message: "Please enter admin password",
                            },
                        ]}
                    >
                        <Input.Password
                            size="middle"
                            placeholder="Enter admin password"
                            className="w-full !rounded-xl !border !border-solid !border-[#D1D6DC] !shadow-none"
                        />
                    </Form.Item>
                </Form>
            </Modal>
        </>
    );
};

export default Admins;

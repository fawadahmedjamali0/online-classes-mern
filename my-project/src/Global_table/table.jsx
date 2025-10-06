import {
  Col,
  Layout,
  Row,
  Typography,
  Button,
  Dropdown,
  Menu,
  Flex,
  AutoComplete,
  theme as antdTheme,
  Modal,
  Table,
} from "antd";
import { useState, useEffect } from "react";
import {
  MoreOutlined,
  EditOutlined,
  EyeOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import * as TableService from "./TableService";
import { useNavigate } from "react-router-dom";
import axios from "axios"
import config from "../config"; // ✅ Axios instance
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const GlobalTable = (props) => {
  const navigate = useNavigate();
  const { useToken } = antdTheme;
  const { token } = useToken();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState();
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);

  const [value, setValue] = useState("");
  const [anotherOptions, setAnotherOptions] = useState([]);

  const [columns, setColumns] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 15;

  const mockVal = (str, repeat = 1) => ({
    value: str.repeat(repeat),
  });

  const getPanelValue = (searchText) =>
    !searchText
      ? []
      : [mockVal(searchText), mockVal(searchText, 2), mockVal(searchText, 3)];

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleAdd = () => {
    if (props.openAddModal) {
      props.openAddModal();
    } else if (props.routes.add) {
      navigate(props.routes.add);
    }
  };

  const handleView = (id) => {
    if (props.routes.view) {
      navigate(props.routes.view.replace(":id", id));
    }
  };

  const handleEdit = (id) => {
    if (props.openUpdateModal) {
      props.openUpdateModal(Number(id));
    } else if (props.routes.edit) {
      navigate(props.routes.edit.replace(":id", id));
    }
  };

  const handleDelete = (id) => {
    if (props.routes.delete) {
      setDeleteId(id);
      setIsModalOpen(true);
    }
  };

const Delete = async () => {
  try {
    setIsDeleteLoading(true);
    const url = `${config.apiBaseUrl}${props.routes.delete}${deleteId}`;
    console.log("DELETE URL:", url);

    const res = await axios.delete(url, {
      withCredentials: true, // important if using cookies or JWT
      headers: {
        "Content-Type": "application/json",
      },
    });

    console.log("DELETE RESPONSE:", res);
    toast.success("Record deleted successfully!");
    setIsModalOpen(false);

    if (props.onDeleteSuccess) props.onDeleteSuccess();
  } catch (error) {
    console.error("DELETE ERROR:", error);
    toast.error("Failed to delete record.");
  } finally {
    setIsDeleteLoading(false);
  }
};

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (props.data && props.data.length > 0) {
      const generatedColumns = TableService.generatedColumns(props);

      // ✅ Safely render nested objects/arrays as strings
      generatedColumns.forEach((col) => {
        const originalRender = col.render;
        col.render = (value, record) => {
          if (originalRender) return originalRender(value, record);
          if (Array.isArray(value)) {
            return value.map((v) =>
              typeof v === "object" ? v.title || JSON.stringify(v) : String(v)
            ).join(", ");
          }
          if (typeof value === "object" && value !== null) {
            return value.title || JSON.stringify(value);
          }
          return value ?? "";
        };
      });

      // ✅ Add actions column dynamically
      if (props.routes && Object.values(props.routes).some(Boolean)) {
        generatedColumns.push({
          title: "Actions",
          key: "actions",
          fixed: "right",
          render: (_, record) => (
            <div style={{ display: "flex", gap: "8px" }}>
              <Dropdown
                overlay={
                  <Menu>
                    {props.routes.view && (
                      <Menu.Item
                        key="view"
                        icon={<EyeOutlined />}
                        onClick={() => handleView(record._id)}
                      >
                        View
                      </Menu.Item>
                    )}
                    {(props.routes.edit || props.openUpdateModal) && (
                      <Menu.Item
                        key="edit"
                        icon={<EditOutlined />}
                        onClick={() => handleEdit(record._id)}
                      >
                        Edit
                      </Menu.Item>
                    )}
                    {props.routes.delete && (
                      <Menu.Item
                        key="delete"
                        icon={<DeleteOutlined />}
                        onClick={() => handleDelete(record._id)}
                      >
                        Delete
                      </Menu.Item>
                    )}
                  </Menu>
                }
                trigger={["click"]}
              >
                <Button type="text" icon={<MoreOutlined />} />
              </Dropdown>

              {props.customActions && props.customActions(record)}
            </div>
          ),
        });
      }
      setColumns(generatedColumns);
    }
  }, [props.data, props.sortableColumns, props.filterableColumns, props.routes]);

  return (
    <Layout.Content
      style={{
        padding: "20px",
        borderRadius: "20px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
      }}
    >
      <Row style={{ marginBottom: "20px" }}>
        <Col span={12}>
          <Flex justify="flex-start" align="center" gap="middle">
            <Typography style={{ fontWeight: "600" }}>{props.title}</Typography>

            {props.search && (
              <AutoComplete
                value={value}
                options={anotherOptions}
                style={{ width: 200 }}
                onSearch={(text) => setAnotherOptions(getPanelValue(text))}
                onChange={setValue}
                placeholder="Search"
              />
            )}
          </Flex>
        </Col>
        <Col span={12}>
          <Flex justify="flex-end" align="center" gap="middle">
            {props.addText && (
              <Button type="primary" onClick={handleAdd}>
                {props.addText}
              </Button>
            )}
            <Button style={{ borderColor: token.colorPrimary }}>Export</Button>
          </Flex>
        </Col>
      </Row>

      <Table
        rowKey="_id"
        columns={columns}
        dataSource={props.data?.slice(
          (currentPage - 1) * pageSize,
          currentPage * pageSize
        )}
        size="small"
        scroll={{ x: "max-content" }}
        pagination={false}
        loading={props.loading}
        locale={{
          emptyText: props.loading ? "" : "No data available",
        }}
        footer={() => (
          <Row className="tableFooter">
            <Col span={12}>
              <Typography.Text>
                Showing {(currentPage - 1) * pageSize + 1} to{" "}
                {Math.min(currentPage * pageSize, props.data.length)} of{" "}
                {props.data.length} entries
              </Typography.Text>
            </Col>
            <Col
              span={12}
              style={{ display: "flex", justifyContent: "flex-end" }}
            >
              <Button
                type="default"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              <Button type="primary">{currentPage}</Button>
              <Button
                type="default"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage * pageSize >= props.data.length}
              >
                Next
              </Button>
            </Col>
          </Row>
        )}
      />

      <Modal
        open={isModalOpen}
        onCancel={handleCancel}
        footer={
          <div
            style={{ display: "flex", justifyContent: "center", gap: "10px" }}
          >
            <Button onClick={handleCancel}>Cancel</Button>
            <Button
              type="primary"
              danger
              onClick={Delete}
              loading={isDeleteLoading}
              disabled={isDeleteLoading}
            >
              Delete
            </Button>
          </div>
        }
      >
        <p style={{ fontWeight: "600", fontSize: "18px" }}>Are You Sure?</p>
      </Modal>

      <ToastContainer position="top-right" autoClose={3000} />
    </Layout.Content>
  );
};

export default GlobalTable;

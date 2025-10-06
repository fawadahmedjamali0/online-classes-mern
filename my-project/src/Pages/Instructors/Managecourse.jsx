import { useEffect, useState } from "react";
import { Spin, Button } from "antd";
import GlobalTable from "../../Global_table/table";
import axios from "axios";
import { toast } from "react-toastify";
import DashboardLayout from "../../Components/Layout";
import config from "../../config";
import { useNavigate } from "react-router-dom";

const ManageCourse = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const routes = {
    add: "/courses/create-course",
    edit: "/courses/edit/:id",
    delete: "/courses/delete/", // Match backend
  };

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${config.apiBaseUrl}/courses/my-courses`,
        {
          withCredentials: true,
        }
      );
      setCourses(response.data.courses || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ Use course._id instead of useParams
  const customActions = (record) => (
    <Button
      type="primary"
      size="small"
      onClick={() => navigate(`/instructor/course/${record._id}/add-lecture`)}
    >
      Add Lectures
    </Button>
  );

  return (
    <DashboardLayout user={user}>
      <div style={{ padding: "20px" }}>
        {loading ? (
          <Spin size="large" />
        ) : (
          <GlobalTable
            title="Manage Courses"
            data={courses}
            loading={loading}
            addText="Add New Course"
            search={true}
            routes={routes}
            onDeleteSuccess={fetchCourses}
            sortableColumns={["title", "price"]}
            filterableColumns={["category"]}
            customActions={customActions} // ✅ Inject custom action
          />
        )}
      </div>
    </DashboardLayout>
  );
};

export default ManageCourse;

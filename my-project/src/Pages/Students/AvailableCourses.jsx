import { useContext, useEffect, useState } from "react";
import { Card, Spin, Row, Col, message } from "antd";
import axios from "axios";
import config from "../../config";
import Searchbar from "../../Components/Searchbar/Searchbar";
import DashboardLayout from "../../Components/Layout";
import CheckoutButton from "../../Pages/Students/CheckoutButton";
import { AuthContext } from "../../Context/AuthContext";

const { Meta } = Card;

const AvailableCourses = () => {
  const { user } = useContext(AuthContext);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `${config.apiBaseUrl}/student/browseCourses`,
        {
          withCredentials: true,
        }
      );
      setCourses(res.data.courses || []);
    } catch (error) {
      console.error(error);
      message.error("Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <DashboardLayout user={user}>
      <div style={{ padding: 20 }}>
        <Searchbar />

        {loading ? (
          <Spin size="large" />
        ) : (
          <Row gutter={[24, 24]}>
            {courses.map((course) => (
              <Col xs={24} sm={12} md={8} lg={6} key={course._id}>
                <Card
                  hoverable
                  style={{ borderRadius: 12, overflow: "hidden" }}
                  cover={
                    <img
                      src={
                        course.thumbnail
                          ? `${config.apiBaseUrl}${course.thumbnail}`
                          : "https://via.placeholder.com/150"
                      }
                      alt={course.title}
                      style={{ height: 220, objectFit: "cover" }}
                      onError={(e) =>
                        (e.target.src = "https://via.placeholder.com/300")
                      }
                    />
                  }
                >
                  <Meta title={course.title} description={course.description} />
                  <p className="mt-2 font-semibold">Price: ${course.price}</p>

                  <div className="text-right mt-3">
                    <CheckoutButton
                      courseId={course._id}
                      price={course.price}
                    />
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AvailableCourses;

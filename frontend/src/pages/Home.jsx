import { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";

import Navbar from "../component/Navbar";
import FilterBar from "../component/FilterBar";
import NotificationCard from "../component/NotificationCard";

function Home() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("");
  const [readNotifications, setReadNotifications] = useState([]);

  useEffect(() => {
    fetch(
      "http://4.224.186.213/evaluation-service/notifications"
    )
      .then((res) => res.json())
      .then((data) => {
        console.log("API Data:", data);

        setNotifications(
          Array.isArray(data.notifications)
            ? data.notifications
            : []
        );
      })
      .catch((err) => {
        console.error(err);
        setNotifications([]);
      });
  }, []);

  const markAsRead = (id) => {
    setReadNotifications((prev) => [...prev, id]);
  };

  const filteredNotifications =
    filter === ""
      ? notifications
      : notifications.filter(
          (n) => n.Type === filter
        );

  return (
    <>
      <Navbar />

      <Container sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          All Notifications
        </Typography>

        <FilterBar
          filter={filter}
          setFilter={setFilter}
        />

        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <NotificationCard
              key={notification.ID}
              notification={notification}
              read={readNotifications.includes(
                notification.ID
              )}
              markAsRead={markAsRead}
            />
          ))
        ) : (
          <Typography>
            No Notifications Found
          </Typography>
        )}
      </Container>
    </>
  );
}

export default Home;
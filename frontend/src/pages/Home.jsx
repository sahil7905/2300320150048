import { useEffect, useState } from "react";

import {
  Container,
  Typography,
} from "@mui/material";

import Navbar from "../components/Navbar";
import FilterBar from "../components/FilterBar";
import NotificationCard from "../components/NotificationCard";

function Home() {
  const [notifications, setNotifications] =
    useState([]);

  const [filter, setFilter] =
    useState("");

  const [readNotifications, setReadNotifications] =
    useState([]);

  useEffect(() => {
    fetch(
      "http://4.224.186.213/evaluation-service/notifications"
    )
      .then((res) => res.json())
      .then((data) =>
        setNotifications(
          data.notifications
        )
      )
      .catch((err) =>
        console.log(err)
      );
  }, []);

  const markAsRead = (id) => {
    setReadNotifications([
      ...readNotifications,
      id,
    ]);
  };

  const filteredNotifications =
    filter === ""
      ? notifications
      : notifications.filter(
          (n) =>
            n.Type === filter
        );

  return (
    <>
      <Navbar />

      <Container sx={{ mt: 4 }}>
        <Typography
          variant="h4"
          gutterBottom
        >
          All Notifications
        </Typography>

        <FilterBar
          filter={filter}
          setFilter={setFilter}
        />

        {filteredNotifications.map(
          (notification) => (
            <NotificationCard
              key={notification.ID}
              notification={
                notification
              }
              read={readNotifications.includes(
                notification.ID
              )}
              markAsRead={
                markAsRead
              }
            />
          )
        )}
      </Container>
    </>
  );
}

export default Home;
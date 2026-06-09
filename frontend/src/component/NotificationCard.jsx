import {
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  Stack,
} from "@mui/material";

function NotificationCard({
  notification,
  read,
  markAsRead,
}) {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">
          {notification.Message}
        </Typography>

        <Typography>
          {notification.Timestamp}
        </Typography>

        <Stack
          direction="row"
          spacing={2}
          sx={{ mt: 2 }}
        >
          <Chip
            label={notification.Type}
            color="primary"
          />

          {read ? (
            <Chip
              label="Read"
              color="success"
            />
          ) : (
            <Chip
              label="New"
              color="error"
            />
          )}
        </Stack>

        {!read && (
          <Button
            variant="contained"
            sx={{ mt: 2 }}
            onClick={() =>
              markAsRead(notification.ID)
            }
          >
            Mark Read
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

export default NotificationCard;
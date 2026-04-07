import { Card, CardContent, CardMedia, Typography, Button } from "@mui/material";

export default function ProfileCard() {
  return (
    <Card sx={{ maxWidth: 345, margin: "20px auto" }}>
      <CardMedia
        component="img"
        height="200"
        image="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
        alt="landscape"
      />

      <CardContent>
        <Typography variant="h5">
          Andrii
        </Typography>

        <Typography variant="body2">
          React developer student
        </Typography>

        <Button variant="contained" sx={{ mt: 2 }}>
          Follow
        </Button>
      </CardContent>
    </Card>
  );
}
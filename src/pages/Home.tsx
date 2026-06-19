import { Box, Button, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";

function Home() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Stack spacing={3} sx={{
    alignItems: "center",
  }}>
        <Typography variant="h3" sx={{fontWeight:"bold"}} >
          Blog App
        </Typography>

        

        <Stack direction="row" spacing={2}>
          <Button
            component={Link}
            to="/"
            variant="contained"
          >
            Home
          </Button>

          <Button
            component={Link}
            to="/authors"
            variant="contained"
          >
            Authors
          </Button>

          <Button
            component={Link}
            to="/blog/1"
            variant="contained"
          >
            Blog Details
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}

export default Home;
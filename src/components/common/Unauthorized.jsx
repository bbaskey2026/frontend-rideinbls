import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Container, Paper, Typography, Button, Chip } from "@mui/material";
import { ShieldAlert, Home, LayoutDashboard } from "lucide-react";
import AuthContext from "../../context/AuthContext";

export default function Unauthorized() {
  const { user, isAdmin, isDriver } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleRedirect = () => {
    if (isAdmin) {
      navigate("/admin/vehicles");
    } else if (isDriver) {
      navigate("/driver-signup");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "85vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#000000",
        px: 2,
        py: 6,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3.5, sm: 5 },
            textAlign: "center",
            bgcolor: "#0a0a0a",
            border: "1px solid #222222",
            borderRadius: 3,
            position: "relative",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "3px",
              background: "linear-gradient(90deg, #ef4444, #f59e0b)",
            },
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              p: 2,
              borderRadius: "50%",
              bgcolor: "rgba(239, 68, 68, 0.1)",
              border: "1px solid rgba(239, 68, 68, 0.2)",
              color: "#ef4444",
              mb: 2.5,
            }}
          >
            <ShieldAlert size={44} />
          </Box>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.03em",
              mb: 1,
            }}
          >
            403 - Access Restricted
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#a1a1aa",
              mb: 3,
              fontSize: "0.95rem",
              lineHeight: 1.6,
            }}
          >
            You do not have permission to view or manage this section. This portal is restricted to authorized roles.
          </Typography>

          {user && (
            <Box
              sx={{
                mb: 3.5,
                p: 1.5,
                bgcolor: "rgba(255, 255, 255, 0.03)",
                border: "1px solid #1e1e1e",
                borderRadius: 2,
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Typography variant="caption" sx={{ color: "#71717a" }}>
                Current Role:
              </Typography>
              <Chip
                label={user.role ? user.role.toUpperCase() : "PASSENGER"}
                size="small"
                sx={{
                  bgcolor: isAdmin ? "rgba(255, 255, 255, 0.15)" : "rgba(16, 185, 129, 0.15)",
                  color: isAdmin ? "#ffffff" : "#34d399",
                  border: "1px solid",
                  borderColor: isAdmin ? "rgba(255, 255, 255, 0.25)" : "rgba(16, 185, 129, 0.25)",
                  fontWeight: 700,
                  fontSize: "0.7rem",
                  height: 22,
                }}
              />
            </Box>
          )}

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 1.5,
              justifyContent: "center",
            }}
          >
            <Button
              variant="contained"
              startIcon={<LayoutDashboard size={18} />}
              onClick={handleRedirect}
              sx={{
                bgcolor: "#ffffff",
                color: "#000000",
                fontWeight: 600,
                fontSize: "0.875rem",
                px: 3,
                py: 1,
                "&:hover": { bgcolor: "#eaeaea" },
              }}
            >
              {isAdmin ? "Go to Admin Console" : "Go to My Dashboard"}
            </Button>

            <Button
              variant="outlined"
              startIcon={<Home size={18} />}
              onClick={() => navigate("/")}
              sx={{
                color: "#ededed",
                borderColor: "#333333",
                fontSize: "0.875rem",
                px: 3,
                py: 1,
                "&:hover": { borderColor: "#666666", bgcolor: "rgba(255, 255, 255, 0.05)" },
              }}
            >
              Back to Home
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

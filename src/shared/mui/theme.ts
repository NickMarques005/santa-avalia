// src/mui/theme.ts
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#d33b40",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#EDB3B3",
    },
    background: {
      default: "#f8f8f8",
      paper: "#ffffff",
    },
    text: {
      primary: "#333333",
      secondary: "#6c757d",
    },
    error: {
      main: "#dc3545",
    },
    success: {
      main: "#28a745",
    },
    warning: {
      main: "#ffc107",
    },
    info: {
      main: "#28478f",
    },
  },
  typography: {
    fontFamily: `'Inter', sans-serif`,
    h1: {
      fontFamily: `'Poppins', sans-serif`,
      fontWeight: 700,
    },
    h2: {
      fontFamily: `'Poppins', sans-serif`,
      fontWeight: 600,
    },
    h3: {
      fontFamily: `'Poppins', sans-serif`,
      fontWeight: 600,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
            opacity: 0.9,
          },
        },
        containedPrimary: {
          backgroundColor: "#d33b40",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 8,
            backgroundColor: "#ffffff",
          },
        },
      },
    },
    // Popover genérico do MUI (Menu, Select, Tooltip com popper)
    MuiPopover: {
      styleOverrides: {
        paper: {
          borderRadius: 12,
          boxShadow: "0 8px 20px rgba(0, 0, 0, 0.12)",
          border: "none",
        },
      },
    },
    // Popper cobre o wrapper interno usado por DatePicker/DateCalendar (PickersPopper)
    // sem depender de themeAugmentation do x-date-pickers
    MuiPopper: {
      styleOverrides: {
        root: {
          "& .MuiPaper-root": {
            borderRadius: 12,
            boxShadow: "0 8px 20px rgba(0, 0, 0, 0.12)",
            border: "none",
            marginTop: 8,
          },
          "& .MuiPickersCalendarHeader-root": {
            paddingLeft: 16,
            paddingRight: 8,
          },
          "& .MuiPickersCalendarHeader-label": {
            fontWeight: 600,
            color: "#1f1f1f",
            textTransform: "capitalize",
          },
          "& .MuiPickersArrowSwitcher-button": {
            color: "#555",
          },
          "& .MuiPickersArrowSwitcher-button:hover": {
            backgroundColor: "#fdf0f2",
            color: "#b12a45",
          },
          "& .MuiPickersDay-root:hover": {
            backgroundColor: "#fdf0f2",
          },
          "& .MuiPickersDay-root.Mui-selected": {
            backgroundColor: "#b12a45",
          },
          "& .MuiPickersDay-root.Mui-selected:hover": {
            backgroundColor: "#b12a45",
          },
          "& .MuiPickersMonth-monthButton": {
            borderRadius: 999,
            fontSize: "0.875rem",
          },
          "& .MuiPickersMonth-monthButton:hover": {
            backgroundColor: "#fdf0f2",
            color: "#b12a45",
          },
          "& .MuiPickersMonth-monthButton.Mui-selected": {
            backgroundColor: "#b12a45",
            color: "#fff",
          },
          "& .MuiPickersYear-yearButton": {
            borderRadius: 999,
            fontSize: "0.875rem",
          },
          "& .MuiPickersYear-yearButton:hover": {
            backgroundColor: "#fdf0f2",
            color: "#b12a45",
          },
          "& .MuiPickersYear-yearButton.Mui-selected": {
            backgroundColor: "#b12a45",
            color: "#fff",
          },
        },
      },
    },
  },
});

export default theme;

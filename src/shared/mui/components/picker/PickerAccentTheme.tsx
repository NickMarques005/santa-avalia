import React, { useMemo } from "react";
import { ThemeProvider, createTheme, useTheme } from "@mui/material/styles";

const soft = (color: string) => `color-mix(in srgb, ${color} 10%, #fff)`;

// Troca a cor de destaque (vermelha, do tema do app) de um picker por `accentColor` — ex.: o themeColor do formulário.
// ThemeProvider aninhado: o primary cobre foco do input, relógio digital, botões e o diálogo do mobile; os seletores
// abaixo sobrescrevem as cores fixas do MuiPopper no tema global. O contexto React segue pelo portal, então o popup
// também pega. Sem accentColor, não faz nada.
const PickerAccentTheme: React.FC<{ accentColor?: string; children: React.ReactNode }> = ({ accentColor, children }) => {
  const outer = useTheme();
  const theme = useMemo(() => {
    if (!accentColor) return null;
    const hover = { backgroundColor: soft(accentColor), color: accentColor };
    const selected = { backgroundColor: accentColor, color: "#fff" };
    return createTheme(outer, {
      // augmentColor recalcula light/dark/contrastText a partir do accent — só trocar `main` deixava o dark vermelho
      // do app, e o MUI usa o dark no dia selecionado em foco (que é como o calendário abre).
      palette: { primary: outer.palette.augmentColor({ color: { main: accentColor } }) },
      components: {
        MuiPopper: {
          styleOverrides: {
            root: {
              "& .MuiPickersArrowSwitcher-button:hover": hover,
              "& .MuiPickersDay-root:hover": { backgroundColor: soft(accentColor) },
              "& .MuiPickersDay-root.Mui-selected": selected,
              "& .MuiPickersDay-root.Mui-selected:hover": selected,
              "& .MuiPickersDay-root.Mui-selected:focus": selected,
              "& .MuiPickersMonth-monthButton:hover": hover,
              "& .MuiPickersMonth-monthButton.Mui-selected": selected,
              "& .MuiPickersYear-yearButton:hover": hover,
              "& .MuiPickersYear-yearButton.Mui-selected": selected,
            },
          },
        },
      },
    });
  }, [outer, accentColor]);

  return theme ? <ThemeProvider theme={theme}>{children}</ThemeProvider> : <>{children}</>;
};

export default PickerAccentTheme;

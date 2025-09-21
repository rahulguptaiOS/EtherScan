import { createContext, useContext, useState } from "react"
import { useColorScheme } from "react-native"
import { darkTheme, lightTheme } from "./theme"

let ThemeContext = createContext({
  theme: lightTheme,
  toggleTheme: () => {}
});
const ThemeProvider = ({ children }) => {
    const defaultColorTheme = useColorScheme()
    const [theme, setTheme] = useState(defaultColorTheme === 'dark' ? darkTheme : lightTheme)

    const toggleTheme = () => setTheme((prev) => prev === darkTheme ? lightTheme : darkTheme)

    return (
        <ThemeContext.Provider value = { {theme, toggleTheme} }>
            { children }
        </ThemeContext.Provider>
    )
}

export default ThemeProvider

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside a ThemeProvider");
  }
  
  return context;
};

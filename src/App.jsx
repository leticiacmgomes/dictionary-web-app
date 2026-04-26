import { ThemeProvider } from "styled-components";

import { lightTheme } from "./theme/theme";
import { darkTheme } from "./theme/theme";

import { AppContainer, Loading } from "./App.styles";

import { Header } from "./components/header/Header";
import { Search } from "./components/search/Search";
import { NounSection } from "./components/definition/Definition";

import { useThemeStore } from "./store/themeStore";
import { useStore } from "./store/store";
import { WordInfo } from "./components/word-info/WordInfo";

export const App = () => {
  const { isDarkTheme } = useThemeStore();
  const { font, isLoading, wordData } = useStore();

  return (
    <ThemeProvider theme={isDarkTheme ? darkTheme : lightTheme}>
      <AppContainer $font={font}>
        <Header />
        <Search />
        {isLoading && <Loading />}
        {!!wordData && (
          <>
            <WordInfo />
            <NounSection />
          </>
        )}
      </AppContainer>
    </ThemeProvider>
  );
};

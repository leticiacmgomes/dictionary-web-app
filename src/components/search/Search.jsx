import { useStore } from "../../store/store";
import {
  SearchContainer,
  SearchInputContainer,
  SearchButton,
  ErrorMessage,
} from "./Search.styles";
export const Search = () => {
  const { setWord, fetchWord, data, word, error } = useStore();
  return (
    <SearchContainer>
      <SearchInputContainer
        $error={!!error}
        onChange={(e) => setWord(e.target.value)}
        onKeyPress={(e) => {
          if (e.key === "Enter") {
            fetchWord(word);
          }
        }}
      />
      <SearchButton onClick={() => fetchWord(word)} />
      <ErrorMessage>{error}</ErrorMessage>
    </SearchContainer>
  );
};

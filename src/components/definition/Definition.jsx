import { useStore } from "../../store/store";
import { DefinitionContainer, SourcesContainer } from "./Definition.styles";
import { Meanings } from "./Meanings";
import { Line } from "./Meanings.styles";

export const NounSection = () => {
  const { wordData } = useStore();
  const nounMeanings = wordData.meanings.find(
    (meaning) => meaning.partOfSpeech === "noun",
  );
  const verbMeanings = wordData.meanings.find(
    (meaning) => meaning.partOfSpeech === "verb",
  );
  const sources = wordData.sourceUrls;

  return (
    <DefinitionContainer>
      {nounMeanings && <Meanings meanings={nounMeanings} />}
      {verbMeanings && <Meanings meanings={verbMeanings} />}

      <Line />
      
      {sources && (
        <SourcesContainer>
          <p>Source</p>
          {sources.map((src, index) => (
            <a key={index}>{src}</a>
          ))}
        </SourcesContainer>
      )}
    </DefinitionContainer>
  );
};

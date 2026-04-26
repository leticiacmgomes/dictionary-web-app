import {
  MeaningsContainer,
  Header,
  Line,
  MeaningList,
  MeaningItem,
  Synonyms,
  Synonymous,
} from "./Meanings.styles";

export const Meanings = ({ meanings }) => {
  const { partOfSpeech, definitions, synonyms } = meanings;

  return (
    <MeaningsContainer>
      <Header>
        <h2>{partOfSpeech}</h2>
        <Line />
      </Header>
      <p>Meaning</p>
      <MeaningList>
        {definitions.map((definition, index) => (
          <MeaningItem key={index}>{definition.definition}</MeaningItem>
        ))}
      </MeaningList>
      {synonyms.length > 0 && (
        <Synonyms>
          <p>Synonyms</p>
          {synonyms.map((synonymous, index) => (
            <Synonymous key={index}>{synonymous}</Synonymous>
          ))}
        </Synonyms>
      )}
    </MeaningsContainer>
  );
};

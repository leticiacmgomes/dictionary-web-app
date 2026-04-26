import { useStore } from "../../store/store";
import {
  WordInfoContainer,
  WordTitle,
  WordPhonetic,
  PlayButton,
} from "./WordInfo.styles";

export const WordInfo = () => {
  const { wordData } = useStore();
  const { word, phonetic } = wordData;

  const playPronunciation = () => {
    const audio = wordData.phonetics.find((phonetic) => phonetic.audio)?.audio;
    const pronunciation = new Audio(audio);
    pronunciation.play().catch((error) => {
      console.log("Error playing pronunciation:", error);
      alert("Sorry, unable to play the pronunciation.");
    });
  };

  return (
    <WordInfoContainer>
      <WordTitle>{word}</WordTitle>
      <WordPhonetic>{phonetic}</WordPhonetic>
      <PlayButton onClick={() => playPronunciation()} />
    </WordInfoContainer>
  );
};

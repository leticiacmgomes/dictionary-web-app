import iconPlay from "../../assets/images/icon-play.svg";
import { styled } from "styled-components";

export const WordInfoContainer = styled.div`
  display: grid;
  width: 100%;
  max-width: 736px;
  grid-template: repeat(2, auto) / repeat(2, auto);
  row-gap: 1rem;
  grid-auto-flow: column;
  align-items: center;
`;

export const WordTitle = styled.h2`
  font-size: clamp(32px, 5vw, 64px);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

export const WordPhonetic = styled.p`
  font-size: 18px;
  color: #a445ed;
`;

export const PlayButton = styled.button`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: none;
  background-image: url("${iconPlay}");
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  justify-self: end;
  grid-row: span 2;
`;

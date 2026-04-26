import iconSearch from "../../assets/images/icon-search.svg";
import { styled } from "styled-components";

export const SearchContainer = styled.div`
  width: 100%;
  max-width: 736px;
  position: relative;
`;

export const SearchInputContainer = styled.input`
  width: 100%;
  padding: 1rem 1.5rem;
  border-radius: 16px;
  border: ${({ $error }) => ($error ? "1px solid #FF5252" : "none")};
  font-size: clamp(16px, 5vw, 20px);
  font-weight: 700;
  font-family: inherit;
  background-color: ${({ theme }) => theme.colors.searchBg};
  color: ${({ theme }) => theme.colors.text};

  &:focus {
    outline: none;
    border: solid 3px orange;
  }
`;

export const SearchButton = styled.button`
  width: 15.55px;
  height: 15.55px;
  background: url("${iconSearch}") no-repeat center;
  background-size: cover;
  border: none;
  position: absolute;
  top: 50%;
  right: 1.5rem;
  transform: translateY(-50%);
  cursor: pointer;
`;

export const ErrorMessage = styled.p`
  font-size: 20px;
  color: #ff5252;
  position: absolute;
  bottom: -3rem;
`;

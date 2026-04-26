import styled from "styled-components";

export const AppContainer = styled.div`
  width: 100vw;
  min-height: 100vh;
  padding: 2rem;
  background-color: ${({ theme }) => theme.colors.mainBg};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  font-family: ${({ $font }) => $font};
`;

export const Loading = styled.div`
  width: 100px;
  height: 100px;
  background-color: transparent;
  border-radius: 50%;
  border: 15px transparent solid;
  border-top: 15px solid #a445ed;
  animation: spin 1s linear infinite;
  position: absolute;
  align-self: center;
  top: 50%;

  @keyframes spin {
    100% {
      transform: rotate(360deg);
    }
  }
`;

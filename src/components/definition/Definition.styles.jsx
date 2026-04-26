import { styled } from "styled-components";

export const DefinitionContainer = styled.div`
    display: grid;
    gap: 2rem;
    max-width: 736px;
`;

export const SourcesContainer = styled.div`
    text-decoration: underline;
    color: ${({ theme }) => theme.colors.text};
    display: grid;
    gap: 0.5rem;
    font-size: 14px;
`;

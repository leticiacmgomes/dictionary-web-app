import { styled } from "styled-components";


export const MeaningsContainer = styled.div`
    display: grid;
    gap: 1.5rem;
    color: #757575;
`;

export const Header = styled.header`
    display: flex;
    align-items: center;
    gap: 1rem;
    font-size: clamp(18px, 5vw, 24px);
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
`;

export const Line = styled.div`
    width: 100%;
    height: 1px;
    background-color: ${({ theme }) => theme.colors.lineBg};
`;  

export const MeaningList = styled.ul`
    display: grid;
    gap: 1rem;
`;

export const MeaningItem = styled.li`
    font-size: clamp(15px, 5vw, 18px);
    list-style: disc;
    color: ${({ theme }) => theme.colors.text};
    
    &::marker {
        color: #8F19E8;
    }
`;

export const Synonyms = styled.div`
    color: ${({ theme }) => theme.colors.text};
    display: flex;
    gap: 0.5rem;
    font-size: clamp(16px, 5vw, 20px);
`;

export const Synonymous = styled.span`
    color: #8F19E8;
    font-weight: 700;
`;
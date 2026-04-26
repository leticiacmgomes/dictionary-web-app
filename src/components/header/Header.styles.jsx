import { styled } from "styled-components";
import logo from "../../assets/images/logo.svg";
import iconMoon from "../../assets/images/icon-moon.svg";
import iconArrowDown from "../../assets/images/icon-arrow-down.svg";

export const HeaderContainer = styled.header`
  width: 100%;
  max-width: 736px;
  height: 32px;
  background: url("${logo}") no-repeat;
  background-size: contain;
  display: flex;
  justify-content: end;
  align-items: center;
  gap: 1rem;
`;

export const ThemeSwitcher = styled.div`
  width: 80px;
  height: 20px;
  background: url("${iconMoon}") no-repeat center right;
  background-size: contain;
  position: relative;
  z-index: 1;

  & input {
    appearance: none;
    width: 40px;
    height: 100%;
    position: absolute;
    cursor: pointer;
    z-index: 999;
  }

  &::after {
    content: "";
    width: 40px;
    height: 20px;
    border-radius: 10px;
    position: absolute;
    background-color: #757575;
    z-index: 2;
  }

  &::before {
    content: "";
    position: absolute;
    left: 3px;
    top: 50%;
    transform: translateY(-50%);
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background-color: white;
    transition: 0.3s;
    z-index: 3;
  }

  &:has(input:checked)::after {
    background-color: #a445ed;
  }

  &:has(input:checked)::before {
    left: 23px;
  }
`;

export const FontSelector = styled.select`
  font-size: 14px;
  font-weight: 700;
  font-family: inherit;
  color: ${({ theme }) => theme.colors.text};
  border: none;
  appearance: none;
  background: url("${iconArrowDown}") no-repeat right 10px center;
  padding-right: 2rem;
  border-right: solid 1px #E9E9E9;
`;

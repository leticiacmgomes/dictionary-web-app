import { useStore } from "../../store/store";
import { useThemeStore } from "../../store/themeStore";
import { FontSelector, HeaderContainer, ThemeSwitcher } from "./Header.styles";

export const Header = () => {
  const { toggleTheme } = useThemeStore();
  const { setFont } = useStore();

  return (
    <HeaderContainer>
       <FontSelector name="font" id="font" onChange={(e) => setFont(e.target.value)}>
          <option value="Inter">Sans Serif</option>
          <option value="Lora">Serif</option>
          <option value="Inconsolata">Mono</option>
        </FontSelector>
      <ThemeSwitcher>
        <input onChange={toggleTheme} type="checkbox" />
      </ThemeSwitcher>
    </HeaderContainer>
  );
};

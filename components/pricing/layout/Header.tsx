import HeaderHoverLineIcon from "@/components/icons/HeaderHoverLineIcon";
import HeaderMenu from "@/components/pricing/layout/HeaderMenu";
import HeaderLeftPart from "@/components/layout/HeaderLeftPart";
import HeaderMenu2 from "@/components/pricing/layout/HeaderMenu2";
import HeaderRightPart from "@/components/layout/HeaderRightPart";

export default function Header() {
  return (
    <header id="header" className="header pricing-page" data-v-7834ee4a="" data-v-f0103df8="">
      <div className="header__menu-overlay" data-v-f0103df8="" />
      <HeaderHoverLineIcon />
      <HeaderMenu />
      <button
        className="header__left-mob-btn [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
        data-v-f0103df8=""
      >
        {" menu "}
      </button>
      <HeaderLeftPart />
      <HeaderMenu2 />
      <a
        href="/book-now"
        className="header__left-mob-btn [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
        data-v-f0103df8=""
      >
        {" book "}
      </a>
      <HeaderRightPart />
    </header>
  );
}

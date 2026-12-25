import { withBasePath } from "@/lib/base-path";
import HeaderHoverLineIcon from "@/components/icons/HeaderHoverLineIcon";
import HeaderMenu from "@/components/home/layout/HeaderMenu";
import DontBoardIcon from "@/components/icons/DontBoardIcon";
import HeaderMenu2 from "@/components/home/layout/HeaderMenu2";
import HeaderRightPart from "@/components/layout/HeaderRightPart";
import HeaderDog from "@/components/ui/HeaderDog";

export default function Header() {
  return (
    <header id="header" className="header" data-v-c4136270="" data-v-f0103df8="">
      <div className="header__menu-overlay" data-v-f0103df8="" />
      <HeaderHoverLineIcon />
      <HeaderMenu />
      <button
        className="header__left-mob-btn [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
        data-v-f0103df8=""
      >
        {" menu "}
      </button>
      <div className="header__left-part" data-v-f0103df8="">
        <a
          aria-current="page"
          href={withBasePath("/")}
          className="router-link-active router-link-exact-active common-logo"
          data-v-f0103df8=""
        >
          <HeaderDog />
          <div className="header__dont-board" data-v-f0103df8="" {...{ to: "/" }}>
            <DontBoardIcon />
          </div>
        </a>
      </div>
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

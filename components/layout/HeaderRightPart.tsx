import BackgroundPlashIcon from "@/components/icons/BackgroundPlashIcon";
import BackgroundPlashP2Icon from "@/components/icons/BackgroundPlashP2Icon";

export default function HeaderRightPart() {
  return (
    <nav className="header__right-part" data-v-f0103df8="">
      <a
        href="/book-now"
        className="btn-nav btn-nav__plash [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
        id="header-hover__btn"
        data-v-f0103df8=""
      >
        {" book now "}
        <BackgroundPlashIcon />
        <BackgroundPlashP2Icon />
      </a>
    </nav>
  );
}

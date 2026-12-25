import { withBasePath } from "@/lib/base-path";
import HeaderMenuNav from "@/components/home/layout/HeaderMenuNav";
import HeaderDog from "@/components/ui/HeaderDog";

export default function HeaderMenu() {
  return (
    <div className="header__menu" data-v-f0103df8="">
      <div className="header__menu-circle n1" data-v-f0103df8="" />
      <div className="header__menu-circle n2" data-v-f0103df8="" />
      <div className="header__menu-circle n3" data-v-f0103df8="" />
      <div className="header__menu-circle n4" data-v-f0103df8="" />
      <div className="header__menu-circle n5" data-v-f0103df8="" />
      <div className="header-menu__mob-header" data-v-f0103df8="">
        <a aria-current="page" href={withBasePath("/")} className="router-link-active router-link-exact-active" data-v-f0103df8="">
          <HeaderDog />
        </a>
        <button
          className="p2-medium [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
          data-v-f0103df8=""
        >
          close
        </button>
      </div>
      <HeaderMenuNav />
    </div>
  );
}

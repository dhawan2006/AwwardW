import { withBasePath } from "@/lib/base-path";
import BtnNav, { type BtnNavProps } from "@/components/ui/BtnNav";
import btnNavsContent from "@/content/pricing-btn-navs.json";

const btnNavs = btnNavsContent as BtnNavProps[];

export default function Active() {
  return (
    <nav className="active header__menu-nav" data-v-f0103df8="">
      <a
        aria-current="page"
        href={withBasePath("/pricing")}
        className="router-link-active router-link-exact-active btn-nav"
        data-v-f0103df8=""
      >
        <div className="link-wrap" data-v-f0103df8="" data-v-6acff8ec="">
          <p
            className="link__text [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
            data-v-6acff8ec=""
          >
            pricing
          </p>
        </div>
      </a>
      {btnNavs.map((item, i) => (
        <BtnNav key={i} {...item} />
      ))}
    </nav>
  );
}

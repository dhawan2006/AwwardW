import BtnNav, { type BtnNavProps } from "@/components/ui/BtnNav";
import btnNavsContent from "@/content/home-btn-navs.json";

const btnNavs = btnNavsContent as BtnNavProps[];

export default function Active() {
  return (
    <nav className="active header__menu-nav" data-v-f0103df8="">
      {btnNavs.map((item, i) => (
        <BtnNav key={i} {...item} />
      ))}
    </nav>
  );
}

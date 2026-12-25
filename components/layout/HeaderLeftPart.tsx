import { withBasePath } from "@/lib/base-path";
import DontBoardIcon from "@/components/icons/DontBoardIcon";
import HeaderDog from "@/components/ui/HeaderDog";

export default function HeaderLeftPart() {
  return (
    <div className="header__left-part" data-v-f0103df8="">
      <a href={withBasePath("/")} className="common-logo" data-v-f0103df8="">
        <HeaderDog />
        <div className="header__dont-board" data-v-f0103df8="" {...{ to: "/" }}>
          <DontBoardIcon />
        </div>
      </a>
    </div>
  );
}

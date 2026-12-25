import { withBasePath } from "@/lib/base-path";

export type BtnNavProps = {
  link: string;
  description: string;
};

export default function BtnNav({ link, description }: BtnNavProps) {
  return (
    <a href={withBasePath(link)} className="btn-nav" data-v-f0103df8="">
      <div className="link-wrap" data-v-f0103df8="" data-v-6acff8ec="">
        <p
          className="link__text [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
          data-v-6acff8ec=""
        >
          {description}
        </p>
      </div>
    </a>
  );
}

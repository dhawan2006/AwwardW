import { withBasePath } from "@/lib/base-path";
import CardHoverElem from "@/components/blog/ui/CardHoverElem";

export default function CardSection() {
  return (
    <article className="blog-card" data-v-2f659bdd="" data-v-8da9f88d="">
      <CardHoverElem />
      <CardHoverElem />
      <div className="blog-card__top" data-v-8da9f88d="">
        <div className="blog-card__top-wrap" data-v-8da9f88d="">
          <p
            className="blog-card__date [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
            data-v-8da9f88d=""
          >
            03 Dec, 2023
          </p>
          <div className="blog-card__image" data-v-8da9f88d="">
            <img
              src={withBasePath("/card/medium-pgcb10-jack-russell-terrier-puppy-being-rin.png")}
              alt="What you need to know about bathing your pet. "
              data-v-8da9f88d=""
            />
          </div>
        </div>
      </div>
      <p
        className="blog-card__title [font-family:Bayon] text-[length:1.875rem] not-italic font-[400] tracking-[-.0375rem] leading-[100%] uppercase max-[1025px]:text-[length:1.25rem] max-[1025px]:tracking-[-.025rem]"
        data-v-8da9f88d=""
      >
        {"What you need to know about bathing your pet. "}
      </p>
    </article>
  );
}

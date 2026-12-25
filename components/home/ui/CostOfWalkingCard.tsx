export type CostOfWalkingCardProps = {
  description: string;
  description2: string;
  description22: string;
};

export default function CostOfWalkingCard({ description, description2, description22 }: CostOfWalkingCardProps) {
  return (
    <div className="cost-of-walking__card" data-v-110c9972="">
      <div className="card-cost-walk" data-v-110c9972="" data-v-fd56e808="">
        <div className="card-cost-walk__content" data-v-fd56e808="">
          <p
            className="card-cost__name [font-family:Bayon] text-[length:1.875rem] not-italic font-[400] tracking-[-.0375rem] leading-[100%] uppercase max-[1025px]:text-[length:1.25rem] max-[1025px]:tracking-[-.025rem]"
            data-v-fd56e808=""
          >
            {description}
          </p>
          <div className="card-cost__wrap-price" data-v-fd56e808="">
            <p
              className="card-cost__from [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
              data-v-fd56e808=""
            >
              from
            </p>
            <p
              className="card-cost__price [font-family:Bayon] text-[length:6rem] not-italic font-[400] tracking-[-.12rem] leading-[78%] uppercase max-[1025px]:text-[length:3.5rem] max-[1025px]:tracking-[-.07rem]"
              data-v-fd56e808=""
            >
              {description2}
            </p>
          </div>
          <p
            className="card-cost__description [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
            data-v-fd56e808=""
          >
            {description22}
          </p>
        </div>
        <a href="/book-now" className="card-cost-walk__button" data-v-fd56e808="">
          <div className="button-wrap" data-v-fd56e808="" data-v-a323671e="">
            <div className="left-circle" data-v-a323671e="" />
            <div className="button-wrap__content" data-v-a323671e="">
              <div className="button-wrap__left-circle" data-v-a323671e="" />
              <p
                className="button-wrap__text [font-family:Bayon] text-[length:1.875rem] not-italic font-[400] tracking-[-.0375rem] leading-[100%] uppercase max-[1025px]:text-[length:1.25rem] max-[1025px]:tracking-[-.025rem]"
                data-v-a323671e=""
              >
                try it
              </p>
              <div className="button-wrap__right-circle" data-v-a323671e="" />
            </div>
            <div className="right-circle" style={{ right: "undefinedpx" } as React.CSSProperties} data-v-a323671e="" />
          </div>
        </a>
      </div>
    </div>
  );
}

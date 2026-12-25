import ArrowIcon from "@/components/pricing/icons/ArrowIcon";
import GraphicIcon6 from "@/components/pricing/icons/GraphicIcon6";
import AccordionServiceSection from "@/components/pricing/sections/AccordionServiceSection";
import AccordionServiceSection2 from "@/components/pricing/sections/AccordionServiceSection2";
import PriceItem from "@/components/pricing/ui/PriceItem";

export default function DetailsSection() {
  return (
    <section className="pricing__details" data-v-7834ee4a="">
      <div className="price-details" data-v-7834ee4a="" data-v-504ebf69="">
        <div className="price__list" data-v-504ebf69="">
          <PriceItem
            description="Singular walks (30 min)"
            description2="$30"
            description22="To just test the service"
          />
          <PriceItem
            description="Twice a week"
            description2={"$224\\mo."}
            description22="Breaks down to $28 per walk"
          />
          <div className="price-item" data-v-504ebf69="">
            <div className="card-cost-walk" data-v-504ebf69="" data-v-fd56e808="">
              <div className="pt56 card-cost-walk__content" data-v-fd56e808="">
                <p
                  className="card-cost__name [font-family:Bayon] text-[length:1.875rem] not-italic font-[400] tracking-[-.0375rem] leading-[100%] uppercase max-[1025px]:text-[length:1.25rem] max-[1025px]:tracking-[-.025rem]"
                  data-v-fd56e808=""
                >
                  Three times a week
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
                    $312\mo.
                  </p>
                </div>
                <p
                  className="card-cost__description [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
                  data-v-fd56e808=""
                >
                  Breaks down to $26 per walk
                </p>
                <div className="card-cost__most-popular" data-v-fd56e808="">
                  <p data-v-fd56e808="">most popular</p>
                </div>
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
                  <div
                    className="right-circle"
                    style={{ right: "undefinedpx" } as React.CSSProperties}
                    data-v-a323671e=""
                  />
                </div>
              </a>
            </div>
          </div>
          <PriceItem
            description="Four times a week"
            description2={"$384\\mo."}
            description22="Breaks down to $24 per walk"
          />
        </div>
        <div className="price-info" data-v-504ebf69="">
          <div className="price-content__mob-plash" data-v-504ebf69="" />
          <div className="price-info__decor-circle" data-v-504ebf69="" />
          <div className="price-info__decor-circle-light" data-v-504ebf69="" />
          <div className="price-info__content" data-v-504ebf69="">
            <ArrowIcon />
            <div className="add-services" data-v-504ebf69="">
              <p
                className="h10 [font-family:Bayon] text-[length:1rem] not-italic font-[400] tracking-[-.02rem] leading-[100%] uppercase max-[1025px]:text-[length:.875rem] max-[1025px]:tracking-[-.0175rem]"
                data-v-504ebf69=""
              >
                more walks
              </p>
              <p
                className="h10 [font-family:Bayon] text-[length:1rem] not-italic font-[400] tracking-[-.02rem] leading-[100%] uppercase max-[1025px]:text-[length:.875rem] max-[1025px]:tracking-[-.0175rem]"
                data-v-504ebf69=""
              >
                more savings
              </p>
            </div>
            <div className="price-circle" data-v-504ebf69="">
              <GraphicIcon6 />
            </div>
          </div>
        </div>
      </div>
      <div className="price-details" data-v-7834ee4a="" data-v-41b1672f="">
        <AccordionServiceSection />
        <AccordionServiceSection2 />
      </div>
    </section>
  );
}

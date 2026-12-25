import { withBasePath } from "@/lib/base-path";
import GraphicIcon14 from "@/components/home/icons/GraphicIcon14";
import ArrowIcon3 from "@/components/home/icons/ArrowIcon3";
import CostOfWalkingCard from "@/components/home/ui/CostOfWalkingCard";

export default function CostOfWalkingSection() {
  return (
    <section className="cost-of-walking" data-v-c4136270="">
      <div className="cost-of-walking" data-v-c4136270="" data-v-110c9972="">
        <div className="cost-of-walking__wrap" data-v-110c9972="">
          <div className="cost-of-walking__title-part" data-v-110c9972="">
            <GraphicIcon14 />
            <h4
              className="cost-of-walking__title [font-family:Bayon] text-[length:6rem] not-italic font-[400] tracking-[-.12rem] leading-[78%] uppercase max-[1025px]:text-[length:3.5rem] max-[1025px]:tracking-[-.07rem]"
              data-v-110c9972=""
            >
              cost of walking
            </h4>
          </div>
          <div className="cost-of-walking__cards-wrap" data-v-110c9972="">
            <CostOfWalkingCard
              description="Singular walks (30 min)"
              description2="$30"
              description22="To just test the service"
            />
            <CostOfWalkingCard
              description="Twice a week"
              description2={"$224\\mo."}
              description22="Breaks down to $28 per walk"
            />
            <div className="cost-of-walking__card" data-v-110c9972="">
              <div className="card-cost-walk" data-v-110c9972="" data-v-fd56e808="">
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
            <div className="cost-of-walking__card" data-v-110c9972="">
              <a href={withBasePath("/pricing")} className="cost-of-walking__card-empty" data-v-110c9972="">
                <p
                  className="white-text [font-family:Bayon] text-[length:1.875rem] not-italic font-[400] tracking-[-.0375rem] leading-[100%] uppercase max-[1025px]:text-[length:1.25rem] max-[1025px]:tracking-[-.025rem]"
                  data-v-110c9972=""
                >
                  pricing page
                </p>
                <div className="circle-with-arrow" data-v-110c9972="">
                  <ArrowIcon3 />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

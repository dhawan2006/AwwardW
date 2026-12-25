import PricingBallsIcon from "@/components/pricing/icons/PricingBallsIcon";
import PricingBgMobileIcon from "@/components/pricing/icons/PricingBgMobileIcon";
import PricingBgMobile2Icon from "@/components/pricing/icons/PricingBgMobile2Icon";

export default function TheMoreYourSection() {
  return (
    <section className="pricing__main" data-v-7834ee4a="">
      <div className="pricing__main-bg" data-v-7834ee4a="">
        <div className="pricing__main-bg-plash" data-v-7834ee4a="" />
        <PricingBallsIcon />
        <PricingBgMobileIcon />
        <PricingBgMobile2Icon />
      </div>
      <div className="pricing__main-content" data-v-7834ee4a="">
        <div data-v-7834ee4a="" />
        <div className="pricing__main-title" data-v-7834ee4a="">
          <p
            className="pricing__sub-title opacity-[0] [font-family:Neue_Montreal] text-[length:.875rem] not-italic font-[500] leading-[100%] uppercase"
            data-v-7834ee4a=""
          >
            {" pricing "}
          </p>
          <h1
            className="pricing__title opacity-[0] [font-family:Bayon] text-[length:6rem] not-italic font-[400] tracking-[-.12rem] leading-[78%] uppercase max-[1025px]:text-[length:3.5rem] max-[1025px]:tracking-[-.07rem]"
            data-v-7834ee4a=""
          >
            The more your pet walks,
            <br data-v-7834ee4a="" />
          </h1>
        </div>
        <div className="pricing__main-description" data-v-7834ee4a="">
          <p
            className="pricing__description opacity-[0] [font-family:Bayon] text-[length:1rem] not-italic font-[400] tracking-[-.02rem] leading-[100%] uppercase max-[1025px]:text-[length:.875rem] max-[1025px]:tracking-[-.0175rem]"
            data-v-7834ee4a=""
          >
            the more the price drops!
          </p>
        </div>
      </div>
    </section>
  );
}

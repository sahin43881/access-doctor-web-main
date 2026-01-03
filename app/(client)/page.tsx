import Simple from "@/components/layout/Simple";
import Home from "../../components/layout/Home";
import Reted from "../../components/layout/Rated";
import Help from "@/components/layout/Help";
import Always from "@/components/layout/Always";
import SliderDiv from "@/components/layout/SliderDiv";
import DeliveryCard from "@/components/layout/DeliveryCard";
import Patients from "@/components/layout/patients";
import img1 from "@/public/who-we-are/Banner1.png";

export default function HomePage() {
  return (
    <div>
      <Home />
      <Reted />
      <Simple />
      <Help />
      <Always
        title="Always here for you."
        para="With all the health essentials you need for you and your family."
      />
      <SliderDiv />
      <DeliveryCard
        variant="home"
        title="Your essentials delivered the very "
        highlight="next day."
        description="We know how important your treatment is to your health and wellbeing. That’s why Access Doctor is an easy and affordable way to get your essentials exactly when you need it – opt-in for our special next day delivery."
        bgColor="bg-[#031C3A]"
        image={img1}
      />
      <Patients />
    </div>
  );
}

import Header from "../ui/Header";
import PopUpBox from "../ui/PopUpBox";
import Section from "../ui/Section";
import SignUpForm from "../ui/SignUpPageUIs/SignUpForm";
import SignupSectionDescItem1 from "../ui/SignUpPageUIs/SignupSectionDescItem1";
import WelcomPopUpBox from "../ui/WelcomPopUpBox";

function Signup() {
  return (
    <div className="dotted-bg">
      <PopUpBox>
        <WelcomPopUpBox />
      </PopUpBox>
      <div className="">
        <Header type="logoAndToggler" />
        <main className="h-dvh overflow-scroll">
          <Section>
            <SignupSectionDescItem1 />
            <SignUpForm />
          </Section>
          ;
        </main>
      </div>
    </div>
  );
}

export default Signup;

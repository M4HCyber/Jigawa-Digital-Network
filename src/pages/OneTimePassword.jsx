import { HiMiniMinusSmall, HiOutlineEnvelope } from "react-icons/hi2";
import { BsCheck2Circle } from "react-icons/bs";
import Header from "../ui/Header";
import Section from "../ui/Section";
import OTPInput from "../ui/OneTimePasswordUIs/OTPInput";
import { Link } from "react-router-dom";
import Button from "../ui/Button";

const verified = true;

function OneTimePassword() {
  return (
    <div className="dotted-bg h-dvh">
      <Header type="logoAndToggler" />
      <Section type="column">
        <div className="flex items-center justify-center">
          <div className="flex flex-col gap-6 rounded-xl border-[1px] border-border-brand bg-white-foreground px-10 py-8">
            <div className="flex items-center">
              <span className="rounded rounded-round border-6 border-bg-grey-50 bg-bg-highlight p-2 text-2xl text-primary">
                {verified ? <BsCheck2Circle /> : <HiOutlineEnvelope />}
              </span>
            </div>
            <div>
              <h3 className="font-bold">Verify your Email</h3>
              <p className="text-xs">
                Enter your 6-digit OTP code we sent to{" "}
                <span className="font-semibold">johndoe@gmail.com</span>
              </p>
              <div></div>
            </div>
            <div className="flex items-center gap-1">
              <OTPInput />
              <OTPInput />
              <OTPInput />

              <HiMiniMinusSmall className="text-3xl font-bold text-grey-400-muted" />

              <OTPInput />
              <OTPInput />
              <OTPInput />
            </div>
            <Button to="/" type="input-submit">
              Continue
            </Button>
            <p>
              Didn't get the code?{" "}
              <Link className="text-sm text-primary-600-link">
                Resend Code
              </Link>{" "}
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}

export default OneTimePassword;

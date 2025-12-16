import { Link } from "react-router-dom";
import Button from "../Button";
import InputForm from "./InputForm";
import SignupDropDown from "./SignupDropDown";
import Checkbox from "./Checkbox";

function SignUpForm() {
  return (
    <div className="rounded-[3.5rem] bg-bg-grey-100 p-10">
      <form className="flex flex-col gap-3 rounded-xl bg-white-foreground px-10 py-6">
        <InputForm placeholder="John Doe" label="Name" name="name" />
        <InputForm
          placeholder="name@example.com"
          label="Email Address"
          name="emailAddress"
        />
        <InputForm
          placeholder="081 350 080 092 (Optional)"
          label="Phone / WhatsApp  (Optional)"
          name="phoneNumber"
          description="We'ill use this for event reminders on WhatsApp"
        />
        <SignupDropDown label="Role" name="role" />
        <InputForm
          placeholder="e.g Dutse"
          label="Location (City/LGA)"
          name="location"
        />
        <Checkbox label="Send me updates about events and resources." />
        <Button to="/dashboard" type="input-submit">
          Join the Network
        </Button>
        <p className="text-center text-sm">
          Already a member?{" "}
          <Link className="text-primary-600-link" to="/login">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default SignUpForm;

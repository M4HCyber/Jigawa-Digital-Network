import { Link } from "react-router-dom";
import Button from "../Button";
import InputForm from "../SignUpPageUIs/InputForm";

function SignInForm() {
  return (
    <div className="flex w-full items-center justify-center">
      <form
        action=""
        onSubmit={(e) => e.preventDefault()}
        className="flex flex-col gap-5 rounded-xl border-[1px] border-border-brand bg-white-foreground p-10"
      >
        <div>
          <h3 className="text-2xl font-bold">Welcome Back!</h3>
          <p>Sign in to access your community, events, and learning.</p>
        </div>
        <InputForm
          label="Email or Phone"
          placeholder="name@example.com or 080..."
          description="We'll send a secure link or code"
        />
        <Button to="/otp" type="input-submit">
          Continue
        </Button>
        <p className="text-center text-sm">
          No account yet?{" "}
          <Link to="/signup" className="text-primary-600-link">
            Join the Network
          </Link>{" "}
        </p>
      </form>
    </div>
  );
}

export default SignInForm;

import Header from "../ui/Header";
import Section from "../ui/Section";
import SignInForm from "../ui/SignInUIs/SignInForm";

function Login() {
  return (
    <div className="dotted-bg h-dvh">
      <Header type="logoAndToggler" />
      <Section type="column">
        <SignInForm />
      </Section>
    </div>
  );
}

export default Login;

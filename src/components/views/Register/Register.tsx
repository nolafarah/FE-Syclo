import { Button, Card, CardBody, Input } from "@nextui-org/react";
import Image from "next/image";
import Link from "next/link";
import useRegister from "./useRegister";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

const Register = () => {
  const { visiblePassword, handleVisiblePassword } = useRegister();
  return (
    <div className="flex w-full flex-col lg:flex-row items-center justify-center gap-10 lg:gap-20">
      <div className="flex w-full lg:w-auto flex-col items-center justify-center gap-2">
        <Image
          src="/images/general/logo-syclo.png"
          alt="logo"
          className="self-start ml-2 sm:ml-4 w-16 sm:w-20 lg:w-24 h-auto object-contain"
          width={180}
          height={180}
        />
        <div className="my-auto flex items-center justify-center">
          <Image
            src="/images/illustration/register.png"
            alt="register"
            className="w-64 sm:w-80 lg:w-[440px] h-auto object-contain"
            width={1024}
            height={1024}
          />
        </div>
      </div>
      <Card className="w-full max-w-full sm:w-auto">
        <CardBody className="p-8 sm:p-8">
          <h2 className="text-xl font-bold text-[#458057]">Create Account</h2>
          <p className="mb-4 text-small">
            Have an account?{" "}
            <Link href="/login" className="font-semibold text-[#458057]">
              Login here
            </Link>
          </p>
          <form className="flex w-full sm:w-80 flex-col gap-4">
            <Input
              type="text"
              label="Full Name"
              variant="bordered"
              autoComplete="off"
            />
            <Input
              type="text"
              label="Username"
              variant="bordered"
              autoComplete="off"
            />
            <Input
              type="email"
              label="Email"
              variant="bordered"
              autoComplete="off"
            />
            <Input
              type={visiblePassword.password ? "text" : "password"}
              label="Password"
              variant="bordered"
              autoComplete="off"
              endContent={
                <Button
                  isIconOnly
                  className="focus:outline-none"
                  type="button"
                  onClick={() => handleVisiblePassword("password")}
                >
                  {visiblePassword.password ? (
                    <FaEye className="text-xl text-default-400 pointer-events-none" />
                  ) : (
                    <FaEyeSlash />
                  )}
                </Button>
              }
            />
            <Input
              type={visiblePassword.passwordConfirmation ? "text" : "password"}
              label="Password Confirmation"
              variant="bordered"
              autoComplete="off"
              endContent={
                <Button
                  isIconOnly
                  className="focus:outline-none"
                  type="button"
                  onClick={() => handleVisiblePassword("passwordConfirmation")}
                >
                  {visiblePassword.passwordConfirmation ? (
                    <FaEye className="text-xl text-default-400 pointer-events-none" />
                  ) : (
                    <FaEyeSlash />
                  )}
                </Button>
              }
            />
            <Button className="bg-[#458057] text-white" size="lg" type="submit">
              Register
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
};

export default Register;

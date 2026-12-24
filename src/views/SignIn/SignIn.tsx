"use client";
import React, { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { InputForm } from "@components/ui/InputForm";

import { Button } from "@components/ui/Button";
import { SignInFormValues } from "@app-types/dataTypes";
import { ShoppingCartContext } from "@context/ShoppingCartContext";
import { SIGN_IN_RULES } from "@utils/formValidations";
import { FieldError } from "@components/ui/FieldError";

export const SignIn = () => {
  const router = useRouter();
  const context = useContext(ShoppingCartContext);
  const [view, setView] = useState("user-info");
  const [formValues, setFormValues] = useState<SignInFormValues>({});

  const [loginError, setLoginError] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SignInFormValues>({
    mode: "onTouched",
  });

  useEffect(() => {
    const account = localStorage.getItem("account") ?? "{}";
    setFormValues(JSON.parse(account));
  }, []);

  if (!context) return null;

  const isAccountLocalStorage = Object.keys(formValues).length === 0;
  const isAccountLocalState = context.account
    ? Object.keys(context.account).length === 0
    : true;
  const isUserAccount = !isAccountLocalStorage || !isAccountLocalState;

  const handleSignIn = () => {
    const stringifiedSignOut = JSON.stringify(false);
    localStorage.setItem("sign-out", stringifiedSignOut);
    context.setSignOut(false);
    router.replace("/");
  };

  const renderCreateUserInfo = () => {
    const onSubmit = (data: any) => {
      localStorage.setItem("account", JSON.stringify(data));
      context.setAccount(data);
      handleSignIn();
    };

    return (
      <div className="flex sm:mx-auto sm:w-80 sm:max-w-sm min-h-full flex-col justify-center px-10 py-10 lg:px-8 border-2 rounded-lg gap-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h2 className="text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
            Welcome
          </h2>
        </div>

        <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
          <div className="mt-2">
            <InputForm
              label="name"
              type="text"
              id="name"
              {...register("name", SIGN_IN_RULES.name)}
              placeholder="insert to name"
              className="w-full"
              autoComplete="name"
            />
            <FieldError error={errors.name} />

          </div>

          <div className="mt-2">
            <InputForm
              label="Email address"
              type="text"
              id="email"
              {...register("email", SIGN_IN_RULES.email)}
              placeholder="you@example.com"
              className="w-full"
              autoComplete="email"
              required
            />
            <FieldError error={errors.email} />
          </div>

          <div className="mt-2">
            <InputForm
              label="Password"
              type="text"
              id="password"
              {...register("password", SIGN_IN_RULES.password)}
              placeholder="••••••••"
              className="w-full"
              autoComplete="new-password"
              required
            />
            <FieldError error={errors.password} />
          </div>

          <div className="pt-3">
            <Button type="submit" className="justify-center">
              Create
            </Button>
          </div>
        </form>
      </div>
    );
  };

  const renderLogin = () => {
    const onLoginSubmit = (data: SignInFormValues) => {
      const savedEmail = formValues.email || context.account?.email;
      const savedPassword = formValues.password || context.account?.password;

      if (data.email !== savedEmail || data.password !== savedPassword) {
        setLoginError(
          "El correo o la contraseña no coinciden con la cuenta registrada.",
        );
        return;
      }

      setLoginError("");
      handleSignIn();
    };

    return (
      <div className="flex min-h-full flex-col justify-center px-6 py-10 lg:px-8 md:border-2 lg:border-2 rounded-lg gap-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h2 className="text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
            Sign in to your account
          </h2>
        </div>
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <form
            className="space-y-3"
            onSubmit={handleSubmit(onLoginSubmit)}
            noValidate
          >
            <div className="mt-2">
              <InputForm
                label="Email address"
                type="email"
                id="login-email"
                {...register("email", SIGN_IN_RULES.email)}
                placeholder="you@example.com"
                className="w-full"
                autoComplete="email"
              />
              <FieldError error={errors.email} />
            </div>
            <div className="mt-2">
              <InputForm
                label="Password"
                type="password"
                id="login-password"
                {...register("password", SIGN_IN_RULES.password)}
                placeholder="••••••••"
                className="w-full"
                autoComplete="current-password"
              />
              <FieldError error={errors.password} />
            </div>

            <FieldError error={loginError} />

            <div className="text-sm flex justify-end">
              <span className="font-semibold text-black hover:text-slate-400 cursor-pointer">
                Forgot password?
              </span>
            </div>
            <div className="flex justify-center">
              <Button
                type="submit"
                disabled={!isUserAccount}
                className="justify-center"
              >
                Login
              </Button>
            </div>
          </form>
        </div>
        <div className="flex justify-center">
          <Button
            type="button"
            onClick={() => {
              setLoginError("");
              reset();
              setView("create-user-info");
            }}
            disabled={isUserAccount}
            className="justify-center"
          >
            Sign up
          </Button>
        </div>
      </div>
    );
  };

  const renderView = () =>
    view === "create-user-info" ? renderCreateUserInfo() : renderLogin();

  return <>{renderView()}</>;
};

"use client";
import React, { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { InputForm } from "@components/ui/InputForm";

import { Button } from "@components/ui/Button";
import { SignInFormValues } from "@app-types/dataTypes";
import { ShoppingCartContext } from "@context/ShoppingCartContext";

export const SignIn = () => {
  const router = useRouter();
  const context = useContext(ShoppingCartContext);
  const [view, setView] = useState("user-info");
  const [formValues, setFormValues] = useState<SignInFormValues>({});

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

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
              {...register("name")}
              placeholder="insert to name"
              className="w-full"
              required
            />
            {typeof errors?.name?.message === "string" && errors.name.message}
          </div>

          <div className="mt-2">
            <InputForm
              label="Email address"
              type="text"
              id="email"
              {...register("email")}
              placeholder="you@example.com"
              className="w-full"
              required
            />
            {typeof errors?.email?.message === "string" && errors.email.message}
          </div>

          <div className="mt-2">
            <InputForm
              label="Password"
              type="text"
              id="password"
              {...register("password")}
              placeholder="••••••••"
              className="w-full"
              required
            />
            {typeof errors?.password?.message === "string" &&
              errors.password.message}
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
    return (
      <div className="flex min-h-full flex-col justify-center px-6 py-10 lg:px-8 md:border-2 lg:border-2 rounded-lg gap-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h2 className="text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
            Sign in to your account
          </h2>
        </div>
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <form className="space-y-3">
            <div className="mt-2">
              <InputForm
                label="Email address"
                type="email"
                id="email"
                defaultValue={formValues.email}
                placeholder="you@example.com"
                className="w-full"
              />
            </div>
            <div className="mt-2">
              <InputForm
                label="Password"
                type="password"
                id="password"
                defaultValue={formValues.password}
                placeholder="••••••••"
                className="w-full"
              />
            </div>
            <div className="text-sm flex justify-end">
              <a className="font-semibold text-black hover:text-slate-400">
                Forgot password?
              </a>
            </div>
            <div className="flex justify-center">
              <Button
                onClick={() => handleSignIn()}
                type="button"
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
            onClick={() => setView("create-user-info")}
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

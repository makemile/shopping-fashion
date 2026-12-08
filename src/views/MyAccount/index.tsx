"use client";
import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import "../../App.css";

import { Layout } from "@components/Layout";
import { ShoppingCartContext } from "@context/index";
import { Button } from "@components/ui/Button";
import { InputForm } from "@components/ui/InputForm";

export const MyAccount = () => {
  const context = useContext(ShoppingCartContext);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    shouldUnregister: true,
  });
  const rawAccount =
    typeof window !== "undefined"
      ? (localStorage.getItem("account") ?? "{}")
      : "{}";
  const date = JSON.parse(rawAccount);

  if (!context) return null;
  const onSubmit = (data: any) => {
    localStorage.setItem("account", JSON.stringify(data));
    context.setAccount(data);
  };

  return (
    <Layout>
      <div className="flex sm:mx-auto sm:w-80 sm:max-w-sm min-h-full flex-col justify-center px-10 py-10 lg:px-8 border-2 rounded-lg gap-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h2 className="text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
            Edit personal account
          </h2>
        </div>
        <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
          <div className="mt-2">
            <InputForm
              label="name"
              type="text"
              id="name"
              defaultValue={date.name}
              {...register("name", { required: "name is required" })}
              autoComplete="on"
              placeholder="insert to name"
              className="w-full"
              required
            />
            {errors?.name?.message?.toString()}
          </div>
          <div className="mt-2">
            <InputForm
              label="Email address"
              type="email"
              id="email"
              defaultValue={date.email}
              {...register("email", { required: "email is required" })}
              autoComplete="on"
              placeholder="you@example.com"
              className="w-full"
              required
            />
            {errors?.email?.message?.toString()}
          </div>
          <div className="mt-2">
            <InputForm
              label="Password"
              type="password"
              id="password"
              defaultValue={date.password}
              {...register("password", {
                required: "password is required",
              })}
              autoComplete="on"
              placeholder="••••••••"
              className="w-full"
            />
            {errors?.password?.message?.toString()}
          </div>
          <div className="flex justify-center pt-4">
            <Button type="submit" className="justify-center">
              Edit
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

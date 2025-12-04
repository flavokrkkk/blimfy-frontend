import { ERouteNames } from "@/shared/libs/utils/routeVariables";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { RegisterSchema, TypeRegisterSchema } from "../schemes/registerSchema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/shared/ui/form";
import { CircleAlert } from "lucide-react";
import clsx from "clsx";
import { useRegistration } from "../hooks/useRegistration";

export const RegisterForm = () => {
  const { isPending, mutate } = useRegistration();

  const form = useForm<TypeRegisterSchema>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      email: "",
      username: "",
      password: "",
    },
  });

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = form;

  const onFormSubmit = (mutateDto: TypeRegisterSchema) => {
    mutate({ mutateDto });
    reset();
  };

  return (
    <Form {...form}>
      <form
        className="w-full bg-silver-100 flex-1 md:flex-auto rounded-3xl p-8 text-black flex flex-col justify-between"
        onSubmit={handleSubmit(onFormSubmit)}
      >
        <section className="w-full space-y-8">
          <h1 className="text-[34px] font-medium text-center">
            Create an account
          </h1>
          <section className="space-y-3">
            <FormField
              control={control}
              name="email"
              render={({ field }) => (
                <FormItem className="space-y-1 relative">
                  <FormControl>
                    <Input
                      disabled={isPending}
                      type="email"
                      className={clsx(
                        "h-[52px] rounded-2xl bg-zinc-200 placeholder:text-zinc-800 text-zinc-700",
                        errors.email && "border-red-600"
                      )}
                      placeholder="E-Mail"
                      {...field}
                    />
                  </FormControl>
                  {errors.email && (
                    <span className="absolute right-2 top-5 transform -translate-y-1/2 text-red-600">
                      <CircleAlert className="w-5 h-5" />
                    </span>
                  )}
                  <FormMessage className="text-xs font-light" />
                </FormItem>
              )}
            />
            <FormField
              control={control}
              name="username"
              render={({ field }) => (
                <FormItem className="space-y-1 relative">
                  <FormControl>
                    <Input
                      disabled={isPending}
                      className={clsx(
                        "h-[52px] rounded-2xl bg-zinc-200 placeholder:text-zinc-800 text-zinc-700",
                        errors.username && "border-red-600"
                      )}
                      placeholder="Username"
                      {...field}
                    />
                  </FormControl>
                  {errors.username && (
                    <span className="absolute right-2 top-5 transform -translate-y-1/2 text-red-600">
                      <CircleAlert className="w-5 h-5" />
                    </span>
                  )}
                  <FormMessage className="text-xs font-light" />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="password"
              render={({ field }) => (
                <FormItem className="space-y-1 relative">
                  <FormControl>
                    <Input
                      type="password"
                      disabled={isPending}
                      className={clsx(
                        "h-[52px] rounded-2xl bg-zinc-200 placeholder:text-zinc-800 text-zinc-700",
                        errors.password && "border-red-600"
                      )}
                      placeholder="Password"
                      {...field}
                    />
                  </FormControl>
                  {errors.password && (
                    <span className="absolute right-2 top-5 transform -translate-y-1/2 text-red-600">
                      <CircleAlert className="w-5 h-5" />
                    </span>
                  )}
                  <FormMessage className="text-xs font-light" />
                </FormItem>
              )}
            />
          </section>
        </section>
        <section className="w-full space-y-4">
          <Button
            disabled={isPending}
            className="w-full h-[52px] rounded-2xl"
            variant={"lilac"}
          >
            Continue
          </Button>
          <p className="text-center text-sm text-zinc-700 font-medium">
            Don’t have an account?{" "}
            <Link
              to={`/auth/${ERouteNames.LOGIN_ROUTE}`}
              className="text-lilac-100 cursor-pointer"
            >
              Login
            </Link>
          </p>
        </section>
      </form>
    </Form>
  );
};

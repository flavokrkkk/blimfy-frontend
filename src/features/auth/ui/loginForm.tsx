import { ERouteNames } from "@/shared/libs/utils/routeVariables";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/shared/ui/form";
import { CircleAlert } from "lucide-react";
import { LoginSchema, TypeLoginSchema } from "../schemes/loginSchema";
import clsx from "clsx";
import { useAuthorizate } from "../hooks/useAuthorizate";

export const LoginForm = () => {
  const { isPending, mutate } = useAuthorizate();

  const form = useForm<TypeLoginSchema>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const {
    control,
    reset,
    handleSubmit,
    formState: { errors },
  } = form;

  const onFormSubmit = (mutateDto: TypeLoginSchema) => {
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
            Login to account
          </h1>
          <section className="space-y-3">
            <FormField
              control={control}
              name="username"
              render={({ field }) => (
                <FormItem className="space-y-1 relative">
                  <FormControl>
                    <Input
                      disabled={isPending}
                      placeholder="Username"
                      className={clsx(
                        "h-[52px] rounded-2xl bg-zinc-200 placeholder:text-zinc-800 text-zinc-700",
                        errors.username && "border-red-600"
                      )}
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
                      disabled={isPending}
                      type="password"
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
            <p className="text-end text-sm text-zinc-700 cursor-pointer">
              Forgot a password?
            </p>
          </section>
        </section>
        <section className="w-full space-y-4">
          <Button
            disabled={isPending}
            className="w-full h-[52px] rounded-2xl"
            variant={"lilac"}
          >
            Login
          </Button>
          <p className="text-center text-sm text-zinc-700 font-medium">
            Don’t have an account?{" "}
            <Link
              to={`/auth/${ERouteNames.REGISTER_ROUTE}`}
              className="text-lilac-100 cursor-pointer"
            >
              Register
            </Link>
          </p>
        </section>
      </form>
    </Form>
  );
};

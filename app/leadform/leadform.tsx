// "use client";

import { useForm } from "react-hook-form";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { cn } from "~/lib/utils";
import type { FormType } from "~/types";
import FormLogger from "./formLogger";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";
import { useSearchParams } from "react-router";
import { useEffect } from "react";
import BusinessStart from "./steps/businessStart";
import HasChecking from "./steps/hasChecking";
import CompanyName from "./steps/companyName";
import EmailField from "./steps/emailField";
import PhoneNumber from "./steps/phoneNumber";
import FullName from "./steps/fullName";
import { Slider } from "~/components/ui/slider";
import { Button } from "~/components/ui/button";

const BUSINESS_TYPES = [
  {
    id: 1,
    label: "sole proprietorship",
  },
  {
    id: 2,
    label: "partnership",
  },
  {
    id: 3,
    label: "limited liability company (LLC)",
  },
];

const FUNDING_TIMEFRAMES = [
  "Within a week",
  "Within a month",
  "1-3 months",
  "3+ months",
];

export default function Leadform({
  currentStep,
  onNext,
  onChanges,
}: {
  currentStep: number;
  onNext: () => void;
  onChanges: (values: FormType) => void;
}) {
  const form = useForm<FormType>({
    defaultValues: {
      companyNeed: 5000,
    },
  });

  const [searchParams] = useSearchParams();

  const utmContent = searchParams.get("utm_content");

  console.log("utm", utmContent);

  useEffect(() => {
    form.setValue("httpReferer", document.referrer);
    form.setValue("utmContent", utmContent);
    const fetchData = async () => {
      if (window.navigator) {
        const ipResponse = await fetch(
          "https://api.ipify.org?format=json"
        ).then((res) => res.json());

        // debugger;
        form.setValue("remoteAddr", ipResponse?.ip || undefined);
      }
    };
    fetchData();
  }, []);

  form.watch((value) => {
    onChanges(value as FormType);
  });
  return (
    <Form {...form}>
      {/* <FormLogger formValues={form.watch()} /> */}

      <form className="space-y-4 [&_input]:h-14 [&_input]:text-lg [&_input]:bg-zinc-100">
        <FormField
          control={form.control}
          name="companyType"
          render={({ field }) => (
            <FormItem
              className={cn(
                "space-y-3 grid grid-cols-1",
                currentStep != 1 && "hidden"
              )}
            >
              {/* <FormLabel className="col-span-12 md:col-span-4">
                What type of business do you own?
              </FormLabel> */}
              <FormControl className="col-span-12 md:col-span-8">
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className=""
                >
                  {BUSINESS_TYPES.map((comType, index) => {
                    return (
                      <FormItem
                        key={"companytype-" + comType.id}
                        className={cn(
                          "flex items-center space-x-3 space-y-0 border border-gray-200 rounded-md px-5 h-14",
                          form.watch("companyType") == comType.id.toString() &&
                            "border-blue-400 border-[1.5px] bg-blue-50"
                        )}
                      >
                        <FormControl>
                          <RadioGroupItem value={comType.id.toString()} />
                        </FormControl>
                        <FormLabel className=" cursor-pointer h-full w-full capitalize text-lg">
                          {comType.label}
                        </FormLabel>
                      </FormItem>
                    );
                  })}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {currentStep == 0 && (
          <div className="space-y-4 ">
            <div className="flex items-center justify-between text-gray-600">
              <h4>$5,000</h4>
              <h4>$500,000</h4>
            </div>
            <Slider
              defaultValue={[form.watch("companyNeed") || 5000]}
              min={5000}
              max={500000}
              step={5000}
              onChange={(event: any) => {
                form.setValue("companyNeed", event.target?.value);
                console.log(event.target?.value);
              }}
            />

            <div className="flex items-center w-full gap-3">
              <FormField
                control={form.control}
                name="companyNeed"
                render={({ field }) => (
                  <FormItem
                    className={cn(
                      "flex-1 relative",
                      currentStep != 0 && "hidden"
                    )}
                  >
                    <FormLabel className="absolute top-[14px] text-lg left-5 text-gray-400">
                      $
                    </FormLabel>
                    <FormControl>
                      <Input {...field} className="pl-12" type="number" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* <Button type="button" onClick={onNext}>
                Continue
              </Button> */}
            </div>
          </div>
        )}

        <FormField
          control={form.control}
          name="companyRevenue"
          render={({ field }) => (
            <FormItem className={cn("relative", currentStep != 2 && "hidden")}>
              {/* <FormLabel>What was your revenue last month?</FormLabel> */}
              <FormLabel className="absolute top-[14px] text-lg left-5 text-gray-400">
                $
              </FormLabel>
              <FormControl>
                <Input {...field} type="number" className="pl-12" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {currentStep == 4 && <BusinessStart form={form} />}
        {currentStep == 5 && <HasChecking form={form} />}
        {currentStep == 6 && <CompanyName form={form} />}
        {currentStep == 7 && <EmailField form={form} />}
        {currentStep == 8 && <PhoneNumber form={form} />}
        {currentStep == 9 && <FullName form={form} />}

        <FormField
          control={form.control}
          name="companyFunds"
          render={({ field }) => (
            <FormItem
              className={cn(
                "space-y-3 grid grid-cols-1",
                currentStep != 3 && "hidden"
              )}
            >
              {/* <FormLabel className="col-span-12 md:col-span-4">
                How soon do you need the funds?
              </FormLabel> */}
              <FormControl className="col-span-12 md:col-span-8">
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className=""
                >
                  {FUNDING_TIMEFRAMES.map((timeframe, index) => {
                    return (
                      <FormItem
                        key={"funding-option-" + index}
                        className={cn(
                          "flex items-center space-x-3 space-y-0 border border-gray-200 rounded-md px-3 h-14",
                          form.watch("companyFunds") == timeframe &&
                            "border-blue-400 bg-blue-50 border-[1.5px]"
                        )}
                      >
                        <FormControl>
                          <RadioGroupItem value={timeframe} />
                        </FormControl>
                        <FormLabel className=" cursor-pointer h-full w-full capitalize text-lg">
                          {timeframe}
                        </FormLabel>
                      </FormItem>
                    );
                  })}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
}

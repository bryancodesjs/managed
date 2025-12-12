import { memo } from "react";
import { useForm, useFormContext } from "react-hook-form";
import type { FormType } from "~/types";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";
import { cn } from "~/lib/utils";

const BUSINESS_START_PRESETS = [
  "less than three months",
  "3-6 months ago",
  "6-12 months ago",
  "1-2 years",
  "2+ years",
  "I have not registered my business yet",
];
export default function BusinessStart({
  form,
}: {
  form: ReturnType<typeof useForm<FormType>>;
}) {
  console.log("form on business start", form.getValues());
  return (
    <FormField
      control={form.control}
      name="companyStart"
      render={({ field }) => (
        <FormItem className={cn("space-y-3 grid grid-cols-1")}>
          {/* <FormLabel className="col-span-12 md:col-span-4">
            When did you start your business?
          </FormLabel> */}
          <FormControl className="col-span-12 md:col-span-8">
            <RadioGroup
              onValueChange={field.onChange}
              defaultValue={field.value}
              className=""
            >
              {BUSINESS_START_PRESETS.map((timeframe, index) => {
                return (
                  <FormItem
                    key={"business-start-" + index}
                    className={cn(
                      "flex items-center space-x-3 space-y-0 border border-gray-200 rounded-md px-3 h-14",
                      form.watch("companyStart") == timeframe &&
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
  );
}

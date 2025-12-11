import { useForm, useFormContext } from "react-hook-form";
import type { FormType } from "~/types";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";

import { Input } from "~/components/ui/input";

export default function CompanyName({
  form,
}: {
  form: ReturnType<typeof useForm<FormType>>;
}) {
  console.log("form on business start", form.getValues());
  return (
    <FormField
      control={form.control}
      name="companyName"
      render={({ field }) => (
        <FormItem>
          {/* <FormLabel>What is your company's name?</FormLabel> */}
          <FormControl>
            <Input {...field} type="text" placeholder="Enter company name" />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

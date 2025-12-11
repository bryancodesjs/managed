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

export default function PhoneNumber({
  form,
}: {
  form: ReturnType<typeof useForm<FormType>>;
}) {
  return (
    <FormField
      control={form.control}
      name="phone"
      render={({ field }) => (
        <FormItem>
          {/* <FormLabel>What is your mobile phone number?</FormLabel> */}
          <FormControl>
            <Input {...field} type="phone" placeholder="Ex: 000-000-0000" />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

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

export default function EmailField({
  form,
}: {
  form: ReturnType<typeof useForm<FormType>>;
}) {
  return (
    <FormField
      control={form.control}
      name="email"
      render={({ field }) => (
        <FormItem>
          {/* <FormLabel>What is your Email?</FormLabel> */}
          <FormControl>
            <Input {...field} type="email" placeholder="user@email.com" />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

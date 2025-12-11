import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@react-router/node";
import { ServerRouter, UNSAFE_withComponentProps, Outlet, UNSAFE_withErrorBoundaryProps, isRouteErrorResponse, Meta, Links, ScrollRestoration, Scripts, useSearchParams, useNavigate, Link } from "react-router";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { FormProvider, Controller, useFormContext, useFormState, useForm } from "react-hook-form";
import * as React from "react";
import { useEffect, useState } from "react";
import { Slot } from "@radix-ui/react-slot";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import * as LabelPrimitive from "@radix-ui/react-label";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { CircleIcon, Loader2Icon } from "lucide-react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cva } from "class-variance-authority";
const streamTimeout = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, routerContext, loadContext) {
  if (request.method.toUpperCase() === "HEAD") {
    return new Response(null, {
      status: responseStatusCode,
      headers: responseHeaders
    });
  }
  return new Promise((resolve, reject) => {
    let shellRendered = false;
    let userAgent = request.headers.get("user-agent");
    let readyOption = userAgent && isbot(userAgent) || routerContext.isSpaMode ? "onAllReady" : "onShellReady";
    let timeoutId = setTimeout(
      () => abort(),
      streamTimeout + 1e3
    );
    const { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsx(ServerRouter, { context: routerContext, url: request.url }),
      {
        [readyOption]() {
          shellRendered = true;
          const body = new PassThrough({
            final(callback) {
              clearTimeout(timeoutId);
              timeoutId = void 0;
              callback();
            }
          });
          const stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html");
          pipe(body);
          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          );
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500;
          if (shellRendered) {
            console.error(error);
          }
        }
      }
    );
  });
}
const entryServer = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: handleRequest,
  streamTimeout
}, Symbol.toStringTag, { value: "Module" }));
const links = () => [{
  rel: "preconnect",
  href: "https://fonts.googleapis.com"
}, {
  rel: "preconnect",
  href: "https://fonts.gstatic.com",
  crossOrigin: "anonymous"
}, {
  rel: "stylesheet",
  href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
}, {
  rel: "stylesheet",
  href: "https://cdn.jsdelivr.net/npm/remixicon@4.7.0/fonts/remixicon.css"
}];
function Layout({
  children
}) {
  return /* @__PURE__ */ jsxs("html", {
    lang: "en",
    children: [/* @__PURE__ */ jsxs("head", {
      children: [/* @__PURE__ */ jsx("meta", {
        charSet: "utf-8"
      }), /* @__PURE__ */ jsx("meta", {
        name: "viewport",
        content: "width=device-width, initial-scale=1"
      }), /* @__PURE__ */ jsx(Meta, {}), /* @__PURE__ */ jsx(Links, {})]
    }), /* @__PURE__ */ jsxs("body", {
      children: [children, /* @__PURE__ */ jsx(ScrollRestoration, {}), /* @__PURE__ */ jsx(Scripts, {})]
    })]
  });
}
const root = UNSAFE_withComponentProps(function App() {
  return /* @__PURE__ */ jsx(Outlet, {});
});
const ErrorBoundary = UNSAFE_withErrorBoundaryProps(function ErrorBoundary2({
  error
}) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack;
  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details = error.status === 404 ? "The requested page could not be found." : error.statusText || details;
  }
  return /* @__PURE__ */ jsxs("main", {
    className: "pt-16 p-4 container mx-auto",
    children: [/* @__PURE__ */ jsx("h1", {
      children: message
    }), /* @__PURE__ */ jsx("p", {
      children: details
    }), stack]
  });
});
const route0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ErrorBoundary,
  Layout,
  default: root,
  links
}, Symbol.toStringTag, { value: "Module" }));
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    LabelPrimitive.Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
const Form = FormProvider;
const FormFieldContext = React.createContext(
  {}
);
const FormField = ({
  ...props
}) => {
  return /* @__PURE__ */ jsx(FormFieldContext.Provider, { value: { name: props.name }, children: /* @__PURE__ */ jsx(Controller, { ...props }) });
};
const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState } = useFormContext();
  const formState = useFormState({ name: fieldContext.name });
  const fieldState = getFieldState(fieldContext.name, formState);
  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>");
  }
  const { id } = itemContext;
  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState
  };
};
const FormItemContext = React.createContext(
  {}
);
function FormItem({ className, ...props }) {
  const id = React.useId();
  return /* @__PURE__ */ jsx(FormItemContext.Provider, { value: { id }, children: /* @__PURE__ */ jsx(
    "div",
    {
      "data-slot": "form-item",
      className: cn("grid gap-2", className),
      ...props
    }
  ) });
}
function FormLabel({
  className,
  ...props
}) {
  const { error, formItemId } = useFormField();
  return /* @__PURE__ */ jsx(
    Label,
    {
      "data-slot": "form-label",
      "data-error": !!error,
      className: cn("data-[error=true]:text-destructive", className),
      htmlFor: formItemId,
      ...props
    }
  );
}
function FormControl({ ...props }) {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField();
  return /* @__PURE__ */ jsx(
    Slot,
    {
      "data-slot": "form-control",
      id: formItemId,
      "aria-describedby": !error ? `${formDescriptionId}` : `${formDescriptionId} ${formMessageId}`,
      "aria-invalid": !!error,
      ...props
    }
  );
}
function FormMessage({ className, ...props }) {
  const { error, formMessageId } = useFormField();
  const body = error ? String((error == null ? void 0 : error.message) ?? "") : props.children;
  if (!body) {
    return null;
  }
  return /* @__PURE__ */ jsx(
    "p",
    {
      "data-slot": "form-message",
      id: formMessageId,
      className: cn("text-destructive text-sm", className),
      ...props,
      children: body
    }
  );
}
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsx(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      ),
      ...props
    }
  );
}
function FormLogger({
  formValues
}) {
  const keys = formValues ? Array.of(Object.keys(formValues)) : [[]];
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: cn(
        " w-full max-w-[280px] bg-gray-950 text-emerald-300  h-full  transition-all p-6"
      ),
      children: /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { children: "Form Values Log" }),
        /* @__PURE__ */ jsx("hr", {}),
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("ul", { children: keys[0].map((k, index) => /* @__PURE__ */ jsxs("li", { className: "", children: [
          k,
          ": ",
          /* @__PURE__ */ jsx("span", { className: "text-white", children: formValues[k] })
        ] }, `key-${index}`)) })
      ] })
    }
  );
}
function RadioGroup({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    RadioGroupPrimitive.Root,
    {
      "data-slot": "radio-group",
      className: cn("grid gap-3", className),
      ...props
    }
  );
}
function RadioGroupItem({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    RadioGroupPrimitive.Item,
    {
      "data-slot": "radio-group-item",
      className: cn(
        "border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsx(
        RadioGroupPrimitive.Indicator,
        {
          "data-slot": "radio-group-indicator",
          className: "relative flex items-center justify-center",
          children: /* @__PURE__ */ jsx(CircleIcon, { className: "fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" })
        }
      )
    }
  );
}
const BUSINESS_START_PRESETS = [
  "less than three months",
  "3-6 months ago",
  "6-12 months ago",
  "1-2 years",
  "2+ years",
  "I have not registered my business yet"
];
function BusinessStart({
  form
}) {
  console.log("form on business start", form.getValues());
  return /* @__PURE__ */ jsx(
    FormField,
    {
      control: form.control,
      name: "companyStart",
      render: ({ field }) => /* @__PURE__ */ jsxs(FormItem, { className: cn("space-y-3 grid grid-cols-1"), children: [
        /* @__PURE__ */ jsx(FormControl, { className: "col-span-12 md:col-span-8", children: /* @__PURE__ */ jsx(
          RadioGroup,
          {
            onValueChange: field.onChange,
            defaultValue: field.value,
            className: "",
            children: BUSINESS_START_PRESETS.map((timeframe, index) => {
              return /* @__PURE__ */ jsxs(
                FormItem,
                {
                  className: cn(
                    "flex items-center space-x-3 space-y-0 border border-gray-200 rounded-md px-3 h-9",
                    form.watch("companyStart") == timeframe && "border-black border-[1.5px]"
                  ),
                  children: [
                    /* @__PURE__ */ jsx(FormControl, { children: /* @__PURE__ */ jsx(RadioGroupItem, { value: timeframe }) }),
                    /* @__PURE__ */ jsx(FormLabel, { className: " cursor-pointer h-full w-full capitalize", children: timeframe })
                  ]
                },
                "business-start-" + index
              );
            })
          }
        ) }),
        /* @__PURE__ */ jsx(FormMessage, {})
      ] })
    }
  );
}
const OPTIONS = ["yes", "no"];
function HasChecking({
  form
}) {
  console.log("form on business start", form.getValues());
  return /* @__PURE__ */ jsx(
    FormField,
    {
      control: form.control,
      name: "companyHasCHecking",
      render: ({ field }) => /* @__PURE__ */ jsxs(FormItem, { className: cn("space-y-3 grid grid-cols-1"), children: [
        /* @__PURE__ */ jsx(FormControl, { className: "col-span-12 md:col-span-8", children: /* @__PURE__ */ jsx(
          RadioGroup,
          {
            onValueChange: field.onChange,
            defaultValue: field.value,
            className: "",
            children: OPTIONS.map((timeframe, index) => {
              return /* @__PURE__ */ jsxs(
                FormItem,
                {
                  className: cn(
                    "flex items-center space-x-3 space-y-0 border border-gray-200 rounded-md px-3 h-9",
                    form.watch("companyHasCHecking") == timeframe && "border-black border-[1.5px]"
                  ),
                  children: [
                    /* @__PURE__ */ jsx(FormControl, { children: /* @__PURE__ */ jsx(RadioGroupItem, { value: timeframe }) }),
                    /* @__PURE__ */ jsx(FormLabel, { className: " cursor-pointer h-full w-full capitalize", children: timeframe })
                  ]
                },
                "has-checking-option-" + index
              );
            })
          }
        ) }),
        /* @__PURE__ */ jsx(FormMessage, {})
      ] })
    }
  );
}
function CompanyName({
  form
}) {
  console.log("form on business start", form.getValues());
  return /* @__PURE__ */ jsx(
    FormField,
    {
      control: form.control,
      name: "companyName",
      render: ({ field }) => /* @__PURE__ */ jsxs(FormItem, { children: [
        /* @__PURE__ */ jsx(FormControl, { children: /* @__PURE__ */ jsx(Input, { ...field, type: "text", placeholder: "Enter company name" }) }),
        /* @__PURE__ */ jsx(FormMessage, {})
      ] })
    }
  );
}
function EmailField({
  form
}) {
  return /* @__PURE__ */ jsx(
    FormField,
    {
      control: form.control,
      name: "email",
      render: ({ field }) => /* @__PURE__ */ jsxs(FormItem, { children: [
        /* @__PURE__ */ jsx(FormControl, { children: /* @__PURE__ */ jsx(Input, { ...field, type: "email", placeholder: "user@email.com" }) }),
        /* @__PURE__ */ jsx(FormMessage, {})
      ] })
    }
  );
}
function PhoneNumber({
  form
}) {
  return /* @__PURE__ */ jsx(
    FormField,
    {
      control: form.control,
      name: "phone",
      render: ({ field }) => /* @__PURE__ */ jsxs(FormItem, { children: [
        /* @__PURE__ */ jsx(FormControl, { children: /* @__PURE__ */ jsx(Input, { ...field, type: "phone", placeholder: "Ex: 000-000-0000" }) }),
        /* @__PURE__ */ jsx(FormMessage, {})
      ] })
    }
  );
}
function FullName({
  form
}) {
  return /* @__PURE__ */ jsx("div", { className: "space-y-2", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: [
    /* @__PURE__ */ jsx(
      FormField,
      {
        control: form.control,
        name: "firstName",
        render: ({ field }) => /* @__PURE__ */ jsxs(FormItem, { children: [
          /* @__PURE__ */ jsx(FormControl, { children: /* @__PURE__ */ jsx(Input, { ...field, type: "text", placeholder: "First name" }) }),
          /* @__PURE__ */ jsx(FormMessage, {})
        ] })
      }
    ),
    /* @__PURE__ */ jsx(
      FormField,
      {
        control: form.control,
        name: "lastName",
        render: ({ field }) => /* @__PURE__ */ jsxs(FormItem, { children: [
          /* @__PURE__ */ jsx(FormControl, { children: /* @__PURE__ */ jsx(Input, { ...field, type: "text", placeholder: "Last name" }) }),
          /* @__PURE__ */ jsx(FormMessage, {})
        ] })
      }
    )
  ] }) });
}
function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}) {
  const _values = React.useMemo(
    () => Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min, max],
    [value, defaultValue, min, max]
  );
  return /* @__PURE__ */ jsxs(
    SliderPrimitive.Root,
    {
      "data-slot": "slider",
      defaultValue,
      value,
      min,
      max,
      className: cn(
        "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx(
          SliderPrimitive.Track,
          {
            "data-slot": "slider-track",
            className: cn(
              "bg-muted relative grow overflow-hidden rounded-full data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
            ),
            children: /* @__PURE__ */ jsx(
              SliderPrimitive.Range,
              {
                "data-slot": "slider-range",
                className: cn(
                  "bg-primary absolute data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
                )
              }
            )
          }
        ),
        Array.from({ length: _values.length }, (_, index) => /* @__PURE__ */ jsx(
          SliderPrimitive.Thumb,
          {
            "data-slot": "slider-thumb",
            className: "border-primary ring-ring/50 block size-4 shrink-0 rounded-full border bg-white shadow-sm transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
          },
          index
        ))
      ]
    }
  );
}
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "button";
  return /* @__PURE__ */ jsx(
    Comp,
    {
      "data-slot": "button",
      className: cn(buttonVariants({ variant, size, className })),
      ...props
    }
  );
}
const BUSINESS_TYPES = [
  {
    id: 1,
    label: "sole proprietorship"
  },
  {
    id: 2,
    label: "partnership"
  },
  {
    id: 3,
    label: "limited liability company (LLC)"
  }
];
const FUNDING_TIMEFRAMES = [
  "Within a week",
  "Within a month",
  "1-3 months",
  "3+ months"
];
function Leadform({
  currentStep,
  onNext,
  onChanges
}) {
  const form = useForm({
    defaultValues: {
      companyNeed: 5e3
    }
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
        form.setValue("remoteAddr", (ipResponse == null ? void 0 : ipResponse.ip) || void 0);
      }
    };
    fetchData();
  }, []);
  form.watch((value) => {
    onChanges(value);
  });
  return /* @__PURE__ */ jsx(Form, { ...form, children: /* @__PURE__ */ jsxs("form", { className: "space-y-4", children: [
    /* @__PURE__ */ jsx(
      FormField,
      {
        control: form.control,
        name: "companyType",
        render: ({ field }) => /* @__PURE__ */ jsxs(
          FormItem,
          {
            className: cn(
              "space-y-3 grid grid-cols-1",
              currentStep != 1 && "hidden"
            ),
            children: [
              /* @__PURE__ */ jsx(FormControl, { className: "col-span-12 md:col-span-8", children: /* @__PURE__ */ jsx(
                RadioGroup,
                {
                  onValueChange: field.onChange,
                  defaultValue: field.value,
                  className: "",
                  children: BUSINESS_TYPES.map((comType, index) => {
                    return /* @__PURE__ */ jsxs(
                      FormItem,
                      {
                        className: cn(
                          "flex items-center space-x-3 space-y-0 border border-gray-200 rounded-md px-3 h-9",
                          form.watch("companyType") == comType.id.toString() && "border-black border-[1.5px]"
                        ),
                        children: [
                          /* @__PURE__ */ jsx(FormControl, { children: /* @__PURE__ */ jsx(RadioGroupItem, { value: comType.id.toString() }) }),
                          /* @__PURE__ */ jsx(FormLabel, { className: " cursor-pointer h-full w-full capitalize", children: comType.label })
                        ]
                      },
                      "companytype-" + comType.id
                    );
                  })
                }
              ) }),
              /* @__PURE__ */ jsx(FormMessage, {})
            ]
          }
        )
      }
    ),
    currentStep == 0 && /* @__PURE__ */ jsxs("div", { className: "space-y-4 ", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between text-gray-600", children: [
        /* @__PURE__ */ jsx("h4", { children: "$5,000" }),
        /* @__PURE__ */ jsx("h4", { children: "$500,000" })
      ] }),
      /* @__PURE__ */ jsx(
        Slider,
        {
          defaultValue: [form.watch("companyNeed") || 5e3],
          min: 5e3,
          max: 5e5,
          step: 5e3,
          onChange: (event) => {
            var _a, _b;
            form.setValue("companyNeed", (_a = event.target) == null ? void 0 : _a.value);
            console.log((_b = event.target) == null ? void 0 : _b.value);
          }
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "flex items-center w-full gap-3", children: /* @__PURE__ */ jsx(
        FormField,
        {
          control: form.control,
          name: "companyNeed",
          render: ({ field }) => /* @__PURE__ */ jsxs(
            FormItem,
            {
              className: cn(
                "flex-1 relative",
                currentStep != 0 && "hidden"
              ),
              children: [
                /* @__PURE__ */ jsx(FormLabel, { className: "absolute top-[10px] left-3 text-gray-400", children: "$" }),
                /* @__PURE__ */ jsx(FormControl, { children: /* @__PURE__ */ jsx(Input, { ...field, className: "pl-8", type: "text" }) }),
                /* @__PURE__ */ jsx(FormMessage, {})
              ]
            }
          )
        }
      ) })
    ] }),
    /* @__PURE__ */ jsx(
      FormField,
      {
        control: form.control,
        name: "companyRevenue",
        render: ({ field }) => /* @__PURE__ */ jsxs(FormItem, { className: cn("relative", currentStep != 2 && "hidden"), children: [
          /* @__PURE__ */ jsx(FormLabel, { className: "absolute top-[10px] left-3 text-gray-400", children: "$" }),
          /* @__PURE__ */ jsx(FormControl, { children: /* @__PURE__ */ jsx(Input, { ...field, type: "text", className: "pl-8" }) }),
          /* @__PURE__ */ jsx(FormMessage, {})
        ] })
      }
    ),
    currentStep == 4 && /* @__PURE__ */ jsx(BusinessStart, { form }),
    currentStep == 5 && /* @__PURE__ */ jsx(HasChecking, { form }),
    currentStep == 6 && /* @__PURE__ */ jsx(CompanyName, { form }),
    currentStep == 7 && /* @__PURE__ */ jsx(EmailField, { form }),
    currentStep == 8 && /* @__PURE__ */ jsx(PhoneNumber, { form }),
    currentStep == 9 && /* @__PURE__ */ jsx(FullName, { form }),
    /* @__PURE__ */ jsx(
      FormField,
      {
        control: form.control,
        name: "companyFunds",
        render: ({ field }) => /* @__PURE__ */ jsxs(
          FormItem,
          {
            className: cn(
              "space-y-3 grid grid-cols-1",
              currentStep != 3 && "hidden"
            ),
            children: [
              /* @__PURE__ */ jsx(FormControl, { className: "col-span-12 md:col-span-8", children: /* @__PURE__ */ jsx(
                RadioGroup,
                {
                  onValueChange: field.onChange,
                  defaultValue: field.value,
                  className: "",
                  children: FUNDING_TIMEFRAMES.map((timeframe, index) => {
                    return /* @__PURE__ */ jsxs(
                      FormItem,
                      {
                        className: cn(
                          "flex items-center space-x-3 space-y-0 border border-gray-200 rounded-md px-3 h-9",
                          form.watch("companyFunds") == timeframe && "border-black border-[1.5px]"
                        ),
                        children: [
                          /* @__PURE__ */ jsx(FormControl, { children: /* @__PURE__ */ jsx(RadioGroupItem, { value: timeframe }) }),
                          /* @__PURE__ */ jsx(FormLabel, { className: " cursor-pointer h-full w-full capitalize", children: timeframe })
                        ]
                      },
                      "funding-option-" + index
                    );
                  })
                }
              ) }),
              /* @__PURE__ */ jsx(FormMessage, {})
            ]
          }
        )
      }
    )
  ] }) });
}
function meta({}) {
  return [{
    title: "New React Router App"
  }, {
    name: "description",
    content: "Welcome to React Router!"
  }];
}
const ALL_STEPS = 9;
const QUESTIONS = ["How much money do you need?", "What type of business do you own?", "What was your revenue last month?", "How soon do you need the funds?", "When did you start your business?", "Do you have a business checking account?", "What is your company's name?", "What is your email?", "What is your mobile phone number?", "What is your full name?"];
const home = UNSAFE_withComponentProps(function Home() {
  const [currentStep, setCurrentStep] = useState(0);
  const [loggedValues, setLoggedValues] = useState(null);
  const navigator = useNavigate();
  const currentQuestion = QUESTIONS[currentStep];
  const handleNextStep = () => {
    setCurrentStep(currentStep + 1);
  };
  const handlePreviousStep = () => {
    setCurrentStep(currentStep > 1 ? currentStep - 1 : 0);
  };
  const handleComplete = () => {
    navigator("/loader");
  };
  return /* @__PURE__ */ jsx(Fragment, {
    children: /* @__PURE__ */ jsx("section", {
      className: "bg-green-100/5  flex md:h-[100dvh] items-center ",
      children: /* @__PURE__ */ jsxs("div", {
        className: "w-full grid grid-cols-12 h-full",
        children: [/* @__PURE__ */ jsxs("div", {
          className: "space-y-6  pt-16 pl-6 md:pl-20 col-span-5",
          children: [/* @__PURE__ */ jsx("img", {
            src: "/logo.svg",
            alt: "",
            className: "w-[210px]"
          }), /* @__PURE__ */ jsxs("h1", {
            className: "text-4xl font-semibold text-left",
            children: ["Get from $5,000 to $500,000 ", /* @__PURE__ */ jsx("br", {}), " for your business"]
          }), /* @__PURE__ */ jsx("p", {
            className: "text-lg",
            children: "Lorem ipsum, dolor sit amet consectetur adipisicing elit."
          }), /* @__PURE__ */ jsx("a", {
            href: "/?utm_content=cool_test",
            className: "text-blue-500 hover:underline",
            children: "Click to add utm_content=cool_test"
          })]
        }), /* @__PURE__ */ jsxs("div", {
          className: "flex justify-between gap-10 col-span-7",
          children: [/* @__PURE__ */ jsxs("div", {
            className: "w-full space-y-6 max-w-[500px] px-6 py-10 bg-white rounded-xl md:ml-auto shadow-lg h-fit mr-6 mt-10",
            children: [/* @__PURE__ */ jsxs("div", {
              className: "space-y-6",
              children: [currentStep > 0 && /* @__PURE__ */ jsx(Button, {
                onClick: () => handlePreviousStep(),
                variant: "ghost",
                className: "",
                children: /* @__PURE__ */ jsx("i", {
                  className: "ri-arrow-left-long-line text-xl"
                })
              }), /* @__PURE__ */ jsx("h2", {
                className: "text-2xl",
                children: currentQuestion
              })]
            }), /* @__PURE__ */ jsx(Leadform, {
              currentStep,
              onNext: handleNextStep,
              onChanges: setLoggedValues
            }), /* @__PURE__ */ jsxs("div", {
              className: "flex items-center justify-between",
              children: [/* @__PURE__ */ jsx("div", {}), /* @__PURE__ */ jsx("div", {
                children: currentStep < ALL_STEPS ? /* @__PURE__ */ jsx(Button, {
                  type: "button",
                  onClick: () => handleNextStep(),
                  children: "Continue"
                }) : /* @__PURE__ */ jsx(Button, {
                  type: "button",
                  onClick: () => handleComplete(),
                  children: "Complete"
                })
              })]
            })]
          }), /* @__PURE__ */ jsx(FormLogger, {
            formValues: loggedValues
          })]
        })]
      })
    })
  });
});
const route1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: home,
  meta
}, Symbol.toStringTag, { value: "Module" }));
const lp = UNSAFE_withComponentProps(function Lp() {
  return /* @__PURE__ */ jsxs("div", {
    children: [/* @__PURE__ */ jsxs("nav", {
      className: "border-b border-gray-200 py-4 px-4 flex items-center justify-between",
      children: [/* @__PURE__ */ jsx("img", {
        src: "/logo.svg",
        alt: "",
        className: "w-[210px]"
      }), /* @__PURE__ */ jsxs("ul", {
        className: "flex items-center gap-3",
        children: [/* @__PURE__ */ jsx("li", {
          className: "nav-item active",
          children: "Inicio"
        }), /* @__PURE__ */ jsx("li", {
          className: "nav-item",
          children: "Acerca"
        }), /* @__PURE__ */ jsx("li", {
          className: "nav-item",
          children: "Cómo funciona"
        }), /* @__PURE__ */ jsx("li", {
          className: "nav-item",
          children: "Recursos"
        }), /* @__PURE__ */ jsx("li", {
          className: "nav-item",
          children: "Testimonios"
        })]
      }), /* @__PURE__ */ jsxs("ul", {
        className: "flex items-center gap-3",
        children: [/* @__PURE__ */ jsxs("button", {
          className: "btn btn-secondary-outline ",
          children: [/* @__PURE__ */ jsx("i", {
            className: "ri-phone-fill"
          }), " (866) 940-1265"]
        }), /* @__PURE__ */ jsx("button", {
          className: "btn btn-primary ",
          children: "Aplica hoy"
        })]
      })]
    }), /* @__PURE__ */ jsxs("section", {
      className: "relative bg-[url('/hero-bg.jpg')] bg-cover bg-no-repat min-h-[720px] flex",
      children: [/* @__PURE__ */ jsxs("div", {
        className: "grid grid-cols-2 w-full h-full flex-1",
        children: [/* @__PURE__ */ jsx("span", {}), /* @__PURE__ */ jsxs("div", {
          className: " w-full h-full pt-[140px] space-y-6",
          children: [/* @__PURE__ */ jsx("h1", {
            children: "Obtén capital para tu negocio en 72 horas"
          }), /* @__PURE__ */ jsxs("div", {
            className: "space-y-4 [&_li]:text-[20px] [&_i]:text-[28px] [&_i]:mr-2",
            children: [/* @__PURE__ */ jsx("h4", {
              children: "¡Desde $5,000 a $500,000!"
            }), /* @__PURE__ */ jsxs("ul", {
              children: [/* @__PURE__ */ jsxs("li", {
                children: [/* @__PURE__ */ jsx("i", {
                  className: "ri-checkbox-circle-fill"
                }), " Precalifica en minutos"]
              }), /* @__PURE__ */ jsxs("li", {
                children: [/* @__PURE__ */ jsx("i", {
                  className: "ri-checkbox-circle-fill"
                }), " Olvídate de papeleo innecesario"]
              }), /* @__PURE__ */ jsxs("li", {
                children: [/* @__PURE__ */ jsx("i", {
                  className: "ri-checkbox-circle-fill"
                }), " Obtén los fondos en menos de 3 días"]
              })]
            })]
          })]
        })]
      }), /* @__PURE__ */ jsx("div", {
        className: "bg-[#002A5A] absolute bottom-0 right-10 rounded-tr-xl rounded-tl-xl p-4",
        children: /* @__PURE__ */ jsx("img", {
          src: "/bbb-logo-white.png",
          alt: ""
        })
      })]
    }), /* @__PURE__ */ jsxs("section", {
      className: "flex flex-col py-[70px] bg-[#002A5A]",
      children: [/* @__PURE__ */ jsx("h2", {
        className: "text-center text-white",
        children: "Precalifica en minutos"
      }), /* @__PURE__ */ jsx("p", {
        className: "text-center",
        children: "Impulsamos a dueños de negocios a tomar acción para que sus sueños se hagan realidad. Incluso si tu crédito no es perfecto, podrías recibir una oferta en menos de 72 horas."
      })]
    })]
  });
});
const route2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lp
}, Symbol.toStringTag, { value: "Module" }));
function Spinner({ className, ...props }) {
  return /* @__PURE__ */ jsx(
    Loader2Icon,
    {
      role: "status",
      "aria-label": "Loading",
      className: cn("size-4 animate-spin", className),
      ...props
    }
  );
}
const loader = UNSAFE_withComponentProps(function Loader() {
  return /* @__PURE__ */ jsxs("div", {
    className: "w-full flex flex-col items-center justify-center h-screen gap-10",
    children: [/* @__PURE__ */ jsx("img", {
      src: "/logo.svg",
      alt: ""
    }), /* @__PURE__ */ jsxs("div", {
      className: "flex items-center gap-4",
      children: [/* @__PURE__ */ jsx(Spinner, {}), " Loading your offers..."]
    }), /* @__PURE__ */ jsx(Link, {
      to: "/",
      className: "text-blue-500 underline mt-10",
      children: "Go back to Home"
    })]
  });
});
const route3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: loader
}, Symbol.toStringTag, { value: "Module" }));
const serverManifest = { "entry": { "module": "/assets/entry.client-D38xbXIh.js", "imports": ["/assets/chunk-WWGJGFF6-CM2dgrJe.js", "/assets/index-TW1bysps.js"], "css": [] }, "routes": { "root": { "id": "root", "parentId": void 0, "path": "", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": true, "module": "/assets/root-izrP01Te.js", "imports": ["/assets/chunk-WWGJGFF6-CM2dgrJe.js", "/assets/index-TW1bysps.js"], "css": ["/assets/root-DruLCnGz.css"], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/home": { "id": "routes/home", "parentId": "root", "path": void 0, "index": true, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/home-ChNYc7GN.js", "imports": ["/assets/chunk-WWGJGFF6-CM2dgrJe.js", "/assets/createLucideIcon-BcboRUS7.js", "/assets/index-TW1bysps.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/lp": { "id": "routes/lp", "parentId": "root", "path": "/lp", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/lp-DXBc1mVY.js", "imports": ["/assets/chunk-WWGJGFF6-CM2dgrJe.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/loader": { "id": "routes/loader", "parentId": "root", "path": "/loader", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/loader-DTFpgFA9.js", "imports": ["/assets/chunk-WWGJGFF6-CM2dgrJe.js", "/assets/createLucideIcon-BcboRUS7.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 } }, "url": "/assets/manifest-a660e22a.js", "version": "a660e22a", "sri": void 0 };
const assetsBuildDirectory = "build/client";
const basename = "/";
const future = { "unstable_optimizeDeps": false, "unstable_subResourceIntegrity": false, "v8_middleware": false, "v8_splitRouteModules": false, "v8_viteEnvironmentApi": false };
const ssr = true;
const isSpaMode = false;
const prerender = [];
const routeDiscovery = { "mode": "lazy", "manifestPath": "/__manifest" };
const publicPath = "/";
const entry = { module: entryServer };
const routes = {
  "root": {
    id: "root",
    parentId: void 0,
    path: "",
    index: void 0,
    caseSensitive: void 0,
    module: route0
  },
  "routes/home": {
    id: "routes/home",
    parentId: "root",
    path: void 0,
    index: true,
    caseSensitive: void 0,
    module: route1
  },
  "routes/lp": {
    id: "routes/lp",
    parentId: "root",
    path: "/lp",
    index: void 0,
    caseSensitive: void 0,
    module: route2
  },
  "routes/loader": {
    id: "routes/loader",
    parentId: "root",
    path: "/loader",
    index: void 0,
    caseSensitive: void 0,
    module: route3
  }
};
export {
  serverManifest as assets,
  assetsBuildDirectory,
  basename,
  entry,
  future,
  isSpaMode,
  prerender,
  publicPath,
  routeDiscovery,
  routes,
  ssr
};

import type { Route } from "./+types/home";
// import { Welcome } from "../welcome/welcome";
import Leadform from "~/leadform/leadform";
import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Progress } from "~/components/ui/progress";
import { Link, useNavigate } from "react-router";
import FormLogger from "~/leadform/formLogger";
import type { FormType } from "~/types";
import { cn } from "~/lib/utils";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

const ALL_STEPS = 9;

const QUESTIONS: string[] = [
  "How much money do you need?",
  "What type of business do you own?",
  "What was your revenue last month?",
  "How soon do you need the funds?",
  "When did you start your business?",
  "Do you have a business checking account?",
  "What is your company's name?",
  "What is your email?",
  "What is your mobile phone number?",
  "What is your full name?",
];

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);
  // const [currentQuestion, setCurrentQuestion] = useState(QUESTIONS[0]);
  const [loggedValues, setLoggedValues] = useState<FormType | null>(null);
  const [transitionClass, setTransitionClass] = useState<string | null>(null);
  const navigator = useNavigate();
  const currentQuestion = QUESTIONS[currentStep];
  const handleNextStep = () => {
    setCurrentStep(currentStep + 1);
  };

  const handlePreviousStep = () => {
    if (currentStep === 0) return;

    if (currentStep > 0) {
      setTransitionClass("slide-to-right");
      setCurrentStep(currentStep > 1 ? currentStep - 1 : 0);
      setTimeout(() => {
        setTransitionClass(null);
      }, 2000);
    }
  };

  const handleComplete = () => {
    navigator("/loader");
  };

  const handleValueChanges = (values: FormType) => {
    setLoggedValues(values);
  };

  const progressBarValue = (100 / ALL_STEPS) * currentStep;
  return (
    <>
      <section className="bg-[#002A5A]  flex md:h-[100dvh] items-center ">
        <div className="w-full grid grid-cols-12 h-full">
          <div className="space-y-6 text-white  pt-16 pl-6 md:pl-20 col-span-5">
            <img src="/logo-white.svg" alt="" className="w-[210px]" />
            <h1 className="text-4xl font-semibold text-left">
              Get from $5,000 to $500,000 <br /> for your business
            </h1>
            <p className="text-lg">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
            </p>

            <a
              href="/?utm_content=cool_test"
              className="text-blue-500 hover:underline"
            >
              Click to add utm_content=cool_test
            </a>
          </div>

          {/* <!-- right side --> */}
          <div className="flex justify-between  col-span-7 bg-white">
            <div className="space-y-6 max-w-3xl mx-auto px-14 py-10 bg-white flex-1  h-fit  box-border h-full">
              <div className="flex items-center gap-4 h-9 pb-[80px]">
                {currentStep > 0 && (
                  <Button
                    onClick={() => handlePreviousStep()}
                    variant="ghost"
                    className="px-0 hover:bg-transparent"
                  >
                    <i className="ri-arrow-left-s-line text-2xl"></i>
                  </Button>
                )}
                <Progress value={(100 / ALL_STEPS) * currentStep} />
                {currentStep > 0 && <p>{Math.floor(progressBarValue)}%</p>}
              </div>
              <div className={cn("space-y-6", transitionClass)}>
                <h2 className="text-2xl">{currentQuestion}</h2>
                <Leadform
                  currentStep={currentStep}
                  onNext={handleNextStep}
                  onChanges={setLoggedValues}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  {/* {currentStep > 0 && (
                  <Button
                    onClick={() => handlePreviousStep()}
                    variant="outline"
                  >
                    Back
                  </Button>
                )} */}
                </div>

                <div>
                  {currentStep < ALL_STEPS ? (
                    <Button type="button" onClick={() => handleNextStep()}>
                      Continue
                    </Button>
                  ) : (
                    <Button type="button" onClick={() => handleComplete()}>
                      Complete
                    </Button>
                  )}
                </div>
              </div>
            </div>
            <FormLogger formValues={loggedValues} />
          </div>
        </div>
      </section>
    </>
  );
}

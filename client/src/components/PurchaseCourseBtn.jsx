import React from "react";
import { Button } from "./ui/button";
import { useCreateCheckoutSessionMutation } from "@/features/api/purchaseApi";
import { PulseLoader } from "react-spinners";
import { toast } from "sonner";

const PurchaseCourseBtn = ({ courseId }) => {
  const [createCheckoutSession, { data, isLoading, isSuccess, isError }] =
    useCreateCheckoutSessionMutation();

const purchaseCourseHandler = async () => {
  const res = await createCheckoutSession(courseId);
  if (res?.data?.url) {
    window.location.href = res.data.url;
  } else if (res?.error?.data?.message) {
    toast.error(res.error.data.message);
  }
};

  return (
    <Button
      disabled={isLoading}
      onClick={purchaseCourseHandler}
      variant="custom"
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <PulseLoader size="12px" color={window.matchMedia('(prefers-color-scheme: dark)').matches ? 'black' : 'white'} />
          <h5 className={window.matchMedia('(prefers-color-scheme: dark)').matches ? 'text-black' : 'text-white'}>Please wait</h5>
        </div>
      ) : (
        "Purchase"
      )}
    </Button>
  );
};

export default PurchaseCourseBtn;

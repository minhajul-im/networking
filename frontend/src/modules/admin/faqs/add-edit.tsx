import { InputField } from "@/components/common/input-field";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FaqFormProps } from "@/types/faqs.type";

export const AddEditFaq = ({
  onSubmitFn,
  errors,
  register,
  onClose,
  isPending,
}: FaqFormProps) => {
  return (
    <form onSubmit={onSubmitFn}>
      <div className="mx-2 mt-4">
        <InputField
          label="Question"
          type="text"
          required={true}
          placeholder="Enter FAQ question"
          error={errors?.question?.message}
          {...register("question")}
        />
      </div>
      <div className="mx-2 mt-4">
        <Textarea
          label="Answer"
          className="min-h-[100px]"
          required={true}
          placeholder="Enter FAQ answer"
          error={errors?.answer?.message}
          {...register("answer")}
        />
      </div>

      <div className="flex justify-end gap-3 mt-8">
        <Button
          onClick={onClose}
          variant="outline"
          disabled={isPending}
          type="button">
          Cancel
        </Button>
        <Button isLoading={isPending} disabled={isPending} type="submit">
          Submit
        </Button>
      </div>
    </form>
  );
};

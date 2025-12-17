import { TIMELINE_STEPS } from "@/contants/event";
import { cn } from "@/lib/utils";
import CheckedCircleGray from "@/svgs/CheckedCircleGray";

const EventCreationTimeline = ({ step, onChange }) => {
  return (
    <div className="rounded-2xl py-1.5 px-2.5 border-grey-light border">
      {TIMELINE_STEPS.map((i, ind) => (
        <div
          key={`timeline-${ind + 1}`}
          className={cn(
            "flex items-center justify-between gap-2 p-2 my-2 text-sm font-medium rounded-lg  hover:bg-grey-200",
            step === ind && "bg-grey-200",
          )}
        >
          <span className="text-white">{i.title}</span>
          {step >= ind ? (
            <CheckedCircleGray
              className={`${step === ind ? "text-grey-400" : "text-success"}`}
            />
          ) : (
            ""
          )}
        </div>
      ))}
    </div>
  );
};

export default EventCreationTimeline;

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";

// Collapsible, grouped list of what I worked on in a role.
export default function ExperienceHighlights({ groups, id }) {
  const [open, setOpen] = useState(false);
  const panelId = `highlights-${id}`;

  return (
    <div className="mt-3">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex items-center gap-2 rounded-lg border border-black bg-primary-brown px-3 py-1.5 font-nunito text-xs lg:text-sm font-bold text-black transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_#000]"
      >
        {open ? "Hide details" : "See what I worked on"}
        <FontAwesomeIcon
          icon={faChevronDown}
          className={`text-xs transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        id={panelId}
        className={`grid transition-all duration-500 ease-out ${
          open ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {groups.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-black bg-secondary-light p-4"
              >
                <p className="font-nunito text-sm font-bold text-primary-main mb-2">
                  {group.title}
                </p>
                <ul className="grid gap-y-1.5 font-nunito text-xs lg:text-sm text-black list-disc pl-4">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

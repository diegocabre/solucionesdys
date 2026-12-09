import { useId } from "react";

/** Campo trampa antispam: invisible para personas, los bots suelen rellenarlo.
 *  Las server actions descartan el envío si `hp_check_x9` trae algo. */
export default function HoneypotField() {
  const id = useId();
  return (
    <div className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden" aria-hidden="true">
      <label htmlFor={id}>No completar este campo</label>
      <input id={id} name="hp_check_x9" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

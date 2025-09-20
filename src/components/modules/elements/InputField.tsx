import React from "react";
import { Dropdown } from "primereact/dropdown";
import { Calendar } from "primereact/calendar";
import { MultiSelect } from "primereact/multiselect";
import { InputSwitch } from "primereact/inputswitch";

interface InputFieldProps {
  id: string;
  label: string;
  type:
    | "text"
    | "textarea"
    | "file"
    | "dropdown"
    | "searchableDropdown"
    | "datepicker"
    | "multiSelect"
    | "number"
    | "password"
    | "toggleSwitch"
    | "email";

  value?: any;
  name?: string;
  onChange?: (e: any) => void;
  showClear?: boolean;
  className?: string;
  required?: boolean;
  isFile?: boolean;
  disabled?: boolean;
  options?: any[];
  optionLabel?: string;
  placeholder?: string;
  itemTemplate?: any;
  valueTemplate?: any;
  dateFormat?: string;
  showButtonBar?: boolean;
  suffix?: React.ReactNode;
  checked?: boolean;
}

const InputField = React.forwardRef<HTMLInputElement | null, InputFieldProps>(
  (
    {
      id,
      label,
      type,
      value,
      name,
      onChange,
      showClear,
      className,
      required = false,
      isFile = false,
      disabled = false,
      options = [],
      optionLabel = "name",
      placeholder = "",
      itemTemplate = null,
      valueTemplate = null,
      dateFormat = "yy-mm-dd",
      showButtonBar = true,
      suffix = null,
      checked = false,
    },
    ref
  ) => {
    return (
      <div className="relative flex-1">
        {isFile ? (
          <input
            type="file"
            id={id}
            name={name}
            onChange={onChange}
            className="peer w-full border border-grey/30 rounded-2xl pl-3 pr-10 h-14.5 pt-7 text-sm 
                     focus:outline-none focus:border-light focus:ring-1 focus:ring-light 
                     hover:border-light bg-white transition-all"
          />
        ) : type === "textarea" ? (
          <textarea
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            placeholder=" "
            className={`${
              className ?? ""
            } peer w-full border border-grey/30 rounded-2xl pl-3 pr-3 pt-6 pb-1 text-sm 
             focus:outline-none focus:border-light focus:ring-1 focus:ring-light 
             hover:border-light bg-white transition-all resize-none h-22`}
            required={required}
            disabled={disabled}
          />
        ) : type === "dropdown" ? (
          <Dropdown
            inputId={id}
            value={value}
            onChange={onChange}
            options={options}
            optionLabel={optionLabel}
            placeholder={placeholder}
            className={`custom-dropdown w-full pt-2 rounded-2xl text-sm ${
              className ?? ""
            }`}
            disabled={disabled}
          />
        ) : type === "searchableDropdown" ? (
          <Dropdown
            inputId={id}
            value={value}
            onChange={onChange}
            options={options}
            optionLabel={optionLabel}
            placeholder={placeholder}
            filter
            showClear={showClear}
            itemTemplate={itemTemplate}
            valueTemplate={valueTemplate}
            className={`custom-dropdown lg:w-44 w-34  rounded-2xl pt-2 text-sm ${
              className ?? ""
            }`}
            disabled={disabled}
          />
        ) : type === "datepicker" ? (
          <Calendar
            id={id}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            dateFormat={dateFormat}
            showButtonBar={showButtonBar}
            className="custom-dropdown w-full pt-2 rounded-2xl"
            disabled={disabled}
          />
        ) : type === "toggleSwitch" ? (
          <InputSwitch checked={checked} onChange={onChange} />
        ) : type === "multiSelect" ? (
          <MultiSelect
            id={id}
            value={value}
            onChange={onChange}
            options={options}
            optionLabel={optionLabel}
            placeholder={placeholder}
            className={`custom-dropdown w-full pt-2 rounded-2xl text-sm ${
              className ?? ""
            }`}
            disabled={disabled}
          />
        ) : (
          <div className="relative">
            <input
              ref={ref}
              type={type}
              name={name}
              id={id}
              value={value}
              onChange={onChange}
              placeholder=" "
              className={`${
                className ?? ""
              } peer w-full border border-grey/30 rounded-2xl pl-3 pr-10 pt-6 pb-3 text-sm 
               focus:outline-none focus:border-light focus:ring-1 focus:ring-light 
               hover:border-light bg-inherit transition-all`}
              required={required}
              disabled={disabled}
            />
            {suffix && (
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-grey pointer-events-none">
                {suffix}
              </span>
            )}
          </div>
        )}

        <label
          htmlFor={id}
          className="absolute left-3 top-[0.9px] text-gray-500 text-sm transition-all duration-300 
                   peer-placeholder-shown:top-3 peer-placeholder-shown:text-base 
                   peer-placeholder-shown:text-gray-400 text-nowrap
                   peer-focus:top-[-0.5rem] peer-focus:text-sm peer-focus:text-light bg-white rounded-full px-1 pointer-events-none"
        >
          {label}
        </label>
      </div>
    );
  }
);

export default InputField;
